document.addEventListener("DOMContentLoaded", () => {
  if (document.querySelector(".llama-brand")) return;

  const brand = document.createElement("div");
  brand.className = "llama-brand";

  brand.innerHTML = `
    <div class="llama-brand-icon">▲</div>
    <div>
      <div class="llama-brand-title">FLIMSYLLAMA</div>
      <div class="llama-brand-subtitle">HOMELAB</div>
    </div>
  `;

  document.body.prepend(brand);
});
