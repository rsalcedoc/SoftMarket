document.addEventListener("DOMContentLoaded", () => {
  // Mostrar nombre del usuario
  const userName = localStorage.getItem("userName") || "Usuario";
  document.getElementById("userName").textContent = userName;

  // Cerrar sesión
  document.getElementById("logoutBtn").addEventListener("click", () => {
    localStorage.removeItem("userName");
    window.location.href = "login.html";
  });

  // Redirecciones navbar
  document.getElementById("linkInicio").addEventListener("click", (e) => {
    e.preventDefault();
    window.location.href = "dashboard.html";
  });

  document.getElementById("linkProductos").addEventListener("click", (e) => {
    e.preventDefault();
    window.location.href = "misproductos.html";
  });

  document.getElementById("linkVender").addEventListener("click", (e) => {
    e.preventDefault();
    window.location.href = "vender.html";
  });

  document.getElementById("linkPerfil").addEventListener("click", (e) => {
    e.preventDefault();
    window.location.href = "perfil.html";
  });

  // Redirecciones botones principales
  document.getElementById("btnInicio").addEventListener("click", () => {
    window.location.href = "inicio.html";
  });

  document.getElementById("btnProductos").addEventListener("click", () => {
    window.location.href = "mis-productos.html";
  });

  document.getElementById("btnVender").addEventListener("click", () => {
    window.location.href = "vender.html";
  });

  document.getElementById("btnPerfil").addEventListener("click", () => {
    window.location.href = "perfil.html";
  });
});
