const body = document.body;
const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const nav = document.querySelector(".nav");
const savedTheme = localStorage.getItem("page-theme");

function setTheme(theme) {
  body.classList.toggle("theme-dark", theme === "dark");
  body.classList.toggle("theme-light", theme !== "dark");

  if (themeToggle) {
    themeToggle.textContent = theme === "dark" ? "Світла тема" : "Темна тема";
  }

  localStorage.setItem("page-theme", theme);
}

setTheme(savedTheme || "light");

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const nextTheme = body.classList.contains("theme-dark") ? "light" : "dark";
    setTheme(nextTheme);
  });
}

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

function setupCarousel(options) {
  const items = Array.from(document.querySelectorAll(options.itemSelector));
  const dots = document.getElementById(options.dotsId);
  const prev = document.getElementById(options.prevId);
  const next = document.getElementById(options.nextId);
  const swipeArea = document.querySelector(options.swipeSelector);
  let activeIndex = 0;
  let touchStartX = 0;

  if (!items.length) return;

  function show(index) {
    activeIndex = (index + items.length) % items.length;

    items.forEach((item, itemIndex) => {
      item.classList.toggle("active", itemIndex === activeIndex);
    });

    if (dots) {
      Array.from(dots.children).forEach((dot, dotIndex) => {
        dot.classList.toggle("active", dotIndex === activeIndex);
      });
    }
  }

  if (dots) {
    items.forEach((item, index) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", `${options.dotLabel} ${index + 1}`);
      dot.addEventListener("click", () => show(index));
      dots.appendChild(dot);
    });
  }

  if (prev) {
    prev.addEventListener("click", () => show(activeIndex - 1));
  }

  if (next) {
    next.addEventListener("click", () => show(activeIndex + 1));
  }

  if (swipeArea) {
    swipeArea.addEventListener("touchstart", (event) => {
      touchStartX = event.changedTouches[0].clientX;
    }, { passive: true });

    swipeArea.addEventListener("touchend", (event) => {
      const touchEndX = event.changedTouches[0].clientX;
      const diff = touchEndX - touchStartX;

      if (Math.abs(diff) > 45) {
        show(activeIndex + (diff < 0 ? 1 : -1));
      }
    }, { passive: true });
  }

  show(0);

  if (options.interval) {
    setInterval(() => show(activeIndex + 1), options.interval);
  }
}

setupCarousel({
  itemSelector: ".slide",
  dotsId: "slideDots",
  prevId: "prevSlide",
  nextId: "nextSlide",
  swipeSelector: ".slideshow",
  dotLabel: "Показати слайд",
  interval: 6000
});

setupCarousel({
  itemSelector: ".movie-card",
  dotsId: "movieDots",
  prevId: "prevMovie",
  nextId: "nextMovie",
  swipeSelector: ".movie-carousel",
  dotLabel: "Показати фільм"
});
