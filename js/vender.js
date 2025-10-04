document.getElementById("formVender").addEventListener("submit", (e) => {
  e.preventDefault();
  const nombre = document.getElementById("nombre").value;
  const precio = document.getElementById("precio").value;
  const mensaje = document.getElementById("mensaje");

  if (!nombre || !precio) {
    mensaje.textContent = "⚠️ Por favor, completa todos los campos.";
    mensaje.style.color = "orange";
    return;
  }

  mensaje.textContent = `✅ Producto "${nombre}" publicado correctamente.`;
  mensaje.style.color = "green";
});
