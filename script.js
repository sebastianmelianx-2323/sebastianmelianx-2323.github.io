// 1. Menú hamburguesa en móvil: abre y cierra el menú
const menuBtn = document.querySelector(".menu-btn");
const menu = document.querySelector(".menu");

menuBtn.addEventListener("click", () => {
  const abierto = menu.classList.toggle("abierto");
  menuBtn.setAttribute("aria-expanded", abierto);
});

// Cierra el menú al pulsar un enlace
menu.querySelectorAll("a").forEach((enlace) => {
  enlace.addEventListener("click", () => {
    menu.classList.remove("abierto");
    menuBtn.setAttribute("aria-expanded", false);
  });
});

// 2. Año actual automático en el pie de página
document.getElementById("anio").textContent = new Date().getFullYear();

// 3. Las secciones aparecen suavemente al hacer scroll
const secciones = document.querySelectorAll(".seccion");

const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (entrada.isIntersecting) {
      entrada.target.classList.add("visible");
      observador.unobserve(entrada.target);
    }
  });
}, { threshold: 0.15 });

secciones.forEach((seccion) => {
  seccion.classList.add("oculto");
  observador.observe(seccion);
});
