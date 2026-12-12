// Año automático en el pie de página.
document.querySelectorAll("[data-anio]").forEach((elemento) => {
  elemento.textContent = new Date().getFullYear();
});
