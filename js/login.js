import { supabase } from "./supabase.js";

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formLogin");
  const message = document.getElementById("login-message");

  if (!form) {
    console.error("❌ No se encontró el formulario de login en el DOM.");
    return;
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!email || !password) {
      message.textContent = "⚠️ Por favor, completa todos los campos.";
      message.style.color = "orange";
      return;
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      message.textContent = "❌ Error: " + error.message;
      message.style.color = "red";
    } else {
      const user = data.user;

      if (user) {
        localStorage.setItem("userEmail", user.email);
      }

      message.textContent = "✅ Sesión iniciada con éxito, redirigiendo...";
      message.style.color = "green";

      setTimeout(() => {
        window.location.href = "dashboard.html";
      }, 1200);
    }
  });
});
