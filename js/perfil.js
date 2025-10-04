import { supabase } from "./supabase.js";

document.addEventListener("DOMContentLoaded", async () => {
  // --- Obtener usuario autenticado ---
  const { data: { user }, error: userError } = await supabase.auth.getUser();

  if (userError || !user) {
    window.location.href = "login.html";
    return;
  }

  const userId = user.id;
  const userEmail = user.email;

  // --- Referencias a elementos del DOM ---
  const userNameEl = document.getElementById("user-name");
  const userEmailEl = document.getElementById("user-email");
  const descEl = document.getElementById("user-description");
  const imgEl = document.getElementById("profile-img");
  const uploadInput = document.getElementById("upload-photo");
  const saveBtn = document.getElementById("save-profile");
  const logoutBtn = document.getElementById("logout-btn");

  // Mostrar correo
  userEmailEl.textContent = `📧 ${userEmail}`;

  // --- Cargar datos del perfil ---
  const { data: profile, error: loadError } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .single();

  if (loadError && loadError.code !== "PGRST116") {
    console.error(loadError);
    alert("❌ Error al cargar el perfil.");
    return;
  }

  // Si no existe el perfil, lo creamos
  if (!profile) {
    await supabase.from("profiles").insert({
      id: userId,
      email: userEmail,
      username: userEmail.split("@")[0],
      description: "",
      avatar_url: "",
    });
    userNameEl.textContent = userEmail.split("@")[0];
  } else {
    userNameEl.textContent = profile.username || "Usuario";
    descEl.value = profile.description || "";
    if (profile.avatar_url) imgEl.src = profile.avatar_url;
  }

  // --- Subir y actualizar foto de perfil ---
  uploadInput.addEventListener("change", async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const fileExt = file.name.split(".").pop();
    const fileName = `${userId}-${Date.now()}.${fileExt}`;
    const filePath = `${fileName}`;

    // Subir archivo al bucket "avatars"
    const { error: uploadError } = await supabase.storage
      .from("avatars")
      .upload(filePath, file, { upsert: true });

    if (uploadError) {
      alert("❌ Error al subir la imagen: " + uploadError.message);
      return;
    }

    // Obtener URL pública
    const { data } = supabase.storage.from("avatars").getPublicUrl(filePath);
    const publicUrl = data.publicUrl;

    // Mostrar imagen en la interfaz
    imgEl.src = publicUrl;

    // Actualizar la base de datos
    const { error: updateError } = await supabase
      .from("profiles")
      .update({ avatar_url: publicUrl })
      .eq("id", userId);

    if (updateError) {
      alert("❌ Error al actualizar imagen: " + updateError.message);
    } else {
      alert("✅ Foto actualizada correctamente.");
    }
  });

  // --- Guardar descripción y nombre ---
  saveBtn.addEventListener("click", async () => {
    const description = descEl.value.trim();
    const username = userNameEl.textContent.trim();

    const { error: updateError } = await supabase.from("profiles").upsert({
      id: userId,
      email: userEmail,
      username,
      description,
    });

    if (updateError) {
      alert("❌ Error al guardar perfil: " + updateError.message);
    } else {
      alert("✅ Perfil actualizado correctamente.");
    }
  });

  // --- Cerrar sesión ---
  logoutBtn.addEventListener("click", async () => {
    await supabase.auth.signOut();
    localStorage.clear();
    window.location.href = "login.html";
  });
});
