(function () {
  "use strict";

  document.documentElement.classList.add("js-enabled");
  document.body.classList.add("step-fade");

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealItems = document.querySelectorAll(".timeline-item");

  if ("IntersectionObserver" in window && !reduceMotion) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
        }
      });
    }, { threshold: 0.15 });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-revealed"));
  }

  const timeline = document.querySelector(".step-timeline");
  const progressLinks = Array.from(document.querySelectorAll(".step-progress-inner a"));
  const currentProgressLink = document.querySelector(".step-progress-inner a.is-current");
  if (progressLinks.length && currentProgressLink) {
    const currentIndex = progressLinks.indexOf(currentProgressLink);
    document.querySelector(".step-progress-inner").style.setProperty(
      "--progress-scale",
      String(currentIndex / (progressLinks.length - 1))
    );
  }
  function updateTimeline() {
    if (!timeline) return;
    const rect = timeline.getBoundingClientRect();
    const viewportPoint = window.innerHeight * 0.72;
    const progress = Math.max(0, Math.min(rect.height - 60, viewportPoint - rect.top));
    timeline.style.setProperty("--timeline-progress", `${progress}px`);
  }
  window.addEventListener("scroll", updateTimeline, { passive: true });
  updateTimeline();

  document.querySelectorAll(".accordion-button").forEach((button) => {
    const panel = button.nextElementSibling;
    const inner = panel.querySelector(".accordion-panel-inner");
    if (button.getAttribute("aria-expanded") === "true") {
      panel.style.height = `${inner.offsetHeight + 24}px`;
    }
    button.addEventListener("click", () => {
      const wasOpen = button.getAttribute("aria-expanded") === "true";
      document.querySelectorAll(".accordion-button").forEach((other) => {
        if (other !== button) {
          other.setAttribute("aria-expanded", "false");
          other.nextElementSibling.style.height = "0px";
        }
      });
      button.setAttribute("aria-expanded", String(!wasOpen));
      panel.style.height = wasOpen ? "0px" : `${inner.offsetHeight + 24}px`;
    });
  });

  const menuToggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".nav-menu");
  if (menuToggle && menu) {
    menuToggle.addEventListener("click", () => {
      const open = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!open));
      menu.classList.toggle("open", !open);
    });
  }

  const year = document.querySelector("#current-year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
