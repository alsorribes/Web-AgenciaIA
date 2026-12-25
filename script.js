// Punto de entrada para la interactividad de la web.
// Pendiente: animaciones al hacer scroll, validación del formulario, etc.

document.addEventListener("DOMContentLoaded", () => {
  // Menú móvil
  const toggle = document.querySelector(".navbar__toggle");
  const menu = document.querySelector(".navbar__links");

  const setMenu = (open) => {
    menu.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  };

  const isOpen = () => menu.classList.contains("is-open");

  toggle.addEventListener("click", () => setMenu(!isOpen()));

  // Se cierra al elegir una sección, al tocar fuera o con Escape
  menu.addEventListener("click", (e) => {
    if (e.target.closest("a")) setMenu(false);
  });

  document.addEventListener("click", (e) => {
    if (isOpen() && !e.target.closest(".navbar")) setMenu(false);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isOpen()) {
      setMenu(false);
      toggle.focus();
    }
  });
});
