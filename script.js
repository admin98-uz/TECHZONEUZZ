
"use strict";

const USERS_KEY = "techzone_users_v3";
const SESSION_KEY = "techzone_session_v3";
const CART_KEY = "techzone_cart_v3";

const $ = id => document.getElementById(id);

let authMode = "login";
let currentUser = "";
let activeCategory = "Barchasi";
let cart = [];

const products = [
  {
    id: 1, name: "Gaming PC RTX 4060", category: "Kompyuter",
    tag: "GAMING", specs: "Core i7 • RTX 4060 • 16GB RAM • 1TB SSD",
    price: 12500000, icon: "🖥️",
    image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=700"
  },
  {
    id: 2, name: "Gaming PC RTX 4070", category: "Kompyuter",
    tag: "PREMIUM", specs: "Ryzen 7 • RTX 4070 • 32GB RAM • 1TB SSD",
    price: 18900000, icon: "🎮",
    image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=700"
  },
  {
    id: 3, name: "Office PC Core i5", category: "Kompyuter",
    tag: "OFIS", specs: "Core i5 • 16GB RAM • 512GB SSD",
    price: 6800000, icon: "🖥️",
    image: "https://images.unsplash.com/photo-1547082299-de196ea013d6?w=700"
  },
  {
    id: 4, name: "Gaming PC RTX 4080", category: "Kompyuter",
    tag: "POWER", specs: "Core i9 • RTX 4080 • 32GB RAM • 2TB SSD",
    price: 27900000, icon: "⚡",
    image: "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=700"
  },
  {
    id: 5, name: "MacBook Air", category: "Noutbuk",
    tag: "APPLE", specs: "Apple Silicon • 16GB RAM • 256GB SSD",
    price: 14500000, icon: "💻",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=700"
  },
  {
    id: 6, name: "MacBook Pro", category: "Noutbuk",
    tag: "PRO", specs: "Apple Silicon • 16GB RAM • 512GB SSD",
    price: 22900000, icon: "💻",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=700"
  },
  {
    id: 7, name: "ASUS TUF Gaming", category: "Noutbuk",
    tag: "GAMING", specs: "Core i7 • RTX grafikasi • 16GB RAM",
    price: 15900000, icon: "🎮",
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=700"
  },
  {
    id: 8, name: "Lenovo IdeaPad", category: "Noutbuk",
    tag: "STUDENT", specs: "Ryzen 5 • 8GB RAM • 512GB SSD",
    price: 6500000, icon: "💻",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=700"
  },

  // Telefonlar: har birida old ekran va orqa kamera uchun ikkita rasm.
  // Ayrim rasmlar modelning aynan o‘ziga mos kelmasligi mumkin.
  {
    id: 9, name: "iPhone 17 Pro Max", category: "Telefon",
    tag: "APPLE", specs: "256GB • OLED • Pro kamera",
    price: 18500000, icon: "📱",
    frontImage: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=500",
    backImage: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500"
  },
  {
    id: 10, name: "iPhone 17 Pro", category: "Telefon",
    tag: "APPLE", specs: "256GB • OLED • Kuchli kamera",
    price: 16500000, icon: "📱",
    frontImage: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
    backImage: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500"
  },
  {
    id: 11, name: "iPhone 16", category: "Telefon",
    tag: "APPLE", specs: "128GB • OLED • Face ID",
    price: 10500000, icon: "📱",
    frontImage: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=500",
    backImage: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500"
  },
  {
    id: 12, name: "Samsung Galaxy S25 Ultra", category: "Telefon",
    tag: "SAMSUNG", specs: "256GB • AMOLED • S Pen",
    price: 16000000, icon: "📱",
    frontImage: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500",
    backImage: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500"
  },
  {
    id: 13, name: "Samsung Galaxy A56", category: "Telefon",
    tag: "SAMSUNG", specs: "256GB • AMOLED",
    price: 5200000, icon: "📱",
    frontImage: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500",
    backImage: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500"
  },
  {
    id: 14, name: "Xiaomi 15 Ultra", category: "Telefon",
    tag: "XIAOMI", specs: "512GB • AMOLED • Kuchli kamera",
    price: 14500000, icon: "📱",
    frontImage: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
    backImage: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500"
  },
  {
    id: 15, name: "Redmi Note 14 Pro", category: "Telefon",
    tag: "REDMI", specs: "256GB • AMOLED",
    price: 4300000, icon: "📱",
    frontImage: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500",
    backImage: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"
  },
  {
    id: 16, name: "POCO X7 Pro", category: "Telefon",
    tag: "POCO", specs: "256GB • AMOLED • O‘yinlar uchun",
    price: 4900000, icon: "📱",
    frontImage: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500",
    backImage: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"
  },
  {
    id: 17, name: "Google Pixel 9 Pro", category: "Telefon",
    tag: "GOOGLE", specs: "256GB • OLED • Aqlli kamera",
    price: 12500000, icon: "📱",
    frontImage: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
    backImage: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500"
  },
  {
    id: 18, name: "Honor Magic7 Pro", category: "Telefon",
    tag: "HONOR", specs: "512GB • OLED • Flagman",
    price: 13500000, icon: "📱",
    frontImage: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=500",
    backImage: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"
  },
  {
    id: 19, name: "OnePlus 13", category: "Telefon",
    tag: "ONEPLUS", specs: "256GB • AMOLED",
    price: 11000000, icon: "📱",
    frontImage: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
    backImage: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500"
  },
  {
    id: 20, name: "Tecno Camon", category: "Telefon",
    tag: "TECNO", specs: "256GB • Katta ekran • AI kamera",
    price: 3200000, icon: "📱",
    frontImage: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500",
    backImage: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"
  },
  {
    id: 21, name: "Infinix Note", category: "Telefon",
    tag: "INFINIX", specs: "256GB • Tez quvvatlash",
    price: 3500000, icon: "📱",
    frontImage: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
    backImage: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500"
  }
];

