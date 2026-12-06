export function setupModal(onToggleBookmark) {
    const dialog = document.querySelector("#detail-modal");
    if (!dialog) return null;

    const categoryEl = dialog.querySelector("#modal-category");
    const titleEl = dialog.querySelector("#modal-title");
    const summaryEl = dialog.querySelector("#modal-summary");
    const focusEl = dialog.querySelector("#modal-focus");
    const metricEl = dialog.querySelector("#modal-metric");
    const ruleEl = dialog.querySelector("#modal-rule");
    const saveBtn = dialog.querySelector("#modal-save-btn");
    const closeBtn = dialog.querySelector("#close-modal-btn");
    const doneBtn = dialog.querySelector("#modal-done-btn");

    let activeEntryId = null;

    function syncSaveButton(entryId) {
        if (!saveBtn) return;
        const savedIds = onToggleBookmark ? onToggleBookmark(entryId, true) : [];
        const isSaved = savedIds.includes(entryId);
        saveBtn.textContent = isSaved ? "Remove Bookmark" : "Bookmark Guide";
    }

    function open(entry) {
        activeEntryId = entry.id;
        categoryEl.textContent = entry.category;
        titleEl.textContent = entry.title;
        summaryEl.textContent = entry.summary;
        focusEl.textContent = entry.focusArea;
        metricEl.textContent = entry.metricStandard;
        ruleEl.textContent = entry.verificationRule;
        syncSaveButton(entry.id);

        if (typeof dialog.showModal === "function") {
            dialog.showModal();
        }
    }

    function close() {
        if (dialog.open) {
            dialog.close();
        }
    }

    saveBtn?.addEventListener("click", () => {
        if (!activeEntryId || !onToggleBookmark) return;
        onToggleBookmark(activeEntryId, false);
        syncSaveButton(activeEntryId);
    });

    closeBtn?.addEventListener("click", close);
    doneBtn?.addEventListener("click", close);

    dialog.addEventListener("click", (event) => {
        if (event.target === dialog) {
            close();
        }
    });

    return { open, close };
}