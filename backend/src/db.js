import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { DatabaseSync } from "node:sqlite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDirectory = path.resolve(__dirname, "../data");

fs.mkdirSync(dataDirectory, { recursive: true });

const db = new DatabaseSync(path.join(dataDirectory, "elite-sphere.db"));
db.exec("PRAGMA foreign_keys = ON;");

const categories = [
  { name: "Outerwear", slug: "outerwear" },
  { name: "Essentials", slug: "essentials" },
  { name: "Womenswear", slug: "womenswear" },
  { name: "Streetwear", slug: "streetwear" }
];

const products = [
  {
    name: "Noir Tailored Blazer",
    slug: "noir-tailored-blazer",
    categorySlug: "outerwear",
    description: "A sharp structured blazer crafted for elevated day-to-night styling.",
    price: 4899,
    comparePrice: 5699,
    stock: 14,
    featured: 1,
    imageUrl: "https://images.unsplash.com/photo-1594938328870-9623159c8c99?auto=format&fit=crop&w=900&q=80",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Charcoal"]
  },
  {
    name: "Sandstone Utility Jacket",
    slug: "sandstone-utility-jacket",
    categorySlug: "outerwear",
    description: "Lightweight layering piece with clean lines, utility pockets, and a soft premium finish.",
    price: 3799,
    comparePrice: 4299,
    stock: 20,
    featured: 1,
    imageUrl: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80",
    sizes: ["M", "L", "XL"],
    colors: ["Sand", "Olive"]
  },
  {
    name: "Studio Knit Tee",
    slug: "studio-knit-tee",
    categorySlug: "essentials",
    description: "A heavyweight premium cotton tee designed for daily wear with a luxury silhouette.",
    price: 1499,
    comparePrice: 1899,
    stock: 36,
    featured: 0,
    imageUrl: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=900&q=80",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Ivory", "Mocha", "Black"]
  },
  {
    name: "Contour Satin Dress",
    slug: "contour-satin-dress",
    categorySlug: "womenswear",
    description: "Minimal satin dress with a graceful drape and a polished evening-ready finish.",
    price: 3299,
    comparePrice: 3899,
    stock: 11,
    featured: 1,
    imageUrl: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80",
    sizes: ["XS", "S", "M", "L"],
    colors: ["Ruby", "Pearl"]
  },
  {
    name: "Vista Wide-Leg Trousers",
    slug: "vista-wide-leg-trousers",
    categorySlug: "womenswear",
    description: "Tailored wide-leg trousers with effortless flow and a crisp, flattering rise.",
    price: 2599,
    comparePrice: 2999,
    stock: 16,
    featured: 0,
    imageUrl: "https://images.unsplash.com/photo-1506629905607-5546f74f0d65?auto=format&fit=crop&w=900&q=80",
    sizes: ["S", "M", "L"],
    colors: ["Stone", "Ink"]
  },
  {
    name: "Apex Cargo Set",
    slug: "apex-cargo-set",
    categorySlug: "streetwear",
    description: "Relaxed-fit streetwear set with oversized detailing and all-day comfort.",
    price: 4199,
    comparePrice: 4899,
    stock: 18,
    featured: 1,
    imageUrl: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80",
    sizes: ["M", "L", "XL"],
    colors: ["Taupe", "Graphite"]
  },
  {
    name: "Monarch Denim Overshirt",
    slug: "monarch-denim-overshirt",
    categorySlug: "streetwear",
    description: "Washed denim overshirt made for layered looks and a confident casual profile.",
    price: 2899,
    comparePrice: 3399,
    stock: 22,
    featured: 0,
    imageUrl: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Midnight Blue"]
  },
  {
    name: "Luna Ribbed Co-ord",
    slug: "luna-ribbed-coord",
    categorySlug: "essentials",
    description: "Soft ribbed lounge co-ord that feels refined enough for both home and city wear.",
    price: 2799,
    comparePrice: 3299,
    stock: 19,
    featured: 0,
    imageUrl: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80",
    sizes: ["S", "M", "L"],
    colors: ["Clay", "Cream"]
  }
];

function normalizeProduct(row) {
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    description: row.description,
    price: Number(row.price),
    comparePrice: Number(row.compare_price),
    stock: row.stock,
    featured: Boolean(row.featured),
    imageUrl: row.image_url,
    categoryId: row.category_id,
    categoryName: row.category_name,
    categorySlug: row.category_slug,
    sizes: JSON.parse(row.sizes || "[]"),
    colors: JSON.parse(row.colors || "[]")
  };
}

