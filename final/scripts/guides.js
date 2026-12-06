import { getSavedIds, toggleSavedId } from "./storage.js";
import { setupModal } from "./modal.js";

const DATA_URL = "data/entries.json";

const guidesGrid = document.querySelector("#guides-grid");
const featuredGrid = document.querySelector("#featured-grid");
const searchInput = document.querySelector("#search-input");
const categorySelect = document.querySelector("#category-select");
const savedOnlyCheckbox = document.querySelector("#saved-only-checkbox");
const resultsCount = document.querySelector("#results-count");
const bookmarkCount = document.querySelector("#bookmark-count");
const savedCountText = document.querySelector("#saved-count-text");

let allEntries = [];
let modalController = null;

async function fetchEntries() {
    try {
        const response = await fetch(DATA_URL);
        if (!response.ok) {
            throw new Error(`HTTP error ${response.status}`);
        }
        const data = await response.json();
        return Array.isArray(data) ? data : [];
    } catch (error) {
        console.error("Failed to load guide entries:", error);
        const target = guidesGrid || featuredGrid;
        if (target) {
            target.innerHTML = `<p class="error-msg">Unable to load guide entries right now. Please refresh and try again.</p>`;
        }
        return [];
    }
}

function updateSavedSummary() {
    const count = getSavedIds().length;
    if (bookmarkCount) {
        bookmarkCount.textContent = String(count);
    }
    if (savedCountText) {
        savedCountText.textContent = `${count} guide${count === 1 ? "" : "s"} bookmarked in local storage.`;
    }
}

function renderCardMarkup(entry, isSaved) {
    return `
        <article class="guide-item" data-id="${entry.id}">
            <span class="category-pill">${entry.category}</span>
            <h3>${entry.title}</h3>
            <p>${entry.summary}</p>
            <ul class="entry-specs">
                <li><strong>Focus:</strong> ${entry.focusArea}</li>
                <li><strong>Standard:</strong> ${entry.metricStandard}</li>
                <li><strong>Check:</strong> ${entry.verificationRule}</li>
            </ul>
            <div class="entry-controls">
                <button type="button" class="control-link control-primary details-btn" data-id="${entry.id}">Inspect Details</button>
                <button type="button" class="control-link control-secondary save-btn" data-id="${entry.id}">${isSaved ? "Saved" : "Save"}</button>
            </div>
        </article>
    `;
}

function attachCardListeners(container) {
    container.querySelectorAll(".details-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const match = allEntries.find((item) => item.id === btn.dataset.id);
            if (match && modalController) {
                modalController.open(match);
            }
        });
    });

    container.querySelectorAll(".save-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            toggleSavedId(btn.dataset.id);
            refreshViews();
        });
    });
}

function renderFullCatalog() {
    if (!guidesGrid) return;

    const query = (searchInput?.value || "").trim().toLowerCase();
    const selectedCategory = categorySelect?.value || "all";
    const savedOnly = Boolean(savedOnlyCheckbox?.checked);
    const savedIds = getSavedIds();

    const filtered = allEntries.filter((entry) => {
        const matchesCategory = selectedCategory === "all" || entry.category === selectedCategory;
        const matchesSaved = !savedOnly || savedIds.includes(entry.id);
        const searchableText = `${entry.title} ${entry.category} ${entry.focusArea} ${entry.metricStandard} ${entry.verificationRule} ${entry.summary}`.toLowerCase();
        const matchesQuery = !query || searchableText.includes(query);
        return matchesCategory && matchesSaved && matchesQuery;
    });

    if (resultsCount) {
        resultsCount.textContent = `Showing ${filtered.length} of ${allEntries.length} entries`;
    }

    if (filtered.length === 0) {
        guidesGrid.innerHTML = `<p>No matching guides found. Try clearing your search or category filter.</p>`;
        return;
    }

    guidesGrid.innerHTML = filtered
        .map((entry) => renderCardMarkup(entry, savedIds.includes(entry.id)))
        .join("");

    attachCardListeners(guidesGrid);
}

function renderFeatured() {
    if (!featuredGrid) return;
    const savedIds = getSavedIds();
    const featured = allEntries.slice(0, 6);

    featuredGrid.innerHTML = featured
        .map((entry) => renderCardMarkup(entry, savedIds.includes(entry.id)))
        .join("");

    attachCardListeners(featuredGrid);
}

function refreshViews() {
    updateSavedSummary();
    renderFullCatalog();
    renderFeatured();
}

async function init() {
    modalController = setupModal((entryId, readOnly) => {
        if (!readOnly) {
            toggleSavedId(entryId);
            refreshViews();
        }
        return getSavedIds();
    });

    searchInput?.addEventListener("input", renderFullCatalog);
    categorySelect?.addEventListener("change", renderFullCatalog);
    savedOnlyCheckbox?.addEventListener("change", renderFullCatalog);

    allEntries = await fetchEntries();
    refreshViews();
}

init();