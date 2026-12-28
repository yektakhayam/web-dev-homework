// کاتالوگ اصلی محصولات (نباید تغییر داده شود)
const masterCatalog = [
  { id: 1, title: "Wireless Headphones", price: 120, stock: 10 },
  { id: 2, title: "Mechanical Keyboard", price: 85, stock: 5 },
  { id: 3, title: "Gaming Mouse", price: 45, stock: 0 },
];

// افزودن امن محصول به سبد خرید بدون تغییر کاتالوگ اصلی
function addToCart(cart, product, quantity = 1) {
  // Guard Clauses
  if (!product) {
    console.log("❌ Invalid product.");
    return cart;
  }
  if (product.stock <= 0 || quantity > product.stock) {
    console.log(`❌ Out of stock or insufficient quantity for: ${product.title}`);
    return cart;
  }

  // کپی گرفتن از آرایه سبد خرید و آبجکت محصول برای جلوگیری از تداخل حافظه (Pointer Rule)
  const newCart = [...cart];
  const existingIndex = newCart.findIndex((item) => item.id === product.id);

  if (existingIndex !== -1) {
    newCart[existingIndex] = {
      ...newCart[existingIndex],
      quantity: newCart[existingIndex].quantity + quantity,
    };
  } else {
    newCart.push({ ...product, quantity });
  }

  return newCart;
}

// محاسبه جمع کل و اعمال تخفیف
function processOrder(order) {
  // Guard Clauses برای جلوگیری از if های تو در تو
  if (!order) {
    return { status: "Invalid order", subtotal: 0, discount: 0, total: 0 };
  }
  if (!order.items || order.items.length === 0) {
    return { status: "Cart empty", subtotal: 0, discount: 0, total: 0 };
  }
  if (!order.isPaid) {
    return { status: "Payment required", subtotal: 0, discount: 0, total: 0 };
  }

  let subtotal = 0;
  for (const item of order.items) {
    subtotal += item.price * item.quantity;
  }

  // اعمال تخفیف: 20% برای بالای 200 دلار، 10% برای بالای 100 دلار
  let discountRate = 0;
  if (subtotal >= 200) {
    discountRate = 0.2;
  } else if (subtotal >= 100) {
    discountRate = 0.1;
  }

  const discount = subtotal * discountRate;
  const total = subtotal - discount;

  return {
    status: "Order confirmed",
    subtotal: Number(subtotal.toFixed(2)),
    discount: Number(discount.toFixed(2)),
    total: Number(total.toFixed(2)),
  };
}

// تست و بررسی خودکار
let cart = [];
cart = addToCart(cart, masterCatalog[0], 2); // 2 x 120 = 240
cart = addToCart(cart, masterCatalog[1], 1); // 1 x 85 = 85

const orderResult = processOrder({ items: cart, isPaid: true });
console.log("Order Result:", orderResult);
console.log("✅ Master Catalog Integrity Check:", masterCatalog[0].stock === 10);
console.log("✅ Order Total Check:", orderResult.total === 260);