export function initializeDatabase() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      slug TEXT NOT NULL UNIQUE
    );

    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      description TEXT NOT NULL,
      category_id INTEGER NOT NULL,
      price REAL NOT NULL,
      compare_price REAL NOT NULL,
      stock INTEGER NOT NULL DEFAULT 0,
      featured INTEGER NOT NULL DEFAULT 0,
      image_url TEXT NOT NULL,
      sizes TEXT NOT NULL,
      colors TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (category_id) REFERENCES categories (id)
    );

    CREATE TABLE IF NOT EXISTS cart_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      product_id INTEGER NOT NULL,
      quantity INTEGER NOT NULL DEFAULT 1,
      size TEXT NOT NULL,
      color TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      UNIQUE (user_id, product_id, size, color),
      FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
      FOREIGN KEY (product_id) REFERENCES products (id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      total_amount REAL NOT NULL,
      status TEXT NOT NULL DEFAULT 'Placed',
      shipping_name TEXT NOT NULL,
      shipping_email TEXT NOT NULL,
      shipping_phone TEXT NOT NULL,
      shipping_address TEXT NOT NULL,
      payment_method TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS order_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_id INTEGER NOT NULL,
      product_id INTEGER NOT NULL,
      product_name TEXT NOT NULL,
      unit_price REAL NOT NULL,
      quantity INTEGER NOT NULL,
      size TEXT NOT NULL,
      color TEXT NOT NULL,
      FOREIGN KEY (order_id) REFERENCES orders (id) ON DELETE CASCADE,
      FOREIGN KEY (product_id) REFERENCES products (id)
    );
  `);

  const categoryCount = db.prepare("SELECT COUNT(*) AS count FROM categories").get().count;
  if (!categoryCount) {
    const insertCategory = db.prepare("INSERT INTO categories (name, slug) VALUES (?, ?)");
    categories.forEach((category) => insertCategory.run(category.name, category.slug));
  }

  const productCount = db.prepare("SELECT COUNT(*) AS count FROM products").get().count;
  if (!productCount) {
    const categoryRows = db.prepare("SELECT id, slug FROM categories").all();
    const categoryMap = new Map(categoryRows.map((row) => [row.slug, row.id]));
    const insertProduct = db.prepare(`
      INSERT INTO products (
        name, slug, description, category_id, price, compare_price,
        stock, featured, image_url, sizes, colors
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    products.forEach((product) => {
      insertProduct.run(
        product.name,
        product.slug,
        product.description,
        categoryMap.get(product.categorySlug),
        product.price,
        product.comparePrice,
        product.stock,
        product.featured,
        product.imageUrl,
        JSON.stringify(product.sizes),
        JSON.stringify(product.colors)
      );
    });
  }
}

export function createUser({ name, email, passwordHash }) {
  const result = db
    .prepare("INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)")
    .run(name, email.toLowerCase(), passwordHash);

  return getUserById(result.lastInsertRowid);
}

export function getUserByEmail(email) {
  return db.prepare("SELECT * FROM users WHERE email = ?").get(email.toLowerCase());
}

export function getUserById(id) {
  return db.prepare("SELECT id, name, email, created_at FROM users WHERE id = ?").get(id);
}

export function listCategories() {
  return db.prepare("SELECT id, name, slug FROM categories ORDER BY name ASC").all();
}

export function listProducts({ search = "", category = "all" } = {}) {
  const clauses = [];
  const params = {};

  if (search.trim()) {
    clauses.push("(p.name LIKE @search OR p.description LIKE @search)");
    params.search = `%${search.trim()}%`;
  }

  if (category && category !== "all") {
    clauses.push("c.slug = @category");
    params.category = category;
  }

  const whereClause = clauses.length ? `WHERE ${clauses.join(" AND ")}` : "";
  const rows = db
    .prepare(`
      SELECT
        p.*,
        c.name AS category_name,
        c.slug AS category_slug
      FROM products p
      JOIN categories c ON c.id = p.category_id
      ${whereClause}
      ORDER BY p.featured DESC, p.id DESC
    `)
    .all(params);

  return rows.map(normalizeProduct);
}

export function getProductById(id) {
  const row = db
    .prepare(`
      SELECT
        p.*,
        c.name AS category_name,
        c.slug AS category_slug
      FROM products p
      JOIN categories c ON c.id = p.category_id
      WHERE p.id = ?
    `)
    .get(id);

  return row ? normalizeProduct(row) : null;
}

export function getCartByUser(userId) {
  const items = db
    .prepare(`
      SELECT
        ci.id,
        ci.quantity,
        ci.size,
        ci.color,
        p.id AS product_id,
        p.name,
        p.price,
        p.compare_price,
        p.image_url
      FROM cart_items ci
      JOIN products p ON p.id = ci.product_id
      WHERE ci.user_id = ?
      ORDER BY ci.created_at DESC
    `)
    .all(userId)
    .map((item) => ({
      id: item.id,
      productId: item.product_id,
      name: item.name,
      price: Number(item.price),
      comparePrice: Number(item.compare_price),
      imageUrl: item.image_url,
      quantity: item.quantity,
      size: item.size,
      color: item.color,
      lineTotal: Number(item.price) * item.quantity
    }));

  const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);

  return { items, subtotal, count };
}

