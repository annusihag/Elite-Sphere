import { apiRequest, getSession } from "./api.js";
import { formatCurrency, renderShell, requireSessionMessage, showToast } from "./common.js";

const ordersAuthMessage = document.getElementById("ordersAuthMessage");
const ordersList = document.getElementById("ordersList");

function renderOrders(orders) {
  if (!orders.length) {
    ordersList.innerHTML = `
      <div class="empty-state">
        <h2>No orders placed yet.</h2>
        <p>Once checkout is completed, orders will appear here automatically.</p>
        <a class="btn btn--primary" href="/">Shop Now</a>
      </div>
    `;
    return;
  }

  ordersList.innerHTML = orders
    .map(
      (order) => `
        <article class="order-card">
          <div class="order-meta">
            <div>
              <h3>Order #${order.id}</h3>
              <p>${new Date(order.createdAt).toLocaleString()}</p>
            </div>
            <div>
              <strong>${order.status}</strong>
              <p>${formatCurrency(order.totalAmount)}</p>
            </div>
          </div>
          <p>${order.shippingName} | ${order.shippingEmail} | ${order.shippingPhone}</p>
          <p>${order.shippingAddress}</p>
          <p>Payment: ${order.paymentMethod}</p>
          <div class="order-items">
            ${order.items
              .map(
                (item) => `
                  <div class="order-item">
                    <div>
                      <strong>${item.productName}</strong>
                      <div>Size: ${item.size} | Color: ${item.color}</div>
                    </div>
                    <div>${item.quantity} x ${formatCurrency(item.unitPrice)}</div>
                  </div>
                `
              )
              .join("")}
          </div>
        </article>
      `
    )
    .join("");
}

async function init() {
  await renderShell("orders");
  const session = getSession();

  if (!session?.token) {
    requireSessionMessage(
      ordersAuthMessage,
      "Please sign in to see your orders.",
      "Order history is available after you create an account and complete checkout."
    );
    ordersList.innerHTML = "";
    return;
  }

  const { orders } = await apiRequest("/orders");
  renderOrders(orders);
}

init().catch((error) => showToast(error.message, "error"));
