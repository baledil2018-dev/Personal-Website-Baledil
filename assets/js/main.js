/*==================== MENU SHOW & HIDDEN ====================*/
const navMenu = document.getElementById("nav-menu"),
  navToggle = document.getElementById("nav-toggle"),
  navClose = document.getElementById("nav-close");

/*===== MENU SHOW =====*/
/* Validate if constant exists */
if (navToggle) {
  navToggle.addEventListener("click", () => {
    navMenu.classList.add("show-menu");
  });
}

/*===== MENU HIDE =====*/
/* Validate if constant exists */
if (navClose) {
  navClose.addEventListener("click", () => {
    navMenu.classList.remove("show-menu");
  });
}

/*==================== REMOVE MENU MOBILE ====================*/
const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("show-menu");
  });
});
/*==================== SCROLL SECTIONS ACTIVE LINK ====================*/
const sections = document.querySelectorAll("section[id]");

function scrollActive() {
  const scrollY = window.scrollY;

  sections.forEach((section) => {
    const top = section.offsetTop - 150;
    const height = section.offsetHeight;
    const id = section.getAttribute("id");
    const link = document.querySelector(`.nav-link[href="#${id}"]`);

    if (link) {
      link.classList.toggle(
        "active-link",
        scrollY > top && scrollY <= top + height,
      );
    }
  });
}
window.addEventListener("scroll", scrollActive);
scrollActive();

/*==================== ACCORDION ====================*/

const accordionItems = document.querySelectorAll(".accordion-item");

accordionItems.forEach((item) => {
  const header = item.querySelector(".accordion-header"),
    content = item.querySelector(".accordion-content"),
    icon = item.querySelector(".accordion-header img");
  header.addEventListener("click", () => {
    const isOpen = item.classList.toggle("accordion-open");
    content.style.height = isOpen ? content.scrollHeight + "px" : "0";
    icon.className = isOpen ? "icon-rotate" : "";
    accordionItems.forEach((otherItem) => {
      if (
        otherItem !== item &&
        otherItem.classList.contains("accordion-open")
      ) {
        otherItem.querySelector(".accordion-content").style.height = "0";
        otherItem.querySelector(".accordion-header img").classList = "";
        otherItem.classList.remove("accordion-open");
      }
    });
  });
});



/*=============== TESTIMONIALS SWIPER ===============*/
const swiper = new Swiper(".testimonials-swiper", {
  loop: true,
  speed: 1000,
  slidesPerView: 2,
  spaceBetween: 20,
  breakpointsBase: "container", // breakpoints measure the slider, not the window
  navigation: {
    nextEl: ".next-btn",
    prevEl: ".prev-btn",
  },
  breakpoints: {
    600: { slidesPerView: 2, spaceBetween: 20 },
    950: { slidesPerView: 3, spaceBetween: 24 },
  },
});

/*==================== DARK LIGHT THEME ====================*/

/*==================== SCROLL REVEAL ANIMATION ====================*/
if (typeof ScrollReveal !== "undefined") {
  const sr = ScrollReveal({
    origin: "bottom",
    distance: "40px",
    duration: 900,
    delay: 150,
    reset: false,
  });

  sr.reveal(".section-subtitle, .section-title, .section-description");
  sr.reveal(".services-card, .portfolio-item, .about-box, .pricing-card", {
    interval: 120,
  });
  sr.reveal(".about-wrapper", { origin: "left" });
  sr.reveal(".about-content, .contact-info", { origin: "right" });
  sr.reveal(".contact-form", { origin: "bottom", delay: 250 });
}

/*==================== FORMS (contact + modal) ====================*/
/* No backend yet, so these open the visitor's email app with the message
   filled in. To use a real service later (Formspree, EmailJS, your own API),
   replace the mailto part of sendForm() with a fetch() call. */
const MY_EMAIL = "baledil2018@gmail.com";

function sendForm(form, statusEl, subject) {
  const data = new FormData(form);
  const name = (data.get("name") || "").trim();
  const email = (data.get("email") || "").trim();
  const message = (data.get("message") || "").trim();

  // validation
  let valid = true;
  form.querySelectorAll("[required]").forEach((field) => {
    const ok = field.value.trim() !== "" && field.checkValidity();
    field.classList.toggle("invalid", !ok);
    if (!ok) valid = false;
  });

  if (!valid) {
    statusEl.textContent =
      "Please fill in all fields with a valid email address.";
    statusEl.className = "form-status error";
    return false;
  }

  const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
  window.location.href = `mailto:${MY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  statusEl.textContent =
    "Thanks! Your email app should open with the message ready to send.";
  statusEl.className = "form-status success";
  form.reset();
  return true;
}

const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    sendForm(
      contactForm,
      document.getElementById("contact-status"),
      "Portfolio contact",
    );
  });
}

const modalForm = document.getElementById("modal-form");
if (modalForm) {
  modalForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const plan = modalPlan.textContent;
    if (
      sendForm(
        modalForm,
        document.getElementById("modal-status"),
        `Plan request: ${plan}`,
      )
    ) {
      setTimeout(closeModal, 1800);
    }
  });
}

// clear the red border as soon as the visitor types
document
  .querySelectorAll(".form-group input, .form-group textarea")
  .forEach((field) => {
    field.addEventListener("input", () => field.classList.remove("invalid"));
  });

/*==================== SCROLL UP BUTTON ====================*/
const scrollUp = document.getElementById("scroll-up");

function toggleScrollUp() {
  if (scrollUp) scrollUp.classList.toggle("show-scroll", window.scrollY >= 400);
}
window.addEventListener("scroll", toggleScrollUp);

/*==================== FOOTER YEAR ====================*/
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

/*==================== DARK LIGHT THEME ====================*/
const themeButton = document.getElementById("theme-toggle");
const lightClass = "light-theme";
const THEME_KEY = "portfolio-theme";

function applyTheme(theme) {
  document.body.classList.toggle(lightClass, theme === "light");
  // sun icon = "switch to light", moon icon = "switch to dark"
  themeButton.innerHTML =
    theme === "light"
      ? '<i class="ri-moon-fill"></i>'
      : '<i class="ri-sun-fill"></i>';
}

let savedTheme = null;
try {
  savedTheme = localStorage.getItem(THEME_KEY);
} catch (e) {}
applyTheme(savedTheme === "light" ? "light" : "dark");

if (themeButton) {
  themeButton.addEventListener("click", () => {
    const next = document.body.classList.contains(lightClass)
      ? "dark"
      : "light";
    applyTheme(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch (e) {}
  });
}
