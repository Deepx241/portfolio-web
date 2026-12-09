
/* =========================================
   1. SELECT HTML ELEMENTS
========================================= */

const menuToggle = document.querySelector("#menu-toggle");
const navLinks = document.querySelector("#nav-links");
const navigationLinks = document.querySelectorAll(".nav-links a");

/* =========================================
   2. MOBILE NAVIGATION
========================================= */

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");

  menuToggle.classList.toggle("active", isOpen);

  menuToggle.setAttribute("aria-expanded", isOpen);

  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation"
  );
});

// Close the menu after clicking a navigation link.

navigationLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  });
});

// Close the menu when Escape is pressed.

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    navLinks.classList.remove("open");
    menuToggle.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  }
});

// Close the menu when the screen becomes desktop-sized.

window.addEventListener("resize", () => {
  if (window.innerWidth > 700) {
    navLinks.classList.remove("open");
    menuToggle.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");
  }
});

/* =========================================
   3. AUTOMATIC COPYRIGHT YEAR
========================================= */

const yearElement = document.querySelector("#year");

yearElement.textContent = new Date().getFullYear();

/* =========================================
   4. SCROLL REVEAL ANIMATIONS
========================================= */

// Add animation classes to selected elements.

const revealElements = document.querySelectorAll(`
  .section-heading,
  .about-main,
  .about-details,
  .skill-card,
  .project-card,
  .journey-item,
  .contact-card
`);

document.body.classList.add("js-ready");

revealElements.forEach((element) => {
  element.classList.add("reveal");
});

// Check whether the browser supports IntersectionObserver.

if ("IntersectionObserver" in window) {

  const observer = new IntersectionObserver(
    (entries, observerInstance) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.classList.add("visible");

          // Stop observing after the animation has happened.

          observerInstance.unobserve(entry.target);
        }

      });

    },
    {
      threshold: 0.12
    }
  );

  // Observe each selected element.

  revealElements.forEach((element) => {
    observer.observe(element);
  });

} else {

  // Fallback for older browsers.

  revealElements.forEach((element) => {
    element.classList.add("visible");
  });

}

/* =========================================
   5. ACTIVE NAVIGATION ON SCROLL
========================================= */

const sections = document.querySelectorAll(
  "main section[id]"
);

if ("IntersectionObserver" in window) {

  const sectionObserver = new IntersectionObserver(
    (entries) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          const currentId = entry.target.id;

          navigationLinks.forEach((link) => {

            const linkTarget = link.getAttribute("href");

            link.classList.toggle(
              "active",
              linkTarget === `#${currentId}`
            );

          });

        }

      });

    },
    {
      rootMargin: "-35% 0px -55% 0px"
    }
  );

  sections.forEach((section) => {
    sectionObserver.observe(section);
  });

}
