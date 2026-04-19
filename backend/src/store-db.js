import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDirectory = path.resolve(__dirname, "../data");
const storePath = path.join(dataDirectory, "store.json");

fs.mkdirSync(dataDirectory, { recursive: true });

const categorySeeds = [
  { name: "Outerwear", slug: "outerwear" },
  { name: "Essentials", slug: "essentials" },
  { name: "Womenswear", slug: "womenswear" },
  { name: "Streetwear", slug: "streetwear" }
];

const productSeeds = [
  {
    name: "Noir Tailored Blazer",
    slug: "noir-tailored-blazer",
    categorySlug: "outerwear",
    productType: "Blazer",
    description: "A sharp structured blazer crafted for elevated day-to-night styling.",
    price: 4899,
    comparePrice: 5699,
    stock: 14,
    featured: true,
    imageUrl: "https://images.unsplash.com/photo-1594938328870-9623159c8c99?auto=format&fit=crop&w=900&q=80",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Charcoal"]
  },
  {
    name: "Sandstone Utility Jacket",
    slug: "sandstone-utility-jacket",
    categorySlug: "outerwear",
    productType: "Jacket",
    description: "Lightweight layering piece with clean lines, utility pockets, and a soft premium finish.",
    price: 3799,
    comparePrice: 4299,
    stock: 20,
    featured: true,
    imageUrl: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80",
    sizes: ["M", "L", "XL"],
    colors: ["Sand", "Olive"]
  },
  {
    name: "Studio Knit Tee",
    slug: "studio-knit-tee",
    categorySlug: "essentials",
    productType: "T-Shirt",
    description: "A heavyweight premium cotton tee designed for daily wear with a luxury silhouette.",
    price: 1499,
    comparePrice: 1899,
    stock: 36,
    featured: false,
    imageUrl: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=900&q=80",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Ivory", "Mocha", "Black"]
  },
  {
    name: "Contour Satin Dress",
    slug: "contour-satin-dress",
    categorySlug: "womenswear",
    productType: "Dress",
    description: "Minimal satin dress with a graceful drape and a polished evening-ready finish.",
    price: 3299,
    comparePrice: 3899,
    stock: 11,
    featured: true,
    imageUrl: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80",
    sizes: ["XS", "S", "M", "L"],
    colors: ["Ruby", "Pearl"]
  },
  {
    name: "Vista Wide-Leg Trousers",
    slug: "vista-wide-leg-trousers",
    categorySlug: "womenswear",
    productType: "Trousers",
    description: "Tailored wide-leg trousers with effortless flow and a crisp, flattering rise.",
    price: 2599,
    comparePrice: 2999,
    stock: 16,
    featured: false,
    imageUrl: "https://images.unsplash.com/photo-1506629905607-5546f74f0d65?auto=format&fit=crop&w=900&q=80",
    sizes: ["S", "M", "L"],
    colors: ["Stone", "Ink"]
  },
  {
    name: "Apex Cargo Set",
    slug: "apex-cargo-set",
    categorySlug: "streetwear",
    productType: "Co-ord Set",
    description: "Relaxed-fit streetwear set with oversized detailing and all-day comfort.",
    price: 4199,
    comparePrice: 4899,
    stock: 18,
    featured: true,
    imageUrl: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80",
    sizes: ["M", "L", "XL"],
    colors: ["Taupe", "Graphite"]
  },
  {
    name: "Monarch Denim Overshirt",
    slug: "monarch-denim-overshirt",
    categorySlug: "streetwear",
    productType: "Overshirt",
    description: "Washed denim overshirt made for layered looks and a confident casual profile.",
    price: 2899,
    comparePrice: 3399,
    stock: 22,
    featured: false,
    imageUrl: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Midnight Blue"]
  },
  {
    name: "Luna Ribbed Co-ord",
    slug: "luna-ribbed-coord",
    categorySlug: "essentials",
    productType: "Lounge Set",
    description: "Soft ribbed lounge co-ord that feels refined enough for both home and city wear.",
    price: 2799,
    comparePrice: 3299,
    stock: 19,
    featured: false,
    imageUrl: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80",
    sizes: ["S", "M", "L"],
    colors: ["Clay", "Cream"]
  },
  {
    name: "Harbor Belted Trench",
    slug: "harbor-belted-trench",
    categorySlug: "outerwear",
    productType: "Trench Coat",
    description: "Classic belted trench with a fluid drape and polished city-ready structure.",
    price: 5399,
    comparePrice: 6199,
    stock: 12,
    featured: true,
    imageUrl: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80",
    sizes: ["S", "M", "L"],
    colors: ["Camel", "Slate"]
  },
  {
    name: "Eclipse Puffer Vest",
    slug: "eclipse-puffer-vest",
    categorySlug: "outerwear",
    productType: "Vest",
    description: "A cropped puffer vest built for transitional weather and clean layered fits.",
    price: 3199,
    comparePrice: 3799,
    stock: 24,
    featured: false,
    imageUrl: "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=900&q=80",
    sizes: ["M", "L", "XL"],
    colors: ["Onyx", "Sand"]
  },
  {
    name: "Meridian Wool Coat",
    slug: "meridian-wool-coat",
    categorySlug: "outerwear",
    productType: "Coat",
    description: "Longline wool coat tailored for statement layering with a refined minimalist finish.",
    price: 6499,
    comparePrice: 7299,
    stock: 9,
    featured: true,
    imageUrl: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=900&q=80",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Espresso", "Ash"]
  },
  {
    name: "Drift Linen Shirt",
    slug: "drift-linen-shirt",
    categorySlug: "essentials",
    productType: "Shirt",
    description: "Breathable linen shirt with a relaxed silhouette for easy premium daily styling.",
    price: 1899,
    comparePrice: 2299,
    stock: 28,
    featured: false,
    imageUrl: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=80",
    sizes: ["S", "M", "L", "XL"],
    colors: ["White", "Sky Blue"]
  },
  {
    name: "Form Crew Sweatshirt",
    slug: "form-crew-sweatshirt",
    categorySlug: "essentials",
    productType: "Sweatshirt",
    description: "Soft structured sweatshirt with a premium hand-feel and a sharp everyday shape.",
    price: 2199,
    comparePrice: 2699,
    stock: 31,
    featured: false,
    imageUrl: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=900&q=80",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Stone", "Forest"]
  },
  {
    name: "Echo Pleated Shirt",
    slug: "echo-pleated-shirt",
    categorySlug: "essentials",
    productType: "Shirt",
    description: "Modern pleated shirt designed to bring texture and movement into smart-casual looks.",
    price: 2499,
    comparePrice: 2999,
    stock: 17,
    featured: true,
    imageUrl: "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=900&q=80",
    sizes: ["M", "L", "XL"],
    colors: ["Cream", "Black"]
  },
  {
    name: "Solstice Wrap Dress",
    slug: "solstice-wrap-dress",
    categorySlug: "womenswear",
    productType: "Wrap Dress",
    description: "Elegant wrap dress with a flattering waistline and a fluid event-ready silhouette.",
    price: 3599,
    comparePrice: 4199,
    stock: 13,
    featured: true,
    imageUrl: "https://images.unsplash.com/photo-1495385794356-15371f348c31?auto=format&fit=crop&w=900&q=80",
    sizes: ["XS", "S", "M", "L"],
    colors: ["Wine", "Ink"]
  },
  {
    name: "Atelier Pleated Skirt",
    slug: "atelier-pleated-skirt",
    categorySlug: "womenswear",
    productType: "Skirt",
    description: "Knife-pleated midi skirt crafted for effortless day-to-evening styling.",
    price: 2399,
    comparePrice: 2899,
    stock: 20,
    featured: false,
    imageUrl: "https://images.unsplash.com/photo-1571513722275-4b41940f54b8?auto=format&fit=crop&w=900&q=80",
    sizes: ["S", "M", "L"],
    colors: ["Taupe", "Midnight"]
  },
  {
    name: "Nova Corset Top",
    slug: "nova-corset-top",
    categorySlug: "womenswear",
    productType: "Top",
    description: "A sculpted corset-inspired top designed for high-impact evening styling.",
    price: 2299,
    comparePrice: 2799,
    stock: 15,
    featured: false,
    imageUrl: "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=900&q=80",
    sizes: ["XS", "S", "M"],
    colors: ["Black", "Rose"]
  },
  {
    name: "Metro Relaxed Hoodie",
    slug: "metro-relaxed-hoodie",
    categorySlug: "streetwear",
    productType: "Hoodie",
    description: "Oversized hoodie with a dense brushed finish and a bold off-duty attitude.",
    price: 2599,
    comparePrice: 3099,
    stock: 27,
    featured: false,
    imageUrl: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80",
    sizes: ["M", "L", "XL"],
    colors: ["Charcoal", "Moss"]
  },
  {
    name: "Signal Parachute Pants",
    slug: "signal-parachute-pants",
    categorySlug: "streetwear",
    productType: "Pants",
    description: "Utility-inspired parachute pants with volume, movement, and statement pockets.",
    price: 2999,
    comparePrice: 3499,
    stock: 18,
    featured: true,
    imageUrl: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=900&q=80",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Olive", "Graphite"]
  },
  {
    name: "District Graphic Tee",
    slug: "district-graphic-tee",
    categorySlug: "streetwear",
    productType: "Graphic Tee",
    description: "Graphic street tee with a relaxed drop-shoulder fit and heavyweight fabric feel.",
    price: 1699,
    comparePrice: 2099,
    stock: 33,
    featured: false,
    imageUrl: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80",
    sizes: ["S", "M", "L", "XL"],
    colors: ["White", "Black"]
  }
];