function getUsers() {
  try {
    const data = JSON.parse(localStorage.getItem(USERS_KEY) || "{}");
    return data && typeof data === "object" && !Array.isArray(data)
      ? data : {};
  } catch {
    return {};
  }
}

function showMessage(text, type = "error") {
  $("authMessage").textContent = text;
  $("authMessage").className = "message " + type;
}

function switchAuthMode(mode) {
  authMode = mode;
  $("loginTab").classList.toggle("active", mode === "login");
  $("registerTab").classList.toggle("active", mode === "register");
  $("authSubmit").textContent =
    mode === "login" ? "Kirish" : "Ro‘yxatdan o‘tish";
  $("password").autocomplete =
    mode === "login" ? "current-password" : "new-password";
  showMessage("");
}

$("loginTab").addEventListener("click", () => switchAuthMode("login"));
$("registerTab").addEventListener("click", () => switchAuthMode("register"));

// Demo admin hisobini yaratish
try {
  const users = getUsers();
  if (!Object.keys(users).some(name => name.toLowerCase() === "admin")) {
    users.admin = "12345";
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }
} catch {}

$("authForm").addEventListener("submit", event => {
  event.preventDefault();

  const username = $("username").value.trim();
  const password = $("password").value;

  if (!/^[a-zA-Z0-9_-]{3,30}$/.test(username)) {
    showMessage("Login 3–30 belgidan iborat bo‘lsin. Lotin harflari va raqam ishlating.");
    return;
  }

  if (password.length < 5) {
    showMessage("Parol kamida 5 ta belgidan iborat bo‘lsin.");
    return;
  }

  const users = getUsers();
  const found = Object.keys(users).find(
    name => name.toLowerCase() === username.toLowerCase()
  );

  if (authMode === "register") {
    if (found) {
      showMessage("Bu login band. Boshqa login tanlang.");
      return;
    }

    users[username] = password;

    try {
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
      $("username").value = username;
      $("password").value = "";
      switchAuthMode("login");
      showMessage("Registratsiya muvaffaqiyatli! Endi tizimga kiring.", "success");
    } catch {
      showMessage("Hisob saqlanmadi. Brauzer sozlamalarini tekshiring.");
    }
    return;
  }

  if (!found || users[found] !== password) {
    showMessage("❌ Login yoki parol noto‘g‘ri!");
    return;
  }

  currentUser = found;

  try {
    sessionStorage.setItem(SESSION_KEY, currentUser);
  } catch {}

  $("password").value = "";
  openShop();
});

function openShop() {
  $("authPage").classList.add("hidden");
  $("shopPage").classList.remove("hidden");
  $("welcomeName").textContent = currentUser;
  loadCart();
  renderProducts();
  renderCart();
  window.scrollTo(0, 0);
}

function logout() {
  try {
    sessionStorage.removeItem(SESSION_KEY);
  } catch {}

  currentUser = "";
  cart = [];
  $("shopPage").classList.add("hidden");
  $("authPage").classList.remove("hidden");
  $("username").value = "";
  $("password").value = "";
  switchAuthMode("login");
  showMessage("Hisobdan chiqdingiz.", "success");
}

$("logoutBtn").addEventListener("click", logout);

function formatPrice(price) {
  return price.toLocaleString("uz-UZ") + " so‘m";
}

