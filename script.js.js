const PRODUCTS_API = "https://ctzluwfqilwgelexslco.supabase.co/functions/v1/products-api?project_id=prime-depot-2481";
const SETTINGS_API = "https://ctzluwfqilwgelexslco.supabase.co/functions/v1/settings-api?project_id=prime-depot-2481";

let products = [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let whatsappNumber = "";

async function init() {
  const productRes = await fetch(PRODUCTS_API);
  const productData = await productRes.json();
  products = productData.products;
  renderProducts();

  const settingsRes = await fetch(SETTINGS_API);
  const settings = await settingsRes.json();

  document.getElementById("storeLogo").src = settings.logo;
  document.getElementById("aboutText").innerText = settings.about;
  document.getElementById("contactPhone").innerText = "Phone: " + settings.phone;
  whatsappNumber = settings.whatsapp;

  updateCartCount();
}

function renderProducts() {
  const grid = document.getElementById("productGrid");
  grid.innerHTML = "";

  products.forEach(product => {
    grid.innerHTML += `
      <div class="product-card">
        <img src="${product.image}" />
        <h3>${product.name}</h3>
        <p>₦${product.price.toLocaleString()}</p>
        <button onclick='addToCart(${JSON.stringify(product)})'>Add to Cart</button>
      </div>
    `;
  });
}

function addToCart(product) {
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  document.getElementById("cartCount").innerText = cart.length;
}

function openCart() {
  document.getElementById("cartDrawer").classList.add("open");
  renderCart();
}

function closeCart() {
  document.getElementById("cartDrawer").classList.remove("open");
}

function renderCart() {
  const container = document.getElementById("cartItems");
  container.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    total += item.price;
    container.innerHTML += `<p>${item.name} - ₦${item.price.toLocaleString()}</p>`;
  });

  document.getElementById("cartTotal").innerText = total.toLocaleString();
}

function checkout() {
  let message = "Hello, I want to order:%0A%0A";
  let total = 0;

  cart.forEach(item => {
    message += `${item.name} - ₦${item.price}%0A`;
    total += item.price;
  });

  message += `%0ATotal: ₦${total}`;

  window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank");
}

function scrollToShop() {
  document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
}

init();