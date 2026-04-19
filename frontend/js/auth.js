import { apiRequest, getSession, setCartSnapshot, setSession } from "./api.js";
import { renderShell, showToast } from "./common.js";

const authForm = document.getElementById("authForm");
const loginTab = document.getElementById("loginTab");
const registerTab = document.getElementById("registerTab");
const nameField = document.getElementById("nameField");
const nameInput = document.getElementById("nameInput");
const emailInput = document.getElementById("emailInput");
const passwordInput = document.getElementById("passwordInput");
const authSubmit = document.getElementById("authSubmit");

let mode = "login";

function syncTabs() {
  const isRegister = mode === "register";
  nameField.classList.toggle("hidden", !isRegister);
  nameInput.required = isRegister;
  loginTab.classList.toggle("auth-switch__btn--active", !isRegister);
  registerTab.classList.toggle("auth-switch__btn--active", isRegister);
  authSubmit.textContent = isRegister ? "Create Account" : "Sign In";

  if (!isRegister) {
    nameInput.value = "";
  }
}

function validateForm() {
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();

  if (mode === "register" && !nameInput.value.trim()) {
    throw new Error("Please enter your full name.");
  }

  if (!email) {
    throw new Error("Please enter your email address.");
  }

  if (!password) {
    throw new Error("Please enter your password.");
  }

  if (password.length < 6) {
    throw new Error("Password must be at least 6 characters long.");
  }
}

loginTab.addEventListener("click", () => {
  mode = "login";
  syncTabs();
});

registerTab.addEventListener("click", () => {
  mode = "register";
  syncTabs();
});

authForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  try {
    validateForm();
  } catch (error) {
    showToast(error.message, "error");
    return;
  }

  const payload = {
    email: emailInput.value.trim(),
    password: passwordInput.value.trim()
  };

  if (mode === "register") {
    payload.name = nameInput.value.trim();
  }

  try {
    authSubmit.disabled = true;
    authSubmit.textContent = mode === "register" ? "Creating..." : "Signing in...";
    const response = await apiRequest(mode === "register" ? "/auth/register" : "/auth/login", {
      method: "POST",
      body: payload
    });

    setSession(response);
    setCartSnapshot({ items: [], subtotal: 0, count: 0 });
    showToast(mode === "register" ? "Account created successfully." : "Welcome back.", "success");

    window.setTimeout(() => {
      window.location.href = "/";
    }, 800);
  } catch (error) {
    showToast(error.message, "error");
  } finally {
    authSubmit.disabled = false;
    syncTabs();
  }
});

async function init() {
  await renderShell("auth");
  syncTabs();

  if (getSession()?.token) {
    showToast("You are already signed in.", "info");
  }
}

init().catch((error) => showToast(error.message, "error"));
