const root = document.documentElement;
const toggle = document.querySelector(".theme-toggle");
const icon = document.querySelector(".theme-icon");
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
let chosenTheme = null;

try {
  const saved = localStorage.getItem("bird-journal-theme");
  if (saved === "light" || saved === "dark") chosenTheme = saved;
} catch {
  // The theme control also works when the browser blocks storage.
}

function applyTheme() {
  const dark = chosenTheme ? chosenTheme === "dark" : systemTheme.matches;
  root.dataset.theme = dark ? "dark" : "light";
  toggle.setAttribute("aria-pressed", String(dark));
  toggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  toggle.title = toggle.getAttribute("aria-label");
  icon.textContent = dark ? "☼" : "◐";
}

toggle.addEventListener("click", () => {
  chosenTheme = root.dataset.theme === "dark" ? "light" : "dark";
  applyTheme();
  try {
    localStorage.setItem("bird-journal-theme", chosenTheme);
  } catch {
    // An unavailable storage area does not prevent switching themes.
  }
});

systemTheme.addEventListener("change", () => {
  if (!chosenTheme) applyTheme();
});

applyTheme();

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
if ("IntersectionObserver" in window && !reducedMotion.matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll(".reveal").forEach((element) => {
    element.classList.add("reveal-ready");
    observer.observe(element);
  });
}
