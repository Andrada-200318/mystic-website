// ---------- The golden wire round "manifest content" and "latent content" ----------
// Each wire draws itself round its words the first time they scroll into view.
// Without this script, or for visitors who prefer less motion, the wires are simply already drawn.

const wiredWords = document.querySelectorAll(".dw-circled");
const calmMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (wiredWords.length && "IntersectionObserver" in window && !calmMotion) {
  document.documentElement.classList.add("dw-wires-waiting");

  const wireWatcher = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-drawn");
      wireWatcher.unobserve(entry.target);
    });
  }, { rootMargin: "0px 0px -20% 0px" });

  wiredWords.forEach((words) => wireWatcher.observe(words));
}
