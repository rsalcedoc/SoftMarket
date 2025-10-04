// js/register.js
import { supabase } from "./supabase.js";

const form = document.getElementById("register-form");
const message = document.getElementById("register-message");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  // Validación básica
  if (!email || !password) {
    message.textContent = "⚠️ Por favor, completa todos los campos.";
    message.style.color = "orange";
    return;
  }

  try {
    // 1️⃣ Registrar usuario en Supabase Auth
    const { data, error: signUpError } = await supabase.auth.signUp({
      email,
      password,
    });

    if (signUpError) {
      console.error("Error en registro:", signUpError.message);
      message.textContent = "❌ " + signUpError.message;
      message.style.color = "red";
      return;
    }

    const user = data.user;

    // 2️⃣ Insertar perfil asociado (solo si el registro fue exitoso)
    if (user) {
      const username = email.split("@")[0]; // nombre base

      // Insertar perfil con relación a Auth
      const { error: profileError } = await supabase
        .from("profiles")
        .insert([
          {
            user_id: user.id, // usa 'user_id' (columna en tu tabla)
            email: email,
            username: username,
            created_at: new Date().toISOString(),
          },
        ]);

      if (profileError) {
        console.error("Error al guardar perfil:", profileError.message);
        message.textContent =
          "⚠️ Usuario creado, pero error al guardar perfil: " +
          profileError.message;
        message.style.color = "orange";
        return;
      }
    }

    // 3️⃣ Mostrar mensaje de éxito
    message.textContent =
      "✅ Registro exitoso. Revisa tu correo para confirmar tu cuenta.";
    message.style.color = "green";

    // (Opcional) limpiar campos
    form.reset();

  } catch (err) {
    console.error("Excepción en el registro:", err);
    message.textContent = "❌ Error inesperado. Intenta nuevamente.";
    message.style.color = "red";
  }
});
