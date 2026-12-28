const products = [
  { id: 1, title: "Laptop Pro 15", price: 1299.99, stock: 12 },
  { id: 2, title: "Mechanical Keyboard", price: 89.5, stock: 3 },
  { id: 3, title: "USB-C Hub", price: 45, stock: 0 },
  { id: 4, title: "4K Monitor", price: 399.9, stock: 7 },
];

// توابع خالص (Pure Helpers)
const formatCurrency = (amount) => `$${amount.toFixed(2)}`;

const getStockStatus = (stock) => {
  if (stock === 0) return { label: "Out of Stock", className: "badge-out-of-stock" };
  if (stock < 5) return { label: `Low Stock (${stock})`, className: "badge-low-stock" };
  return { label: "In Stock", className: "badge-in-stock" };
};

// تابع رندر DOM با استفاده امن از textContent
function renderCatalog(productList) {
  const container = document.querySelector("#catalog-container");
  if (!container) return; // Defensive Guard

  container.textContent = "";

  productList.forEach((product) => {
    const card = document.createElement("div");
    card.classList.add("card");

    const titleEl = document.createElement("h3");
    titleEl.textContent = product.title;

    const priceEl = document.createElement("p");
    priceEl.classList.add("price");
    priceEl.textContent = formatCurrency(product.price);

    const status = getStockStatus(product.stock);
    const badgeEl = document.createElement("span");
    badgeEl.classList.add("badge", status.className);
    badgeEl.textContent = status.label;

    card.append(titleEl, priceEl, badgeEl);
    container.appendChild(card);
  });
}

renderCatalog(products);
console.log("✅ Catalog rendered safely using textContent.");