function seedStore() {
  const categories = categorySeeds.map((category, index) => ({
    id: index + 1,
    ...category
  }));

  const categoryMap = new Map(categories.map((category) => [category.slug, category]));
  const products = productSeeds.map((product, index) => {
    const category = categoryMap.get(product.categorySlug);

    return {
      id: index + 1,
      name: product.name,
      slug: product.slug,
      description: product.description,
      productType: product.productType,
      price: product.price,
      comparePrice: product.comparePrice,
      stock: product.stock,
      featured: product.featured,
      imageUrl: product.imageUrl,
      sizes: product.sizes,
      colors: product.colors,
      categoryId: category.id,
      categoryName: category.name,
      categorySlug: category.slug
    };
  });

  return {
    users: [],
    categories,
    products,
    cartItems: [],
    orders: []
  };
}

function ensureStore() {
  if (!fs.existsSync(storePath)) {
    fs.writeFileSync(storePath, JSON.stringify(seedStore(), null, 2));
  }
}

function readStore() {
  ensureStore();
  return JSON.parse(fs.readFileSync(storePath, "utf8"));
}

function writeStore(store) {
  fs.writeFileSync(storePath, JSON.stringify(store, null, 2));
}

function nextId(collection) {
  return collection.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0) + 1;
}

function sanitizeUser(user) {
  if (!user) {
    return null;
  }

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    createdAt: user.createdAt
  };
}

