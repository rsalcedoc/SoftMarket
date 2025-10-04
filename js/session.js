import { supabase } from "./supabase.js";

const loginLink = document.getElementById("login-link");
const registerLink = document.getElementById("register-link");
const logoutLink = document.getElementById("logout-link");

// Verificar sesión activa
async function checkSession() {
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (session) {
    // Usuario autenticado
    loginLink.style.display = "none";
    registerLink.style.display = "none";
    logoutLink.style.display = "inline-block";
  } else {
    // Usuario no autenticado
    loginLink.style.display = "inline-block";
    registerLink.style.display = "inline-block";
    logoutLink.style.display = "none";
  }
}

// Cerrar sesión
logoutLink.addEventListener("click", async (e) => {
  e.preventDefault();
  await supabase.auth.signOut();
  alert("Has cerrado sesión ✅");
  window.location.href = "index.html";
});

// Verificar al cargar
checkSession();
