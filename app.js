
// =============================================
// LUXE BEAUTY GH — MAIN WEBSITE APPLICATION
// =============================================

const WHATSAPP_NUMBER = "233536405605";

const money = amount =>
  new Intl.NumberFormat("en-GH", {
    style: "currency",
    currency: "GHS",
    maximumFractionDigits: 2
  }).format(amount);

let activeCategory = "All";
let activeSearch = "";
let activeSort = "featured";

let cart = [];

try {
  cart = JSON.parse(localStorage.getItem("luxeCart") || "[]");
  if (!Array.isArray(cart)) cart = [];
} catch {
  cart = [];
}

const grid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const emptyState = document.getElementById("emptyState");
const sortSelect = document.getElementById("sortSelect");

const cartCount = document.getElementById("cartCount");
const cartOpen = document.getElementById("cartOpen");
const cartClose = document.getElementById("cartClose");
const cartOverlay = document.getElementById("cartOverlay");
const cartDrawer = document.getElementById("cartDrawer");
const cartItems = document.getElementById("cartItems");
const cartSubtotal = document.getElementById("cartSubtotal");
const checkoutBtn = document.getElementById("checkoutBtn");
const continueShopping = document.getElementById("continueShopping");

const productModal = document.getElementById("productModal");
const modalContent = document.getElementById("modalContent");
const modalClose = document.getElementById("modalClose");

const searchFocus = document.getElementById("searchFocus");
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

// =============================================
// PRODUCT HELPERS
// =============================================

function getProduct(id) {
  return PRODUCTS.find(product => product.id === Number(id));
}

function getProductImage(product) {
  if (product.image && product.image.trim()) {
    return `
      <img
        src="${escapeHTML(product.image)}"
        alt="${escapeHTML(product.name)}"
        loading="lazy"
        onerror="this.style.display='none';this.nextElementSibling.style.display='flex';"
      >
      <div class="product-placeholder" style="display:none;">
        LUXE BEAUTY GH
      </div>
    `;
  }

  return `<div class="product-placeholder">LUXE BEAUTY GH</div>`;
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function getPrice(product, size) {
  const prices = product.sizePrices || SIZE_PRICES;
  return prices[size] || prices["30ml"];
}

function getAvailableSizes(product) {
  const prices = product.sizePrices || SIZE_PRICES;
  return Object.keys(prices);
}

// =============================================
// PRODUCT DISPLAY
// =============================================

function renderProducts() {
  if (!grid) return;

  let filteredProducts = PRODUCTS.filter(product => {
    const matchesCategory =
      activeCategory === "All" ||
      product.category === activeCategory;

    const searchText = (
      product.name + " " +
      product.brand + " " +
      product.category
    ).toLowerCase();

    const matchesSearch = searchText.includes(
      activeSearch.toLowerCase()
    );

    return matchesCategory && matchesSearch;
  });

  if (activeSort === "price-low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (activeSort === "price-high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  if (activeSort === "name") {
    filteredProducts.sort((a, b) =>
      a.name.localeCompare(b.name)
    );
  }

  grid.innerHTML = filteredProducts.map(product => `
    <article class="product-card">

      <div class="product-image">
        ${getProductImage(product)}
        <span class="product-tag">
          ${escapeHTML(product.tag || "New Arrival")}
        </span>
      </div>

      <div class="product-info">

        <span class="product-brand">
          ${escapeHTML(product.brand)}
        </span>

        <h3>${escapeHTML(product.name)}</h3>

        <p class="product-size">
          Available in multiple sizes
        </p>

        <p class="product-price">
          From ${money(product.price)}
        </p>

        <div class="product-actions">
          <button
            type="button"
            onclick="openProduct(${product.id})"
          >
            View Details
          </button>
        </div>

      </div>
    </article>
  `).join("");

  if (emptyState) {
    emptyState.style.display =
      filteredProducts.length ? "none" : "block";
  }
}

// =============================================
// CATEGORY FILTERS
// =============================================

document.querySelectorAll("[data-filter]").forEach(button => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.filter;

    document.querySelectorAll("[data-filter]").forEach(item => {
      item.classList.toggle(
        "active",
        item.dataset.filter === activeCategory
      );
    });

    renderProducts();
  });
});

