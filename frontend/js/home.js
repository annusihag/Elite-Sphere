import { apiRequest, getSession, setCartSnapshot } from "./api.js";
import { formatCurrency, renderShell, showToast } from "./common.js";

const searchInput = document.getElementById("searchInput");
const categorySelect = document.getElementById("categorySelect");
const typeSelect = document.getElementById("typeSelect");
const productGrid = document.getElementById("productGrid");
const featuredRibbon = document.getElementById("featuredRibbon");

async function loadCategories() {
  const { categories } = await apiRequest("/categories");

  categories.forEach((category) => {
    const option = document.createElement("option");
    option.value = category.slug;
    option.textContent = category.name;
    categorySelect.appendChild(option);
  });
}

async function loadProductTypes() {
  const { products } = await apiRequest("/products");
  const productTypes = [...new Set(products.map((product) => product.productType).filter(Boolean))].sort();

  productTypes.forEach((type) => {
    const option = document.createElement("option");
    option.value = type;
    option.textContent = type;
    typeSelect.appendChild(option);
  });
}

function renderFeatured(products) {
  const featuredProducts = products.filter((product) => product.featured).slice(0, 4);
  featuredRibbon.innerHTML = featuredProducts
    .map(
      (product) => `
        <article class="featured-chip">
          <small>${product.categoryName}</small>
          <strong>${product.name}</strong>
          <span>${formatCurrency(product.price)}</span>
        </article>
      `
    )
    .join("");
}

function renderProducts(products) {
  if (!products.length) {
    productGrid.innerHTML = `
      <div class="empty-state">
        <h2>No products matched your search.</h2>
        <p>Try another keyword or switch back to all categories.</p>
      </div>
    `;
    return;
  }

  productGrid.innerHTML = products
    .map(
      (product) => `
        <article class="product-card">
          <div class="product-card__image" style="background-image:url('${product.imageUrl}')"></div>
          <div class="product-card__body">
            <div class="product-card__meta">
              <span class="product-card__tag">${product.categoryName}</span>
              <span>${product.stock} left</span>
            </div>

            <div>
              <h3>${product.name}</h3>
              <div class="product-card__type">${product.productType || "Apparel"}</div>
              <p>${product.description}</p>
            </div>

            <div class="price-row">
              <strong>${formatCurrency(product.price)}</strong>
              <del>${formatCurrency(product.comparePrice)}</del>
            </div>

            <div class="selectors">
              <label class="field">
                <span>Size</span>
                <select data-size-for="${product.id}">
                  ${product.sizes.map((size) => `<option value="${size}">${size}</option>`).join("")}
                </select>
              </label>
              <label class="field">
                <span>Color</span>
                <select data-color-for="${product.id}">
                  ${product.colors.map((color) => `<option value="${color}">${color}</option>`).join("")}
                </select>
              </label>
            </div>

            <button class="btn btn--primary add-to-cart-btn" type="button" data-product-id="${product.id}">
              Add To Cart
            </button>
          </div>
        </article>
      `
    )
    .join("");

  document.querySelectorAll(".add-to-cart-btn").forEach((button) => {
    button.addEventListener("click", async () => {
      const session = getSession();
      if (!session?.token) {
        showToast("Please sign in before adding items to the cart.", "info");
        window.setTimeout(() => {
          window.location.href = "/auth.html";
        }, 900);
        return;
      }

      const productId = Number(button.dataset.productId);
      const size = document.querySelector(`[data-size-for="${productId}"]`)?.value;
      const color = document.querySelector(`[data-color-for="${productId}"]`)?.value;

      try {
        const cart = await apiRequest("/cart/items", {
          method: "POST",
          body: {
            productId,
            quantity: 1,
            size,
            color
          }
        });

        setCartSnapshot(cart);
        showToast("Item added to cart.", "success");
        await renderShell("home");
      } catch (error) {
        showToast(error.message, "error");
      }
    });
  });
}

async function loadProducts() {
  const query = new URLSearchParams();

  if (searchInput.value.trim()) {
    query.set("search", searchInput.value.trim());
  }

  if (categorySelect.value !== "all") {
    query.set("category", categorySelect.value);
  }

  if (typeSelect.value !== "all") {
    query.set("type", typeSelect.value);
  }

  const suffix = query.toString() ? `?${query.toString()}` : "";
  const { products } = await apiRequest(`/products${suffix}`);
  renderFeatured(products);
  renderProducts(products);
}

async function init() {
  await renderShell("home");
  await loadCategories();
  await loadProductTypes();
  await loadProducts();

  searchInput.addEventListener("input", () => {
    loadProducts().catch((error) => showToast(error.message, "error"));
  });

  categorySelect.addEventListener("change", () => {
    loadProducts().catch((error) => showToast(error.message, "error"));
  });

  typeSelect.addEventListener("change", () => {
    loadProducts().catch((error) => showToast(error.message, "error"));
  });
}

init().catch((error) => showToast(error.message, "error"));
