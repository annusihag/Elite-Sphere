import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import {
  addCartItem,
  createOrderFromCart,
  createUser,
  getCartByUser,
  getProductById,
  getUserByEmail,
  getUserById,
  initializeDatabase,
  listCategories,
  listOrdersByUser,
  listProducts,
  removeCartItem,
  updateCartItem
} from "./store-db.js";

dotenv.config();
initializeDatabase();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const frontendPath = path.resolve(__dirname, "../../frontend");
const app = express();

const PORT = Number(process.env.PORT) || 4000;
const JWT_SECRET = process.env.JWT_SECRET || "elite-sphere-dev-secret";

app.use(express.json());
app.use(express.static(frontendPath));

function createToken(user) {
  return jwt.sign(
    {
      id: user.id,
      email: user.email,
      name: user.name
    },
    JWT_SECRET,
    { expiresIn: "7d" }
  );
}

function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : null;

  if (!token) {
    return res.status(401).json({ message: "Please sign in first." });
  }

  try {
    req.user = jwt.verify(token, JWT_SECRET);
    return next();
  } catch (error) {
    return res.status(401).json({ message: "Your session has expired. Please sign in again." });
  }
}

function sendError(res, error, status = 400) {
  return res.status(status).json({ message: error.message || "Something went wrong." });
}

app.get("/api/health", (req, res) => {
  res.json({ ok: true, message: "Elite Sphere API is running." });
});

app.get("/api/categories", (req, res) => {
  res.json({ categories: listCategories() });
});

app.get("/api/products", (req, res) => {
  const products = listProducts({
    search: req.query.search || "",
    category: req.query.category || "all",
    type: req.query.type || "all"
  });

  res.json({ products });
});

app.get("/api/products/:id", (req, res) => {
  const product = getProductById(req.params.id);

  if (!product) {
    return res.status(404).json({ message: "Product not found." });
  }

  return res.json({ product });
});

app.post("/api/auth/register", async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "Name, email, and password are required." });
  }

  if (String(password).length < 6) {
    return res.status(400).json({ message: "Password must be at least 6 characters long." });
  }

  if (getUserByEmail(email)) {
    return res.status(409).json({ message: "An account with this email already exists." });
  }

  try {
    const passwordHash = await bcrypt.hash(password, 10);
    const user = createUser({ name, email, passwordHash });
    const token = createToken(user);
    return res.status(201).json({ user, token });
  } catch (error) {
    return sendError(res, error, 500);
  }
});

app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required." });
  }

  const user = getUserByEmail(email);

  if (!user) {
    return res.status(401).json({ message: "Invalid email or password." });
  }

  const passwordMatches = await bcrypt.compare(password, user.passwordHash);

  if (!passwordMatches) {
    return res.status(401).json({ message: "Invalid email or password." });
  }

  const safeUser = getUserById(user.id);
  const token = createToken(safeUser);
  return res.json({ user: safeUser, token });
});

app.get("/api/profile", requireAuth, (req, res) => {
  return res.json({ user: getUserById(req.user.id) });
});

app.get("/api/cart", requireAuth, (req, res) => {
  return res.json(getCartByUser(req.user.id));
});

app.post("/api/cart/items", requireAuth, (req, res) => {
  const { productId, quantity, size, color } = req.body;

  if (!productId) {
    return res.status(400).json({ message: "Product is required." });
  }

  try {
    const cart = addCartItem(req.user.id, { productId, quantity, size, color });
    return res.status(201).json(cart);
  } catch (error) {
    return sendError(res, error, 400);
  }
});

app.patch("/api/cart/items/:id", requireAuth, (req, res) => {
  try {
    const cart = updateCartItem(req.user.id, req.params.id, req.body.quantity);
    return res.json(cart);
  } catch (error) {
    return sendError(res, error, 400);
  }
});

app.delete("/api/cart/items/:id", requireAuth, (req, res) => {
  try {
    const cart = removeCartItem(req.user.id, req.params.id);
    return res.json(cart);
  } catch (error) {
    return sendError(res, error, 400);
  }
});

app.get("/api/orders", requireAuth, (req, res) => {
  return res.json({ orders: listOrdersByUser(req.user.id) });
});

app.post("/api/orders", requireAuth, (req, res) => {
  const {
    shippingName,
    shippingEmail,
    shippingPhone,
    shippingAddress,
    paymentMethod
  } = req.body;

  if (!shippingName || !shippingEmail || !shippingPhone || !shippingAddress || !paymentMethod) {
    return res.status(400).json({ message: "Please complete all checkout details." });
  }

  try {
    const order = createOrderFromCart(req.user.id, {
      shippingName,
      shippingEmail,
      shippingPhone,
      shippingAddress,
      paymentMethod
    });

    return res.status(201).json({ order });
  } catch (error) {
    return sendError(res, error, 400);
  }
});

app.get("*", (req, res) => {
  if (req.path.startsWith("/api")) {
    return res.status(404).json({ message: "API route not found." });
  }

  return res.sendFile(path.join(frontendPath, "index.html"));
});

app.listen(PORT, () => {
  console.log(`Elite Sphere server running on http://localhost:${PORT}`);
});
