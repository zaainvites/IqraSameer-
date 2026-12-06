document.addEventListener("DOMContentLoaded", () => {
  window.setTimeout(() => document.body.classList.add("loaded"), 550);

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("visible"));
  }

  // A few subtle falling rose petals; disabled for reduced-motion preferences.
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const layer = document.querySelector(".petal-layer");
    for (let i = 0; i < 13; i++) {
      const petal = document.createElement("span");
      petal.className = "petal";
      petal.style.left = `${Math.random() * 100}%`;
      petal.style.animationDuration = `${12 + Math.random() * 14}s`;
      petal.style.animationDelay = `${-Math.random() * 20}s`;
      petal.style.opacity = `${0.25 + Math.random() * 0.45}`;
      petal.style.transform = `scale(${0.55 + Math.random() * 0.8})`;
      layer.appendChild(petal);
    }
  }
});