export function addCartItem(userId, { productId, quantity, size, color }) {
  const product = getProductById(productId);

  if (!product) {
    throw new Error("Product not found.");
  }

  const selectedSize = size || product.sizes[0];
  const selectedColor = color || product.colors[0];
  const selectedQuantity = Math.max(1, Number(quantity) || 1);

  const existing = db
    .prepare(`
      SELECT id, quantity
      FROM cart_items
      WHERE user_id = ? AND product_id = ? AND size = ? AND color = ?
    `)
    .get(userId, productId, selectedSize, selectedColor);

  if (existing) {
    db.prepare("UPDATE cart_items SET quantity = ? WHERE id = ?").run(existing.quantity + selectedQuantity, existing.id);
  } else {
    db.prepare(`
      INSERT INTO cart_items (user_id, product_id, quantity, size, color)
      VALUES (?, ?, ?, ?, ?)
    `).run(userId, productId, selectedQuantity, selectedSize, selectedColor);
  }

  return getCartByUser(userId);
}

export function updateCartItem(userId, cartItemId, quantity) {
  const selectedQuantity = Number(quantity);

  if (!selectedQuantity || selectedQuantity < 1) {
    db.prepare("DELETE FROM cart_items WHERE id = ? AND user_id = ?").run(cartItemId, userId);
    return getCartByUser(userId);
  }

  db.prepare("UPDATE cart_items SET quantity = ? WHERE id = ? AND user_id = ?").run(selectedQuantity, cartItemId, userId);
  return getCartByUser(userId);
}

export function removeCartItem(userId, cartItemId) {
  db.prepare("DELETE FROM cart_items WHERE id = ? AND user_id = ?").run(cartItemId, userId);
  return getCartByUser(userId);
}

export function createOrderFromCart(userId, payload) {
  const cart = getCartByUser(userId);

  if (!cart.items.length) {
    throw new Error("Your cart is empty.");
  }

  try {
    db.exec("BEGIN TRANSACTION;");

    const orderResult = db.prepare(`
      INSERT INTO orders (
        user_id, total_amount, shipping_name, shipping_email,
        shipping_phone, shipping_address, payment_method
      ) VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(
      userId,
      cart.subtotal,
      payload.shippingName,
      payload.shippingEmail,
      payload.shippingPhone,
      payload.shippingAddress,
      payload.paymentMethod
    );

    const orderId = orderResult.lastInsertRowid;
    const insertOrderItem = db.prepare(`
      INSERT INTO order_items (
        order_id, product_id, product_name, unit_price, quantity, size, color
      ) VALUES (?, ?, ?, ?, ?, ?, ?)
    `);

    cart.items.forEach((item) => {
      insertOrderItem.run(
        orderId,
        item.productId,
        item.name,
        item.price,
        item.quantity,
        item.size,
        item.color
      );
    });

    db.prepare("DELETE FROM cart_items WHERE user_id = ?").run(userId);
    db.exec("COMMIT;");
    return getOrderById(orderId, userId);
  } catch (error) {
    db.exec("ROLLBACK;");
    throw error;
  }
}

export function getOrderById(orderId, userId) {
  const order = db.prepare(`
    SELECT
      id,
      total_amount,
      status,
      shipping_name,
      shipping_email,
      shipping_phone,
      shipping_address,
      payment_method,
      created_at
    FROM orders
    WHERE id = ? AND user_id = ?
  `).get(orderId, userId);

  if (!order) {
    return null;
  }

  const items = db.prepare(`
    SELECT product_name, unit_price, quantity, size, color
    FROM order_items
    WHERE order_id = ?
  `).all(orderId);

  return {
    id: order.id,
    totalAmount: Number(order.total_amount),
    status: order.status,
    shippingName: order.shipping_name,
    shippingEmail: order.shipping_email,
    shippingPhone: order.shipping_phone,
    shippingAddress: order.shipping_address,
    paymentMethod: order.payment_method,
    createdAt: order.created_at,
    items: items.map((item) => ({
      productName: item.product_name,
      unitPrice: Number(item.unit_price),
      quantity: item.quantity,
      size: item.size,
      color: item.color
    }))
  };
}

export function listOrdersByUser(userId) {
  const orders = db
    .prepare(`
      SELECT id
      FROM orders
      WHERE user_id = ?
      ORDER BY created_at DESC
    `)
    .all(userId);

  return orders.map((row) => getOrderById(row.id, userId));
}
