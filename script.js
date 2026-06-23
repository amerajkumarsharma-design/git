const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");
const navLinks = document.querySelectorAll(".site-nav a");
const cookieBanner = document.querySelector("[data-cookie-banner]");
const cookieAccept = document.querySelector("[data-cookie-accept]");
const forms = document.querySelectorAll("form[data-form-message]");

function closeMenu() {
  document.body.classList.remove("nav-open");
  siteNav.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("is-open");
  document.body.classList.toggle("nav-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

cookieAccept.addEventListener("click", () => {
  cookieBanner.classList.add("is-hidden");
  window.localStorage.setItem("qls-cookie-ok", "true");
});

if (window.localStorage.getItem("qls-cookie-ok") === "true") {
  cookieBanner.classList.add("is-hidden");
}

forms.forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const label = form.querySelector("label");
    form.reset();

    if (label) {
      label.textContent = form.dataset.formMessage;
    }
  });
});
