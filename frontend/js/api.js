const API_BASE = "/api";
const STORAGE_KEYS = {
  session: "eliteSphereSession",
  token: "eliteSphereToken",
  user: "eliteSphereUser",
  cart: "eliteSphereCart"
};

function safeRead(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeWrite(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Ignore browser storage failures and keep the app usable in-memory.
  }
}

function safeRemove(key) {
  try {
    localStorage.removeItem(key);
  } catch {
    // Ignore browser storage failures.
  }
}

export async function apiRequest(path, options = {}) {
  const session = getSession();
  const headers = {
    ...(options.body ? { "Content-Type": "application/json" } : {}),
    ...(session?.token ? { Authorization: `Bearer ${session.token}` } : {}),
    ...options.headers
  };

  const response = await fetch(`${API_BASE}${path}`, {
    method: options.method || "GET",
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined
  });

  const isJson = response.headers.get("content-type")?.includes("application/json");
  const payload = isJson ? await response.json() : null;

  if (response.status === 401 && session?.token && !path.startsWith("/auth/")) {
    clearSession();
  }

  if (!response.ok) {
    throw new Error(payload?.message || "Request failed.");
  }

  return payload;
}

export function getSession() {
  try {
    const raw = safeRead(STORAGE_KEYS.session);
    return raw ? JSON.parse(raw) : null;
  } catch {
    clearSession();
    return null;
  }
}

export function setSession(session) {
  safeWrite(STORAGE_KEYS.session, JSON.stringify(session));
  safeWrite(STORAGE_KEYS.token, session?.token || "");
  safeWrite(STORAGE_KEYS.user, JSON.stringify(session?.user || null));
}

export function clearSession() {
  safeRemove(STORAGE_KEYS.session);
  safeRemove(STORAGE_KEYS.token);
  safeRemove(STORAGE_KEYS.user);
  safeRemove(STORAGE_KEYS.cart);
}

export function getCartSnapshot() {
  try {
    const raw = safeRead(STORAGE_KEYS.cart);
    return raw ? JSON.parse(raw) : null;
  } catch {
    safeRemove(STORAGE_KEYS.cart);
    return null;
  }
}

export function setCartSnapshot(cart) {
  safeWrite(STORAGE_KEYS.cart, JSON.stringify(cart || { items: [], subtotal: 0, count: 0 }));
}

export function clearCartSnapshot() {
  safeRemove(STORAGE_KEYS.cart);
}
