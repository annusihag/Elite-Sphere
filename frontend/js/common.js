import { apiRequest, clearSession, getCartSnapshot, getSession, setCartSnapshot } from "./api.js";

export function formatCurrency(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(value || 0);
}

export async function renderShell(activePage = "home") {
  const header = document.getElementById("site-header");
  const footer = document.getElementById("site-footer");
  const session = getSession();
  const name = session?.user?.name?.split(" ")[0] || "Guest";
  let cartCount = getCartSnapshot()?.count || 0;

  if (session?.token) {
    try {
      const cart = await apiRequest("/cart");
      cartCount = cart.count || 0;
      setCartSnapshot(cart);
    } catch {
      cartCount = 0;
    }
  }

  if (header) {
    header.innerHTML = `
      <header class="site-header site-header--sticky">
        <div class="site-header__inner">
          <a class="brand" href="/">
            <span class="brand__name">Elite Sphere</span>
            <span class="brand__tag">Premium Clothing Store</span>
          </a>

          <nav class="nav-links">
            <a class="nav-link ${activePage === "home" ? "is-active" : ""}" href="/">Home</a>
            <a class="nav-link ${activePage === "cart" ? "is-active" : ""}" href="/cart.html">Cart</a>
            <a class="nav-link ${activePage === "orders" ? "is-active" : ""}" href="/orders.html">Orders</a>
          </nav>

          <div class="nav-actions">
            <a class="cart-pill" href="/cart.html">Cart <strong>${cartCount}</strong></a>
            ${session
        ? `
                  <span class="account-pill">Hi, ${name}</span>
                  <button id="logoutButton" class="btn btn--secondary" type="button">Logout</button>
                `
        : `<a class="btn btn--secondary" href="/auth.html">Sign In</a>`
      }
          </div>
        </div>
      </header>
    `;

    const logoutButton = document.getElementById("logoutButton");
    if (logoutButton) {
      logoutButton.addEventListener("click", () => {
        clearSession();
        window.location.href = "/";
      });
    }
  }

  if (footer) {
    footer.innerHTML = `
      <footer class="site-footer">
  <div class="site-footer__inner">

    <!-- BRAND -->
    <div class="footer-brand">
      <span class="footer-kicker">Elite Sphere House</span>
      <strong>Elite Sphere</strong>
      <p>
        Premium fashion label focused on tailored essentials, elevated streetwear,
        occasion dressing, and a polished modern shopping experience.
      </p>

      <div class="footer-badges">
        <span>Premium Apparel</span>
        <span>Online Brand Store</span>
        <span>Trusted Quality</span>
      </div>
    </div>

    <!-- QUICK LINKS -->
    <div class="footer-column">
      <h3>Explore</h3>
      <a href="/">Home</a>
      <a href="/products.html">Shop All</a>
      <a href="/orders.html">Orders</a>
      <a href="/cart.html">Cart</a>
    </div>

    <!-- SUPPORT -->
    <div class="footer-column">
      <h3>Support</h3>
      <a href="/auth.html">My Account</a>
      <a href="/cart.html">Checkout</a>
      <a href="/orders.html">Track Orders</a>
      <a href="#">Help Center</a>
    </div>

    <!-- CONTACT -->
    <div class="footer-column footer-column--contact">
      <h3>Contact</h3>
      <p><strong>Email:</strong> elitesphere@gmail.com</p>
      <p><strong>Phone:</strong> +91 98765 43210</p>
      <p><strong>Studio:</strong> New Delhi, India</p>
      <p><strong>Hours:</strong> Mon–Sat, 10:00 AM – 7:00 PM</p>
    </div>

  </div>

  <!-- BOTTOM BAR -->
  <div class="site-footer__bottom">
    <div class="site-footer__bottom-inner">
      <span>© 2026 Elite Sphere. All rights reserved.</span>
      <span>Privacy Policy</span>
      <span>Terms & Conditions</span>
    </div>
  </div>
</footer>
    `;
  }
}

export function showToast(message, type = "info") {
  const host = document.getElementById("toastHost");
  if (!host) {
    return;
  }

  const toast = document.createElement("div");
  toast.className = `toast toast--${type}`;
  toast.textContent = message;
  host.appendChild(toast);

  window.setTimeout(() => {
    toast.remove();
  }, 3200);
}

export function requireSessionMessage(container, title, body) {
  container.classList.remove("empty-state--hidden");
  container.innerHTML = `
    <h2>${title}</h2>
    <p>${body}</p>
    <a class="btn btn--primary" href="/auth.html">Go To Sign In</a>
  `;
}
