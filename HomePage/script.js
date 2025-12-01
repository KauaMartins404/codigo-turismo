// Menu responsivo toggle
const toggle = document.querySelector(".nav-toggle");
const menu = document.querySelector(".nav-menu");

toggle.addEventListener("click", () => {
  const expanded = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", !expanded);
  menu.classList.toggle("mostrar");
});

// Botão "Voltar ao topo"
const btnTopo = document.querySelector(".btn-topo");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    btnTopo.style.display = "flex";
  } else {
    btnTopo.style.display = "none";
  }
});

// ScrollReveal animações
ScrollReveal().reveal(".banner h1", {
  delay: 200,
  distance: "50px",
  origin: "top",
  duration: 800,
});

ScrollReveal().reveal(".banner p", {
  delay: 400,
  distance: "50px",
  origin: "bottom",
  duration: 800,
});

ScrollReveal().reveal(".botao", {
  delay: 600,
  distance: "30px",
  origin: "bottom",
  duration: 800,
});

ScrollReveal().reveal(".ponto", {
  interval: 200,
  distance: "40px",
  origin: "bottom",
  duration: 800,
});