document.addEventListener("DOMContentLoaded", () => {
  const products = ["Antivirus Pro", "Gestor Contable", "Editor Visual"];
  const container = document.getElementById("product-list");

  products.forEach((product) => {
    const div = document.createElement("div");
    div.textContent = "🧩 " + product;
    container.appendChild(div);
  });
});