function buildCart(store, userId) {
  const items = store.cartItems
    .filter((item) => item.userId === Number(userId))
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .map((item) => {
      const product = store.products.find((entry) => entry.id === item.productId);

      return {
        id: item.id,
        productId: item.productId,
        name: product.name,
        price: product.price,
        comparePrice: product.comparePrice,
        imageUrl: product.imageUrl,
        quantity: item.quantity,
        size: item.size,
        color: item.color,
        lineTotal: product.price * item.quantity
      };
    });

  return {
    items,
    subtotal: items.reduce((sum, item) => sum + item.lineTotal, 0),
    count: items.reduce((sum, item) => sum + item.quantity, 0)
  };
}

function serializeOrder(order) {
  return {
    id: order.id,
    totalAmount: order.totalAmount,
    status: order.status,
    shippingName: order.shippingName,
    shippingEmail: order.shippingEmail,
    shippingPhone: order.shippingPhone,
    shippingAddress: order.shippingAddress,
    paymentMethod: order.paymentMethod,
    createdAt: order.createdAt,
    items: order.items
  };
}

export function initializeDatabase() {
  ensureStore();

  const store = readStore();
  let hasChanges = false;

  categorySeeds.forEach((category) => {
    const exists = store.categories.some((item) => item.slug === category.slug);

    if (!exists) {
      store.categories.push({
        id: nextId(store.categories),
        ...category
      });
      hasChanges = true;
    }
  });

  const categoryMap = new Map(store.categories.map((category) => [category.slug, category]));

  productSeeds.forEach((product) => {
    const existingIndex = store.products.findIndex((item) => item.slug === product.slug);
    const category = categoryMap.get(product.categorySlug);
      const normalizedProduct = {
        name: product.name,
        slug: product.slug,
        description: product.description,
        productType: product.productType,
        price: product.price,
        comparePrice: product.comparePrice,
      stock: product.stock,
      featured: product.featured,
      imageUrl: product.imageUrl,
      sizes: product.sizes,
      colors: product.colors,
      categoryId: category.id,
      categoryName: category.name,
      categorySlug: category.slug
    };

    if (existingIndex === -1) {
      store.products.push({
        id: nextId(store.products),
        ...normalizedProduct
      });
      hasChanges = true;
      return;
    }

    const existingProduct = store.products[existingIndex];
    const mergedProduct = {
      ...existingProduct,
      ...normalizedProduct
    };

    if (JSON.stringify(existingProduct) !== JSON.stringify(mergedProduct)) {
      store.products[existingIndex] = mergedProduct;
      hasChanges = true;
    }
  });

  if (hasChanges) {
    writeStore(store);
  }
}

