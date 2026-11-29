import { places } from "../data/places.mjs";

const MS_PER_DAY = 1000 * 60 * 60 * 24;
const VISIT_KEY = "edoChamberDiscoverLastVisit";

function showVisitMessage() {
  const visitBanner = document.querySelector("#visit-message");
  if (!visitBanner) return;

  const now = Date.now();
  const lastVisit = localStorage.getItem(VISIT_KEY);

  let message = "";
  if (!lastVisit) {
    message = "Welcome! Let us know if you have any questions.";
  } else {
    const elapsed = now - Number(lastVisit);
    const days = Math.floor(elapsed / MS_PER_DAY);

    if (elapsed < MS_PER_DAY) {
      message = "Back so soon! Awesome!";
    } else if (days === 1) {
      message = "You last visited 1 day ago.";
    } else {
      message = `You last visited ${days} days ago.`;
    }
  }

  visitBanner.textContent = message;
  localStorage.setItem(VISIT_KEY, String(now));
}

function renderDiscoverCards(items) {
  const grid = document.querySelector("#discover-cards");
  if (!grid) return;

  grid.innerHTML = "";

  items.forEach((place) => {
    const card = document.createElement("article");
    card.className = "discover-card";
    card.style.gridArea = place.area;

    const heading = document.createElement("h2");
    heading.textContent = place.name;

    const figure = document.createElement("figure");
    const img = document.createElement("img");
    img.src = place.photo_url;
    img.alt = place.name;
    img.width = 300;
    img.height = 200;
    img.loading = "lazy";
    figure.appendChild(img);

    const address = document.createElement("address");
    address.textContent = place.address;

    const description = document.createElement("p");
    description.textContent = place.description;

    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Learn More";
    button.addEventListener("click", () => {
      alert(`${place.name}\n${place.address}\n\n${place.description}`);
    });

    card.append(heading, figure, address, description, button);
    grid.appendChild(card);
  });
}

showVisitMessage();
renderDiscoverCards(places);