document.querySelectorAll("[data-category-link]").forEach(link => {
  link.addEventListener("click", () => {
    activeCategory = link.dataset.categoryLink;

    document.querySelectorAll("[data-filter]").forEach(item => {
      item.classList.toggle(
        "active",
        item.dataset.filter === activeCategory
      );
    });

    renderProducts();
  });
});

// =============================================
// SEARCH AND SORT
// =============================================

if (searchInput) {
  searchInput.addEventListener("input", event => {
    activeSearch = event.target.value;
    renderProducts();
  });
}

if (sortSelect) {
  sortSelect.addEventListener("change", event => {
    activeSort = event.target.value;
    renderProducts();
  });
}

if (searchFocus && searchInput) {
  searchFocus.addEventListener("click", () => {
    searchInput.focus();
    document.getElementById("shop")?.scrollIntoView({
      behavior: "smooth"
    });
  });
}

// =============================================
// PRODUCT DETAILS
// =============================================

function openProduct(id) {
  const product = getProduct(id);
  if (!product || !productModal || !modalContent) return;

  const sizes = getAvailableSizes(product);

  modalContent.innerHTML = `
    <div class="modal-product">

      <div>
        ${getProductImage(product)}
      </div>

      <div>

        <span class="product-brand">
          ${escapeHTML(product.brand)}
        </span>

        <h2>${escapeHTML(product.name)}</h2>

        <p>${escapeHTML(product.description)}</p>

        <label for="productSize">
          Choose perfume size
        </label>

        <select id="productSize" class="search-input">
          ${sizes.map(size => {
            const price = getPrice(product, size);
            return `
              <option value="${size}">
                ${size} — ${money(price.retail)}
              </option>
            `;
          }).join("")}
        </select>

        <p class="price" id="modalPrice">
          ${money(getPrice(product, sizes[0]).retail)}
        </p>

        <button
          type="button"
          class="btn"
          id="modalAddToCart"
        >
          ADD TO CART
        </button>

      </div>
    </div>
  `;

  const sizeSelect = document.getElementById("productSize");
  const priceDisplay = document.getElementById("modalPrice");
  const addButton = document.getElementById("modalAddToCart");

  sizeSelect.addEventListener("change", () => {
    const selectedPrice = getPrice(product, sizeSelect.value);
    priceDisplay.textContent = money(selectedPrice.retail);
  });

  addButton.addEventListener("click", () => {
    addToCart(product.id, sizeSelect.value);
    closeProductModal();
  });

  productModal.classList.add("open");
  document.body.classList.add("no-scroll");
}

function closeProductModal() {
  productModal?.classList.remove("open");
  document.body.classList.remove("no-scroll");
}

if (modalClose) {
  modalClose.addEventListener("click", closeProductModal);
}

if (productModal) {
  productModal.addEventListener("click", event => {
    if (event.target === productModal) {
      closeProductModal();
    }
  });
}

// =============================================
// SHOPPING CART
// =============================================

function saveCart() {
  localStorage.setItem("luxeCart", JSON.stringify(cart));
}

function addToCart(productId, size = "30ml") {
  const product = getProduct(productId);
  if (!product) return;

  const selectedPrice = getPrice(product, size);
  if (!selectedPrice) return;

  const existingItem = cart.find(item =>
    item.id === product.id && item.size === size
  );

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      size,
      quantity: 1
    });
  }

  saveCart();
  renderCart();
  openCart();
}

function removeFromCart(productId, size) {
  cart = cart.filter(item =>
    !(item.id === Number(productId) && item.size === size)
  );

  saveCart();
  renderCart();
}

