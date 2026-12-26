const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Abrir menu");
    });
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();
\n// Mantém a abertura até o site terminar de carregar e respeita a animação mínima.
const launchScreen = document.querySelector("#app-launch");
if (launchScreen) {
  const launchStartedAt = performance.now();
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const closeLaunch = () => {
    const minimumDuration = reducedMotion ? 0 : 2250;
    const remaining = Math.max(0, minimumDuration - (performance.now() - launchStartedAt));
    window.setTimeout(() => {
      launchScreen.classList.add("is-leaving");
      window.setTimeout(() => launchScreen.remove(), 650);
    }, remaining);
  };
  if (document.readyState === "complete") closeLaunch();
  else window.addEventListener("load", closeLaunch, { once: true });
}
