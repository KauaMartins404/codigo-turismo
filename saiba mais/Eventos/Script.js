// Menu responsivo toggle
const toggle = document.querySelector(".nav-toggle");
const menu = document.querySelector(".nav-menu");

if (toggle && menu) {
  toggle.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", !expanded);
    menu.classList.toggle("mostrar");
  });
}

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

ScrollReveal().reveal(".atracao-imagem-principal", {
  delay: 300,
  distance: "50px",
  origin: "left",
  duration: 800,
});

ScrollReveal().reveal(".atracao-info", {
  delay: 500,
  distance: "50px",
  origin: "right",
  duration: 800,
});

ScrollReveal().reveal(".info-item", {
  interval: 150,
  distance: "30px",
  origin: "bottom",
  duration: 600,
});

ScrollReveal().reveal(".galeria-item", {
  interval: 100,
  distance: "30px",
  origin: "bottom",
  duration: 600,
});

// Lightbox simples para galeria
const galeriaItens = document.querySelectorAll('.galeria-item img');
galeriaItens.forEach(img => {
  img.addEventListener('click', function() {
    const lightbox = document.createElement('div');
    lightbox.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0,0,0,0.9);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
      cursor: pointer;
    `;
    
    const lightboxImg = document.createElement('img');
    lightboxImg.src = this.src;
    lightboxImg.style.cssText = `
      max-width: 90%;
      max-height: 90%;
      object-fit: contain;
    `;
    
    lightbox.appendChild(lightboxImg);
    document.body.appendChild(lightbox);
    
    lightbox.addEventListener('click', function() {
      document.body.removeChild(lightbox);
    });
  });
});

// Efeito especial para as curiosidades
const curiosidades = document.querySelectorAll('.curiosidade-item');
curiosidades.forEach((curiosidade, index) => {
  curiosidade.addEventListener('mouseenter', function() {
    this.style.transform = 'translateX(10px)';
    this.style.transition = 'transform 0.3s ease';
  });
  
  curiosidade.addEventListener('mouseleave', function() {
    this.style.transform = 'translateX(0)';
  });
});