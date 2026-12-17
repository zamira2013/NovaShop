// Products page: API, search, category filter, sorting and load more
document.addEventListener("DOMContentLoaded", async () => {
  const grid = document.getElementById("products-grid");
  if (!grid) return;
  const search = document.getElementById("search-input");
  const category = document.getElementById("category-filter");
  const sort = document.getElementById("sort-select");
  const label = document.getElementById("results-label");
  const empty = document.getElementById("empty-state");
  const more = document.getElementById("load-more");
  let allProducts = [], visibleCount = 12;

  try {
    const [productsResponse, categoriesResponse] = await Promise.all([
      fetch("https://dummyjson.com/products?limit=0"),
      fetch("https://dummyjson.com/products/category-list")
    ]);
    if (!productsResponse.ok || !categoriesResponse.ok) throw new Error("API request failed");
    const productData = await productsResponse.json();
    const categories = await categoriesResponse.json();
    allProducts = productData.products || [];
    window.novaProducts = allProducts;
    categories.forEach(item => {
      const option = document.createElement("option");
      option.value = item;
      option.textContent = item.replaceAll("-", " ").replace(/\b\w/g, letter => letter.toUpperCase());
      category.appendChild(option);
    });
    render();
  } catch (error) {
    grid.innerHTML = '<p class="loading">Mahsulotlarni yuklab bo‘lmadi. Internet aloqasini tekshirib, sahifani yangilang.</p>';
    label.textContent = "Xatolik yuz berdi";
    console.error(error);
  }

  function render() {
    const query = search.value.trim().toLowerCase();
    let filtered = allProducts.filter(item =>
      item.title.toLowerCase().includes(query) &&
      (!category.value || item.category === category.value)
    );
    if (sort.value === "low") filtered.sort((a,b) => a.price - b.price);
    if (sort.value === "high") filtered.sort((a,b) => b.price - a.price);
    if (sort.value === "rating") filtered.sort((a,b) => b.rating - a.rating);
    label.textContent = `${filtered.length} ta mahsulot`;
    const shown = filtered.slice(0, visibleCount);
    grid.innerHTML = shown.length ? shown.map(productCard).join("") : "";
    empty.hidden = shown.length !== 0;
    more.hidden = visibleCount >= filtered.length;
    if (window.AOS) AOS.refresh();
  }
  search.addEventListener("input", () => { visibleCount = 12; render(); });
  category.addEventListener("change", () => { visibleCount = 12; render(); });
  sort.addEventListener("change", render);
  more.addEventListener("click", () => { visibleCount += 12; render(); });
});