function makeImage(url, alt, fallback, label = "") {
  const side = document.createElement("div");
  side.className = "photo-side";

  const img = document.createElement("img");
  img.src = url || "";
  img.alt = alt;
  img.loading = "lazy";

  img.onerror = () => {
    img.remove();
    const icon = document.createElement("div");
    icon.className = "photo-fallback";
    icon.textContent = fallback;
    side.prepend(icon);
  };

  side.appendChild(img);

  if (label) {
    const caption = document.createElement("span");
    caption.className = "photo-label";
    caption.textContent = label;
    side.appendChild(caption);
  }

  return side;
}

function renderProducts() {
  const query = $("searchInput").value.trim().toLocaleLowerCase("uz");

  const filtered = products.filter(product => {
    const categoryOK =
      activeCategory === "Barchasi" || product.category === activeCategory;
    const text = `${product.name} ${product.specs} ${product.tag}`
      .toLocaleLowerCase("uz");
    return categoryOK && text.includes(query);
  });

  $("resultCount").textContent = filtered.length + " ta mahsulot";
  $("emptyMessage").classList.toggle("hidden", filtered.length !== 0);
  $("productGrid").replaceChildren();

  filtered.forEach(product => {
    const card = document.createElement("article");
    card.className = "product";

    const imageArea = document.createElement("div");
    imageArea.className = "product-image";

    if (product.category === "Telefon") {
      imageArea.append(
        makeImage(product.frontImage, product.name + " old ekrani", product.icon, "OLD EKRAN"),
        makeImage(product.backImage, product.name + " orqa kamerasi", product.icon, "ORQA KAMERA")
      );
    } else {
      imageArea.classList.add("single");
      imageArea.append(makeImage(product.image, product.name, product.icon));
    }

    const body = document.createElement("div");
    body.className = "product-body";

    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = product.tag;

    const name = document.createElement("h3");
    name.textContent = product.name;

    const specs = document.createElement("p");
    specs.className = "specs";
    specs.textContent = product.specs;

    const bottom = document.createElement("div");
    bottom.className = "product-bottom";

    const price = document.createElement("span");
    price.className = "price";
    price.textContent = formatPrice(product.price);

    const add = document.createElement("button");
    add.className = "add-button";
    add.type = "button";
    add.textContent = "+ Savat";
    add.addEventListener("click", () => addToCart(product.id));

    bottom.append(price, add);
    body.append(tag, name, specs, bottom);
    card.append(imageArea, body);
    $("productGrid").appendChild(card);
  });
}

$("searchInput").addEventListener("input", renderProducts);

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;
    document.querySelectorAll(".filter").forEach(item => {
      item.classList.toggle("active", item === button);
    });
    renderProducts();
  });
});

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    cart = Array.isArray(saved)
      ? saved.filter(id => products.some(product => product.id === id))
      : [];
  } catch {
    cart = [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch {}
}

function addToCart(id) {
  if (!products.some(product => product.id === id)) return;
  cart.push(id);
  saveCart();
  renderCart();
}

function removeFromCart(index) {
  if (index < 0 || index >= cart.length) return;
  cart.splice(index, 1);
  saveCart();
  renderCart();
}

function renderCart() {
  $("cartCount").textContent = cart.length;
  $("cartItems").replaceChildren();

  let total = 0;

  if (cart.length === 0) {
    const empty = document.createElement("p");
    empty.className = "muted";
    empty.textContent = "Savatingiz bo‘sh. Katalogdan mahsulot tanlang!";
    $("cartItems").appendChild(empty);
  }

  cart.forEach((id, index) => {
    const product = products.find(item => item.id === id);
    if (!product) return;

    total += product.price;

    const row = document.createElement("div");
    row.className = "cart-row";

    const name = document.createElement("span");
    name.className = "cart-row-name";
    name.textContent = product.icon + " " + product.name;

    const right = document.createElement("div");
    const price = document.createElement("div");
    price.className = "cart-row-price";
    price.textContent = formatPrice(product.price);

    const remove = document.createElement("button");
    remove.className = "remove-button";
    remove.type = "button";
    remove.textContent = "O‘chirish";
    remove.addEventListener("click", () => removeFromCart(index));

    right.append(price, remove);
    row.append(name, right);
    $("cartItems").appendChild(row);
  });

  $("cartTotal").textContent = formatPrice(total);
}

$("clearCart").addEventListener("click", () => {
  cart = [];
  saveCart();
  renderCart();
});

// Avvalgi sessiyani tiklash
try {
  const savedUser = sessionStorage.getItem(SESSION_KEY);
  const users = getUsers();
  const found = Object.keys(users).find(
    name => name.toLowerCase() === (savedUser || "").toLowerCase()
  );

  if (found) {
    currentUser = found;
    openShop();
  }
} catch {
  // Xatolik bo‘lsa, login sahifasi ochiq qoladi.
}
