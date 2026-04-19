import { apiRequest, clearCartSnapshot, getSession, setCartSnapshot } from "./api.js";
import { formatCurrency, renderShell, requireSessionMessage, showToast } from "./common.js";

const cartAuthMessage = document.getElementById("cartAuthMessage");
const cartItems = document.getElementById("cartItems");
const itemCount = document.getElementById("itemCount");
const subtotalAmount = document.getElementById("subtotalAmount");
const checkoutForm = document.getElementById("checkoutForm");

function setSummary(cart) {
  itemCount.textContent = String(cart.count || 0);
  subtotalAmount.textContent = formatCurrency(cart.subtotal || 0);
}

function renderCart(cart) {
  setCartSnapshot(cart);
  setSummary(cart);

  if (!cart.items.length) {
    cartItems.innerHTML = `
      <div class="empty-state">
        <h2>Your cart is empty.</h2>
        <p>Browse the collection and add something premium to the bag.</p>
        <a class="btn btn--primary" href="/">Continue Shopping</a>
      </div>
    `;
    return;
  }

  cartItems.innerHTML = cart.items
    .map(
      (item) => `
        <article class="cart-item">
          <div class="cart-item__image" style="background-image:url('${item.imageUrl}')"></div>
          <div class="cart-item__body">
            <div class="cart-item__meta">
              <h3>${item.name}</h3>
              <strong>${formatCurrency(item.lineTotal)}</strong>
            </div>
            <div class="cart-item__details">Size: ${item.size} | Color: ${item.color}</div>
            <div class="cart-item__meta">
              <div class="quantity-controls">
                <button type="button" data-action="decrease" data-id="${item.id}">-</button>
                <strong>${item.quantity}</strong>
                <button type="button" data-action="increase" data-id="${item.id}">+</button>
              </div>
              <button class="remove-btn" type="button" data-action="remove" data-id="${item.id}">Remove</button>
            </div>
          </div>
        </article>
      `
    )
    .join("");

  document.querySelectorAll("[data-action]").forEach((button) => {
    button.addEventListener("click", async () => {
      const action = button.dataset.action;
      const id = button.dataset.id;
      const currentItem = cart.items.find((item) => String(item.id) === id);

      try {
        if (action === "remove") {
          await apiRequest(`/cart/items/${id}`, { method: "DELETE" });
        } else if (action === "increase") {
          await apiRequest(`/cart/items/${id}`, {
            method: "PATCH",
            body: { quantity: currentItem.quantity + 1 }
          });
        } else {
          await apiRequest(`/cart/items/${id}`, {
            method: "PATCH",
            body: { quantity: currentItem.quantity - 1 }
          });
        }

        await loadCart();
        await renderShell("cart");
      } catch (error) {
        showToast(error.message, "error");
      }
    });
  });
}

async function loadCart() {
  const cart = await apiRequest("/cart");
  renderCart(cart);
}

checkoutForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  try {
    const { order } = await apiRequest("/orders", {
      method: "POST",
      body: {
        shippingName: document.getElementById("shippingName").value.trim(),
        shippingEmail: document.getElementById("shippingEmail").value.trim(),
        shippingPhone: document.getElementById("shippingPhone").value.trim(),
        shippingAddress: document.getElementById("shippingAddress").value.trim(),
        paymentMethod: document.getElementById("paymentMethod").value
      }
    });

    clearCartSnapshot();
    showToast(`Order #${order.id} placed successfully.`, "success");

    window.setTimeout(() => {
      window.location.href = "/orders.html";
    }, 900);
  } catch (error) {
    showToast(error.message, "error");
  }
});

async function init() {
  await renderShell("cart");
  const session = getSession();

  if (!session?.token) {
    requireSessionMessage(
      cartAuthMessage,
      "Please sign in to view the cart.",
      "Your cart and checkout are tied to your account so they can be saved in the database."
    );
    cartItems.innerHTML = "";
    setSummary({ count: 0, subtotal: 0 });
    checkoutForm.classList.add("hidden");
    return;
  }

  document.getElementById("shippingName").value = session.user?.name || "";
  document.getElementById("shippingEmail").value = session.user?.email || "";
  await loadCart();
}

init().catch((error) => showToast(error.message, "error"));
