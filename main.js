(function () {
  "use strict";

  const navbar = document.getElementById("navbar");
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");
  const scrollThreshold = 50;

  function handleScroll() {
    if (window.scrollY > scrollThreshold) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }

  function toggleMobileMenu() {
    navToggle.classList.toggle("active");
    navMenu.classList.toggle("open");
  }

  function closeMobileMenu() {
    navToggle.classList.remove("active");
    navMenu.classList.remove("open");
  }

  navLinks.forEach(function (link) {
    link.addEventListener("mouseenter", function () {
      link.style.transition = "color 0.3s ease, background 0.3s ease, transform 0.3s ease";
    });

    link.addEventListener("click", closeMobileMenu);
  });

  if (navToggle) {
    navToggle.addEventListener("click", toggleMobileMenu);
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  window.addEventListener("resize", function () {
    if (window.innerWidth > 768) {
      closeMobileMenu();
    }
  });
})();
