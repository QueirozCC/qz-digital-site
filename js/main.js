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
\n// Encerra a abertura animada sem atrasar o carregamento do conteúdo.
const launchScreen = document.querySelector("#app-launch");
if (launchScreen) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const closeLaunch = () => {
    launchScreen.classList.add("is-leaving");
    window.setTimeout(() => launchScreen.remove(), 650);
  };
  if (reducedMotion) closeLaunch();
  else window.setTimeout(closeLaunch, 2250);
}
