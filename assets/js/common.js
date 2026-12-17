// Shared navigation, cart counter and AOS setup
document.addEventListener("DOMContentLoaded", () => {
  if (window.AOS) AOS.init({ duration: 650, once: true, offset: 70 });
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const opened = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(opened));
      toggle.textContent = opened ? "×" : "☰";
    });
  }
  updateCartCount();
});

function getCart() {
  try { return JSON.parse(localStorage.getItem("novashop-cart") || "[]"); }
  catch { return []; }
}
function updateCartCount() {
  const count = getCart().reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll(".cart-count").forEach(el => el.textContent = count);
}
function addToCart(product) {
  const cart = getCart();
  const found = cart.find(item => item.id === product.id);
  if (found) found.quantity += 1;
  else cart.push({ id: product.id, title: product.title, price: product.price, quantity: 1 });
  localStorage.setItem("novashop-cart", JSON.stringify(cart));
  updateCartCount();
  showToast("Mahsulot savatchaga qo'shildi!");
}
function showToast(message) {
  let toast = document.querySelector(".site-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "site-toast";
    Object.assign(toast.style, { position:"fixed", bottom:"22px", left:"50%", transform:"translateX(-50%)", background:"#202b34", color:"#fff", padding:"12px 18px", borderRadius:"8px", zIndex:"100", fontSize:"12px", boxShadow:"0 8px 30px #0002" });
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => toast.remove(), 2200);
}
function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[char]));
}
function productCard(product) {
  const title = escapeHTML(product.title);
  const category = escapeHTML(product.category?.replaceAll("-", " ") || "product");
  const image = escapeHTML(product.thumbnail || product.images?.[0] || "");
  return `<article class="product-card" data-aos="fade-up">
    <div class="product-image"><span class="product-badge">-${Math.round(product.discountPercentage || 0)}%</span>
      <img src="${image}" alt="${title}" loading="lazy" onerror="this.src='https://placehold.co/400x400/f3f4f1/777?text=NovaShop'">
      <button class="quick-add" type="button" aria-label="Savatchaga qo'shish" data-add="${product.id}">+</button>
    </div>
    <div class="product-meta"><div style="min-width:0"><div class="product-title" title="${title}">${title}</div><div class="product-category">${category}</div></div><span class="product-rating">★ ${Number(product.rating || 0).toFixed(1)}</span></div>
    <div class="product-price">$${Number(product.price || 0).toFixed(2)}</div>
  </article>`;
}
document.addEventListener("click", event => {
  const button = event.target.closest("[data-add]");
  if (!button) return;
  const id = Number(button.dataset.add);
  const product = window.novaProducts?.find(item => item.id === id);
  if (product) addToCart(product);
});