export function createUser({ name, email, passwordHash }) {
  const store = readStore();
  const user = {
    id: nextId(store.users),
    name,
    email: email.toLowerCase(),
    passwordHash,
    createdAt: new Date().toISOString()
  };

  store.users.push(user);
  writeStore(store);
  return sanitizeUser(user);
}

export function getUserByEmail(email) {
  const store = readStore();
  return store.users.find((user) => user.email === email.toLowerCase()) || null;
}

export function getUserById(id) {
  const store = readStore();
  return sanitizeUser(store.users.find((user) => user.id === Number(id)));
}

export function listCategories() {
  const store = readStore();
  return [...store.categories].sort((a, b) => a.name.localeCompare(b.name));
}

export function listProducts({ search = "", category = "all", type = "all" } = {}) {
  const store = readStore();
  const query = search.trim().toLowerCase();

  return [...store.products]
    .filter((product) => {
      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query);
      const matchesCategory = category === "all" || product.categorySlug === category;
      const matchesType = type === "all" || product.productType === type;
      return matchesSearch && matchesCategory && matchesType;
    })
    .sort((a, b) => Number(b.featured) - Number(a.featured) || b.id - a.id);
}

export function getProductById(id) {
  const store = readStore();
  return store.products.find((product) => product.id === Number(id)) || null;
}

export function getCartByUser(userId) {
  const store = readStore();
  return buildCart(store, userId);
}

export function addCartItem(userId, { productId, quantity, size, color }) {
  const store = readStore();
  const product = store.products.find((item) => item.id === Number(productId));

  if (!product) {
    throw new Error("Product not found.");
  }

  const selectedSize = size || product.sizes[0];
  const selectedColor = color || product.colors[0];
  const selectedQuantity = Math.max(1, Number(quantity) || 1);
  const existing = store.cartItems.find(
    (item) =>
      item.userId === Number(userId) &&
      item.productId === Number(productId) &&
      item.size === selectedSize &&
      item.color === selectedColor
  );

  if (existing) {
    existing.quantity += selectedQuantity;
  } else {
    store.cartItems.push({
      id: nextId(store.cartItems),
      userId: Number(userId),
      productId: Number(productId),
      quantity: selectedQuantity,
      size: selectedSize,
      color: selectedColor,
      createdAt: new Date().toISOString()
    });
  }

  writeStore(store);
  return buildCart(store, userId);
}

export function updateCartItem(userId, cartItemId, quantity) {
  const store = readStore();
  const item = store.cartItems.find(
    (entry) => entry.id === Number(cartItemId) && entry.userId === Number(userId)
  );

  if (!item) {
    return buildCart(store, userId);
  }

  const selectedQuantity = Number(quantity);

  if (!selectedQuantity || selectedQuantity < 1) {
    store.cartItems = store.cartItems.filter((entry) => entry.id !== Number(cartItemId));
  } else {
    item.quantity = selectedQuantity;
  }

  writeStore(store);
  return buildCart(store, userId);
}

export function removeCartItem(userId, cartItemId) {
  const store = readStore();
  store.cartItems = store.cartItems.filter(
    (entry) => !(entry.id === Number(cartItemId) && entry.userId === Number(userId))
  );

  writeStore(store);
  return buildCart(store, userId);
}

export function createOrderFromCart(userId, payload) {
  const store = readStore();
  const cart = buildCart(store, userId);

  if (!cart.items.length) {
    throw new Error("Your cart is empty.");
  }

  const order = {
    id: nextId(store.orders),
    userId: Number(userId),
    totalAmount: cart.subtotal,
    status: "Placed",
    shippingName: payload.shippingName,
    shippingEmail: payload.shippingEmail,
    shippingPhone: payload.shippingPhone,
    shippingAddress: payload.shippingAddress,
    paymentMethod: payload.paymentMethod,
    createdAt: new Date().toISOString(),
    items: cart.items.map((item) => ({
      productName: item.name,
      unitPrice: item.price,
      quantity: item.quantity,
      size: item.size,
      color: item.color
    }))
  };

  store.orders.push(order);
  store.cartItems = store.cartItems.filter((item) => item.userId !== Number(userId));
  writeStore(store);

  return serializeOrder(order);
}

export function getOrderById(orderId, userId) {
  const store = readStore();
  const order = store.orders.find(
    (entry) => entry.id === Number(orderId) && entry.userId === Number(userId)
  );

  return order ? serializeOrder(order) : null;
}

export function listOrdersByUser(userId) {
  const store = readStore();
  return store.orders
    .filter((order) => order.userId === Number(userId))
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .map(serializeOrder);
}
