const menuBtn = document.querySelector("#menu-btn");
const primaryNav = document.querySelector("#primary-nav");
const yearSpan = document.querySelector("#year");

if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}

if (menuBtn && primaryNav) {
    menuBtn.addEventListener("click", () => {
        const isOpen = primaryNav.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", String(isOpen));
        menuBtn.textContent = isOpen ? "×" : "☰";
        menuBtn.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    });
}