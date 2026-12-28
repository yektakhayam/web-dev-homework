const products = [
  { id: 1, title: "Wireless Headphones", price: 120, category: "Electronics", inStock: true },
  { id: 2, title: "Mechanical Keyboard", price: 85, category: "Electronics", inStock: true },
  { id: 3, title: "Ergonomic Chair", price: 250, category: "Office", inStock: true },
  { id: 4, title: "Standing Desk", price: 400, category: "Office", inStock: false },
  { id: 5, title: "Laptop Stand", price: 35, category: "Accessories", inStock: true },
  { id: 6, title: "USB-C Hub", price: 45, category: "Accessories", inStock: true },
  { id: 7, title: "4K Monitor", price: 380, category: "Electronics", inStock: true },
  { id: 8, title: "Desk Lamp", price: 28, category: "Office", inStock: true },
  { id: 9, title: "Webcam HD", price: 65, category: "Electronics", inStock: false },
  { id: 10, title: "Mouse Pad XL", price: 20, category: "Accessories", inStock: true },
  { id: 11, title: "Bluetooth Speaker", price: 90, category: "Electronics", inStock: true },
  { id: 12, title: "Cable Organizer", price: 15, category: "Accessories", inStock: true },
];

let cartCount = 0;
const productGrid = document.querySelector("#product-grid");
const searchInput = document.querySelector("#search-input");
const categorySelect = document.querySelector("#category-select");
const cartCountEl = document.querySelector("#cart-count");

function renderProducts(list) {
  productGrid.textContent = "";

  if (list.length === 0) {
    const empty = document.createElement("div");
    empty.classList.add("empty-state");
    empty.textContent = "No products found matching your criteria.";
    productGrid.appendChild(empty);
    return;
  }

  list.forEach((product) => {
    const card = document.createElement("div");
    card.classList.add("card");

    const title = document.createElement("h3");
    title.textContent = product.title;

    const category = document.createElement("p");
    category.textContent = product.category;

    const price = document.createElement("p");
    price.textContent = `$${product.price.toFixed(2)}`;

    const btn = document.createElement("button");
    btn.classList.add("add-btn");
    btn.dataset.id = product.id;
    btn.textContent = product.inStock ? "Add to Cart" : "Out of Stock";
    btn.disabled = !product.inStock;

    card.append(title, category, price, btn);
    productGrid.appendChild(card);
  });
}

function applyFilters() {
  const cleanQuery = searchInput.value.trim().toLowerCase();
  const selectedCategory = categorySelect.value;

  const filtered = products.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(cleanQuery);
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  renderProducts(filtered);
}

searchInput.addEventListener("input", applyFilters);
categorySelect.addEventListener("change", applyFilters);

// Event Delegation روی گرید
productGrid.addEventListener("click", (e) => {
  const btn = e.target.closest(".add-btn");
  if (!btn || btn.disabled) return;

  cartCount++;
  cartCountEl.textContent = cartCount;
});

renderProducts(products);