function changeQuantity(productId, size, change) {
  const item = cart.find(item =>
    item.id === Number(productId) && item.size === size
  );

  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {
    removeFromCart(productId, size);
    return;
  }

  saveCart();
  renderCart();
}

function renderCart() {
  if (!cartItems) return;

  let subtotal = 0;
  let totalQuantity = 0;

  cartItems.innerHTML = cart.map(item => {
    const product = getProduct(item.id);

    if (!product) return "";

    const selectedPrice = getPrice(product, item.size);
    const lineTotal = selectedPrice.retail * item.quantity;

    subtotal += lineTotal;
    totalQuantity += item.quantity;

    return `
      <div class="cart-item">

        <div>
          ${getProductImage(product)}
        </div>

        <div>
          <h4>${escapeHTML(product.name)}</h4>
          <p>${escapeHTML(product.brand)} · ${escapeHTML(item.size)}</p>
          <p>${money(selectedPrice.retail)} each</p>

          <button
            type="button"
            onclick="removeFromCart(${product.id}, '${item.size}')"
          >
            Remove
          </button>
        </div>

        <div>
          <button
            type="button"
            onclick="changeQuantity(${product.id}, '${item.size}', -1)"
          >−</button>

          <strong>${item.quantity}</strong>

          <button
            type="button"
            onclick="changeQuantity(${product.id}, '${item.size}', 1)"
          >+</button>

          <p>${money(lineTotal)}</p>
        </div>

      </div>
    `;
  }).join("");

  if (cart.length === 0) {
    cartItems.innerHTML = `
      <p class="empty-state">
        Your shopping cart is empty.
      </p>
    `;
  }

  if (cartCount) {
    cartCount.textContent = totalQuantity;
  }

  if (cartSubtotal) {
    cartSubtotal.textContent = money(subtotal);
  }
}

// =============================================
// OPEN AND CLOSE CART
// =============================================

function openCart() {
  cartDrawer?.classList.add("open");
  cartOverlay?.classList.add("active");
  document.body.classList.add("no-scroll");
}

function closeCart() {
  cartDrawer?.classList.remove("open");
  cartOverlay?.classList.remove("active");
  document.body.classList.remove("no-scroll");
}

if (cartOpen) {
  cartOpen.addEventListener("click", openCart);
}

if (cartClose) {
  cartClose.addEventListener("click", closeCart);
}

if (cartOverlay) {
  cartOverlay.addEventListener("click", closeCart);
}

if (continueShopping) {
  continueShopping.addEventListener("click", closeCart);
}

// =============================================
// WHATSAPP CHECKOUT
// =============================================

function checkoutWhatsApp() {
  if (cart.length === 0) {
    alert("Your cart is empty. Please add a perfume first.");
    return;
  }

  let message = "Hello LUXE BEAUTY GH! I would like to place an order:\n\n";

  let total = 0;

  cart.forEach(item => {
    const product = getProduct(item.id);
    if (!product) return;

    const selectedPrice = getPrice(product, item.size);
    const lineTotal = selectedPrice.retail * item.quantity;

    total += lineTotal;

    message +=
      `${product.name} (${product.brand})\n` +
      `Size: ${item.size}\n` +
      `Quantity: ${item.quantity}\n` +
      `Price: ${money(lineTotal)}\n\n`;
  });

  message += `Order total: ${money(total)}\n\n`;
  message += "Please confirm availability and delivery details. Thank you!";

  const whatsappURL =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  window.open(whatsappURL, "_blank");
}

if (checkoutBtn) {
  checkoutBtn.addEventListener("click", checkoutWhatsApp);
}

// =============================================
// MOBILE NAVIGATION
// =============================================

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    mainNav.classList.toggle("active");
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("active");
    });
  });
}

// =============================================
// FOOTER YEAR
// =============================================

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// =============================================
// INITIALISE WEBSITE
// =============================================

renderProducts();
renderCart();
