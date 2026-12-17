// Home page: load a small featured selection from DummyJSON
document.addEventListener("DOMContentLoaded", async () => {
  const target = document.getElementById("home-products");
  if (!target) return;
  try {
    const response = await fetch("https://dummyjson.com/products?limit=8&select=id,title,description,category,price,discountPercentage,rating,thumbnail,images");
    if (!response.ok) throw new Error("API request failed");
    const data = await response.json();
    window.novaProducts = data.products || [];
    target.innerHTML = window.novaProducts.slice(0, 8).map(productCard).join("");
    if (window.AOS) AOS.refresh();
  } catch (error) {
    target.innerHTML = '<p class="loading">Mahsulotlarni yuklab bo‘lmadi. Internet aloqasini tekshirib, sahifani yangilang.</p>';
    console.error(error);
  }
});
