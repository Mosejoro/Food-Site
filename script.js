// ===================== DATA =====================
const FOOD_DATA = [
  {
    id: 1,
    name: "Jollof Rice & Chicken",
    price: 2500,
    category: "meals",
    rating: 4.9,
    time: "20–30 min",
    desc: "Smoky party-style jollof with grilled chicken",
    img: "Images/JF.jpg",
    tag: "Best Seller",
  },
  {
    id: 2,
    name: "Pepper Soup",
    price: 1800,
    category: "meals",
    rating: 4.7,
    time: "15–25 min",
    desc: "Spicy catfish or goat meat pepper soup",
    img: "Images/PS.jpg",
    tag: "",
  },
  {
    id: 3,
    name: "Egusi Soup & Pounded Yam",
    price: 3000,
    category: "meals",
    rating: 4.8,
    time: "20–35 min",
    desc: "Rich melon seed soup with fresh fish",
    img: "Images/Py.webp",
    tag: "Popular",
  },
  {
    id: 4,
    name: "Fried Rice Combo",
    price: 2800,
    category: "meals",
    rating: 4.6,
    time: "25–35 min",
    desc: "Nigerian fried rice with coleslaw & choice of protein",
    img: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&q=80",
    tag: "",
  },
  {
    id: 5,
    name: "Chapman Cocktail",
    price: 1200,
    category: "drinks",
    rating: 4.8,
    time: "5–10 min",
    desc: "Classic Nigerian party drink",
    img: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=400&q=80",
    tag: "New",
  },
  {
    id: 6,
    name: "Zobo Drink",
    price: 800,
    category: "drinks",
    rating: 4.7,
    time: "5 min",
    desc: "Chilled hibiscus drink with ginger & pineapple",
    img: "Images/ZD.jfif",
    tag: "",
  },
  {
    id: 7,
    name: "Puff Puff",
    price: 600,
    category: "snacks",
    rating: 4.9,
    time: "10–15 min",
    desc: "Golden fried dough balls, crispy outside, fluffy inside",
    img: "Images/PP.webp",
    tag: "Fan Favorite",
  },
  {
    id: 8,
    name: "Chin Chin",
    price: 500,
    category: "snacks",
    rating: 4.5,
    time: "Ready",
    desc: "Crunchy fried snack, lightly sweetened",
    img: "Images/CC.webp",
    tag: "",
  },
  {
    id: 9,
    name: "Special Sharwarma",
    price: 2200,
    category: "specials",
    rating: 4.9,
    time: "15–20 min",
    desc: "Loaded with extra filling — today's special",
    img: "Images/SS.jpeg",
    tag: "Special",
  },
  {
    id: 10,
    name: "Suya Platter",
    price: 3500,
    category: "specials",
    rating: 4.8,
    time: "20–30 min",
    desc: "Grilled spiced beef with fresh tomatoes & onions",
    img: "Images/SP.jpg",
    tag: "Special",
  },
];

const ORDERS_DATA = [
  {
    id: "#SAV-0089",
    date: "Mar 22, 2025",
    status: "delivered",
    total: 5300,
    items: [FOOD_DATA[0], FOOD_DATA[4]],
  },
  {
    id: "#SAV-0076",
    date: "Mar 15, 2025",
    status: "delivered",
    total: 3800,
    items: [FOOD_DATA[2]],
  },
  {
    id: "#SAV-0061",
    date: "Mar 8, 2025",
    status: "delivered",
    total: 7200,
    items: [FOOD_DATA[3], FOOD_DATA[6], FOOD_DATA[5]],
  },
];

// ===================== STATE =====================
let cart = [];
let currentItem = null;
let currentQty = 1;
let addonTotal = 0;
let basePrice = 0;
let currentPage = "home";
let bakeryStep = 1;
let bakeryData = {
  cakeType: null,
  size: null,
  flavor: null,
  extras: [],
  message: "",
  basePrice: 0,
  extrasPrice: 0,
  sizePrice: 0,
};
let currentMenuTab = "meals";
let orderId = "#SAV-" + String(Math.floor(Math.random() * 9000) + 1000);

// ===================== INIT =====================
document.addEventListener("DOMContentLoaded", () => {
  renderHome();
  renderMenu("meals");
  renderOrders();
  updateCartUI();
});

// ===================== NAVIGATION =====================
function showPage(id) {
  document
    .querySelectorAll(".page")
    .forEach((p) => p.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  window.scrollTo(0, 0);
}

function navTo(name) {
  const map = {
    home: "page-home",
    menu: "page-menu",
    cart: "page-cart",
    orders: "page-orders",
  };
  showPage(map[name]);
  currentPage = name;
  document
    .querySelectorAll(".nav-item")
    .forEach((n) => n.classList.remove("active"));
  document.querySelectorAll(".bottom-nav").forEach((nav) => {
    const items = nav.querySelectorAll(".nav-item");
    items.forEach((item) => {
      if (
        item.getAttribute("onclick") &&
        item.getAttribute("onclick").includes(`navTo('${name}')`)
      ) {
        item.classList.add("active");
      }
    });
  });
  if (name === "cart") renderCart();
  if (name === "orders") renderOrders();
  updateCartUI();
}

function goBack() {
  navTo("menu");
}

function goToMenuTab(tab, el) {
  document
    .querySelectorAll(".cat-chip")
    .forEach((c) => c.classList.remove("active"));
  if (el) el.classList.add("active");
  if (tab === "bakery") {
    showPage("page-bakery");
    return;
  }
  navTo("menu");
  setTimeout(() => {
    switchMenuTab(
      tab,
      document.querySelector(`[onclick="switchMenuTab('${tab}', this)"]`),
    );
  }, 100);
}

// ===================== HOME =====================
function renderHome() {
  // Recommended (first 4)
  const recRow = document.getElementById("recommended-row");
  recRow.innerHTML = "";
  FOOD_DATA.slice(0, 5).forEach((item) => {
    recRow.innerHTML += `
      <div class="food-card-sm" onclick="openDetail(${item.id})">
        <div class="img-wrap"><img src="${item.img}" alt="${item.name}" loading="lazy" /></div>
        <div class="card-body">
          <div class="card-name">${item.name}</div>
          <div class="card-row">
            <div class="card-price">₦${item.price.toLocaleString()}</div>
            <button class="add-btn-sm" onclick="event.stopPropagation();quickAdd(${item.id})">
              <img src="https://img.icons8.com/fluency-systems-regular/48/plus.png" alt="add" />
            </button>
          </div>
        </div>
      </div>
    `;
  });

  // Best sellers (grid)
  const grid = document.getElementById("bestseller-grid");
  grid.innerHTML = "";
  [FOOD_DATA[0], FOOD_DATA[2], FOOD_DATA[6], FOOD_DATA[8]].forEach((item) => {
    grid.innerHTML += `
      <div class="food-card" onclick="openDetail(${item.id})">
        <div class="img-wrap">
          <img src="${item.img}" alt="${item.name}" loading="lazy" />
          ${item.tag ? `<div class="badge-tag pink">${item.tag}</div>` : ""}
        </div>
        <div class="card-body">
          <div class="card-name">${item.name}</div>
          <div class="card-meta">
            <img src="https://img.icons8.com/fluency-systems-filled/48/star.png" style="filter:invert(72%) sepia(87%) saturate(450%) hue-rotate(354deg)" />
            ${item.rating}
          </div>
          <div class="card-row">
            <div class="card-price">₦${item.price.toLocaleString()}</div>
            <button class="add-btn-sm" onclick="event.stopPropagation();quickAdd(${item.id})">
              <img src="https://img.icons8.com/fluency-systems-regular/48/plus.png" />
            </button>
          </div>
        </div>
      </div>
    `;
  });
}

// ===================== SEARCH =====================
function handleSearch(val) {
  if (!val.trim()) {
    renderHome();
    return;
  }
  const results = FOOD_DATA.filter(
    (f) =>
      f.name.toLowerCase().includes(val.toLowerCase()) ||
      f.desc.toLowerCase().includes(val.toLowerCase()),
  );
  const grid = document.getElementById("bestseller-grid");
  const recRow = document.getElementById("recommended-row");
  recRow.innerHTML = "";
  grid.innerHTML = "";
  if (!results.length) {
    grid.innerHTML =
      '<div style="padding:20px;color:var(--gray);font-size:14px;text-align:center;grid-column:1/-1">No results found</div>';
    return;
  }
  results.forEach((item) => {
    grid.innerHTML += `
      <div class="food-card" onclick="openDetail(${item.id})">
        <div class="img-wrap">
          <img src="${item.img}" alt="${item.name}" loading="lazy" />
          ${item.tag ? `<div class="badge-tag pink">${item.tag}</div>` : ""}
        </div>
        <div class="card-body">
          <div class="card-name">${item.name}</div>
          <div class="card-meta">
            <img src="https://img.icons8.com/fluency-systems-filled/48/star.png" style="filter:invert(72%) sepia(87%) saturate(450%) hue-rotate(354deg)" />
            ${item.rating}
          </div>
          <div class="card-row">
            <div class="card-price">₦${item.price.toLocaleString()}</div>
            <button class="add-btn-sm" onclick="event.stopPropagation();quickAdd(${item.id})">
              <img src="https://img.icons8.com/fluency-systems-regular/48/plus.png" />
            </button>
          </div>
        </div>
      </div>
    `;
  });
}

// ===================== MENU =====================
function renderMenu(tab) {
  currentMenuTab = tab;
  const list = document.getElementById("menu-list");
  list.innerHTML = "";
  let items =
    tab === "bakery-tab"
      ? []
      : FOOD_DATA.filter((f) =>
          tab === "specials"
            ? f.category === "specials"
            : tab === "meals"
              ? f.category === "meals"
              : tab === "drinks"
                ? f.category === "drinks"
                : f.category === "snacks",
        );

  if (tab === "bakery-tab") {
    list.innerHTML = `<div style="padding:30px 0;text-align:center">
      <img src="https://img.icons8.com/fluency-systems-regular/48/birthday-cake.png" style="width:48px;opacity:0.5;margin-bottom:12px" />
      <div style="font-size:15px;font-weight:600;margin-bottom:6px">Custom Cake Orders</div>
      <div style="font-size:13px;color:var(--gray);margin-bottom:20px">Build your perfect cake step by step</div>
      <button class="btn-full" style="max-width:200px;margin:0 auto;display:block" onclick="showPage('page-bakery')">Start Custom Order</button>
    </div>`;
    return;
  }

  items.forEach((item) => {
    list.innerHTML += `
      <div class="food-list-item" onclick="openDetail(${item.id})">
        <img class="thumb" src="${item.img}" alt="${item.name}" loading="lazy" />
        <div class="info">
          <div>
            <div class="name">${item.name}</div>
            <div class="desc">${item.desc}</div>
          </div>
          <div class="row">
            <div class="price">₦${item.price.toLocaleString()}</div>
            <button class="add-btn-sm" onclick="event.stopPropagation();quickAdd(${item.id})">
              <img src="https://img.icons8.com/fluency-systems-regular/48/plus.png" />
            </button>
          </div>
        </div>
      </div>
    `;
  });
}

function switchMenuTab(tab, el) {
  document
    .querySelectorAll(".tab-btn")
    .forEach((b) => b.classList.remove("active"));
  if (el) el.classList.add("active");
  renderMenu(tab);
}

function toggleFilter(el) {
  el.classList.toggle("active");
}

// ===================== FOOD DETAIL =====================
function openDetail(id) {
  const item = FOOD_DATA.find((f) => f.id === id);
  if (!item) return;
  currentItem = item;
  currentQty = 1;
  addonTotal = 0;
  basePrice = item.price;
  document.getElementById("detail-img").src = item.img;
  document.getElementById("detail-name").textContent = item.name;
  document.getElementById("detail-rating").textContent = item.rating;
  document.getElementById("detail-time").textContent = item.time;
  document.getElementById("detail-price").textContent =
    "₦" + item.price.toLocaleString();
  updateDetailTotal();
  document
    .querySelectorAll(".addon-item")
    .forEach((a) => a.classList.remove("selected"));
  document
    .querySelectorAll(".option-chip")
    .forEach((c) => c.classList.remove("selected"));
  document.querySelector("#size-chips .option-chip").classList.add("selected");
  showPage("page-detail");
}

function selectChip(el, group) {
  el.closest(".option-chips")
    .querySelectorAll(".option-chip")
    .forEach((c) => c.classList.remove("selected"));
  el.classList.add("selected");
}

function toggleAddon(el, price) {
  el.classList.toggle("selected");
  addonTotal = 0;
  document.querySelectorAll(".addon-item.selected").forEach((a) => {
    addonTotal += parseInt(a.getAttribute("data-price") || 0);
  });
  el.setAttribute("data-price", price);
  // recalculate
  addonTotal = 0;
  document
    .querySelectorAll("#page-detail .addon-item.selected")
    .forEach((a) => {
      addonTotal += parseInt(a.getAttribute("data-price") || 0);
    });
  updateDetailTotal();
}

function changeQty(delta) {
  currentQty = Math.max(1, currentQty + delta);
  document.getElementById("detail-qty").textContent = currentQty;
  updateDetailTotal();
}

function updateDetailTotal() {
  const total = (basePrice + addonTotal) * currentQty;
  document.getElementById("detail-total").textContent =
    "₦" + total.toLocaleString();
}

function addCurrentToCart() {
  if (!currentItem) return;
  const existing = cart.find((c) => c.id === currentItem.id);
  if (existing) {
    existing.qty += currentQty;
  } else {
    cart.push({ ...currentItem, qty: currentQty, addonTotal });
  }
  updateCartUI();
  showToast(`${currentItem.name} added to cart`);
  navTo("menu");
}

function quickAdd(id) {
  const item = FOOD_DATA.find((f) => f.id === id);
  if (!item) return;
  const existing = cart.find((c) => c.id === item.id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...item, qty: 1, addonTotal: 0 });
  }
  updateCartUI();
  showToast(`${item.name} added to cart`);
}

// ===================== CART =====================
function renderCart() {
  const container = document.getElementById("cart-items");
  const empty = document.getElementById("cart-empty");
  const summary = document.getElementById("cart-summary");
  const label = document.getElementById("cart-count-label");

  if (!cart.length) {
    empty.style.display = "flex";
    container.innerHTML = "";
    summary.style.display = "none";
    label.textContent = "0 items";
    return;
  }

  empty.style.display = "none";
  summary.style.display = "block";
  label.textContent = `${cart.length} item${cart.length > 1 ? "s" : ""}`;
  container.innerHTML = "";

  let subtotal = 0;
  cart.forEach((item, idx) => {
    const itemTotal = (item.price + item.addonTotal) * item.qty;
    subtotal += itemTotal;
    container.innerHTML += `
      <div class="cart-item">
        <img class="thumb" src="${item.img}" alt="${item.name}" />
        <div class="info">
          <div class="name">${item.name}</div>
          ${item.addonTotal ? `<div class="extras">+ extras: ₦${item.addonTotal.toLocaleString()}</div>` : ""}
          <div class="row">
            <div class="price">₦${itemTotal.toLocaleString()}</div>
            <div style="display:flex;align-items:center;gap:10px">
              <div class="mini-qty">
                <button class="mini-qty-btn" onclick="cartQty(${idx},-1)">−</button>
                <div class="mini-qty-num">${item.qty}</div>
                <button class="mini-qty-btn" onclick="cartQty(${idx},1)">+</button>
              </div>
              <button class="remove-btn" onclick="removeFromCart(${idx})">
                <img src="https://img.icons8.com/fluency-systems-regular/48/trash.png" />
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  });

  const delivery = 500;
  document.getElementById("cart-subtotal").textContent =
    "₦" + subtotal.toLocaleString();
  document.getElementById("cart-delivery").textContent =
    "₦" + delivery.toLocaleString();
  document.getElementById("cart-total").textContent =
    "₦" + (subtotal + delivery).toLocaleString();
  document.getElementById("pay-subtotal").textContent =
    "₦" + subtotal.toLocaleString();
  document.getElementById("pay-total").textContent =
    "₦" + (subtotal + delivery).toLocaleString();
}

function cartQty(idx, delta) {
  cart[idx].qty = Math.max(1, cart[idx].qty + delta);
  updateCartUI();
  renderCart();
}

function removeFromCart(idx) {
  cart.splice(idx, 1);
  updateCartUI();
  renderCart();
}

function updateCartUI() {
  const total = cart.reduce((s, c) => s + c.qty, 0);
  [
    "cart-badge",
    "menu-cart-badge",
    "menu-cart-badge2",
    "orders-cart-badge",
  ].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.style.display = total > 0 ? "flex" : "none";
      el.textContent = total;
    }
  });
}

// ===================== BAKERY =====================
function bakeryNext() {
  if (bakeryStep < 6) {
    bakeryStep++;
    updateBakeryUI();
  } else {
    // Add to cart
    cart.push({
      id: Date.now(),
      name: "Custom Cake (" + (bakeryData.cakeType || "Birthday") + ")",
      price:
        bakeryData.basePrice + bakeryData.sizePrice + bakeryData.extrasPrice,
      img: "https://images.unsplash.com/photo-1558636508-e0db3814bd1d?w=400&q=80",
      qty: 1,
      addonTotal: 0,
    });
    updateCartUI();
    showToast("Custom cake order added to cart!");
    navTo("cart");
  }
}

function bakeryPrev() {
  if (bakeryStep > 1) {
    bakeryStep--;
    updateBakeryUI();
  }
}

function updateBakeryUI() {
  document
    .querySelectorAll(".step-panel")
    .forEach((p) => p.classList.remove("active"));
  document.getElementById("step-" + bakeryStep).classList.add("active");

  const dots = document.querySelectorAll(".step-dot");
  dots.forEach((d, i) => {
    d.classList.remove("done", "active");
    if (i < bakeryStep - 1) d.classList.add("done");
    else if (i === bakeryStep - 1) d.classList.add("active");
  });

  const labels = [
    "Cake Type",
    "Size",
    "Flavor",
    "Extras",
    "Message",
    "Design Reference",
  ];
  document.getElementById("step-label").innerHTML =
    `Step <span>${bakeryStep}</span> of 6: ${labels[bakeryStep - 1]}`;

  document.getElementById("bakery-prev-btn").style.display =
    bakeryStep > 1 ? "block" : "none";
  document.getElementById("bakery-next-btn").textContent =
    bakeryStep === 6 ? "Add to Cart" : "Continue";
  updateBakeryPrice();
}

function selectBakeryOpt(el, field, val, price) {
  el.closest(".addon-list")
    .querySelectorAll(".addon-item")
    .forEach((a) => a.classList.remove("selected"));
  el.classList.add("selected");
  if (field === "cakeType") {
    bakeryData.cakeType = val;
    bakeryData.basePrice = price;
  }
  if (field === "size") {
    bakeryData.size = val;
    bakeryData.sizePrice = price;
  }
  updateBakeryPrice();
}

function selectBakeryFlavor(el, val) {
  el.closest("div")
    .querySelectorAll(".option-chip")
    .forEach((c) => c.classList.remove("selected"));
  el.classList.add("selected");
  bakeryData.flavor = val;
}

function toggleBakeryExtra(el, price) {
  el.classList.toggle("selected");
  bakeryData.extrasPrice = 0;
  document.querySelectorAll("#step-4 .addon-item.selected").forEach((a) => {
    bakeryData.extrasPrice += parseInt(a.getAttribute("data-extra") || 0);
  });
  el.setAttribute("data-extra", price);
  bakeryData.extrasPrice = 0;
  document.querySelectorAll("#step-4 .addon-item.selected").forEach((a) => {
    bakeryData.extrasPrice += parseInt(a.getAttribute("data-extra") || 0);
  });
  updateBakeryPrice();
}

function updateBakeryPrice() {
  const total =
    bakeryData.basePrice + bakeryData.sizePrice + bakeryData.extrasPrice;
  document.getElementById("bakery-price").textContent =
    total > 0 ? "₦" + total.toLocaleString() : "₦0";
}

function handleDesignUpload(input) {
  if (input.files && input.files[0]) {
    const reader = new FileReader();
    reader.onload = (e) => {
      document.getElementById("upload-preview").style.display = "block";
      document.getElementById("upload-img").src = e.target.result;
    };
    reader.readAsDataURL(input.files[0]);
  }
}

// ===================== DELIVERY =====================
function setDeliveryMode(mode, el) {
  document
    .querySelectorAll(".toggle-opt")
    .forEach((o) => o.classList.remove("active"));
  el.classList.add("active");
  const dFee = document.getElementById("delivery-fee-display");
  const dEta = document.getElementById("delivery-eta");
  if (mode === "pickup") {
    document.getElementById("delivery-fields").style.display = "none";
    document.getElementById("pickup-fields").style.display = "block";
    dFee.textContent = "Free";
    dEta.textContent = "Ready in 20–30 min";
  } else {
    document.getElementById("delivery-fields").style.display = "block";
    document.getElementById("pickup-fields").style.display = "none";
    dFee.textContent = "₦500";
    dEta.textContent = "30 – 45 min";
  }
}

// ===================== PAYMENT =====================
function selectPayment(el) {
  document
    .querySelectorAll(".payment-method")
    .forEach((m) => m.classList.remove("selected"));
  el.classList.add("selected");
}

function handleReceiptUpload(input) {
  if (input.files && input.files[0]) {
    const preview = document.getElementById("receipt-preview");
    document.getElementById("receipt-name").textContent = input.files[0].name;
    preview.style.display = "flex";
  }
}

function confirmOrder() {
  orderId = "#SAV-" + String(Math.floor(Math.random() * 9000) + 1000);
  document.getElementById("success-order-id").textContent = orderId;
  document.getElementById("track-order-id").textContent = orderId;

  // Add to order history
  if (cart.length) {
    ORDERS_DATA.unshift({
      id: orderId,
      date: new Date().toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
      status: "preparing",
      total:
        cart.reduce((s, c) => s + (c.price + c.addonTotal) * c.qty, 0) + 500,
      items: [...cart],
    });
    cart = [];
    updateCartUI();
  }
  showPage("page-success");
}

// ===================== ORDERS =====================
function renderOrders() {
  const body = document.getElementById("orders-body");
  if (!ORDERS_DATA.length) {
    body.innerHTML = `<div class="empty-state">
      <img src="https://img.icons8.com/fluency-systems-regular/48/box.png" alt="empty" />
      <h3>No orders yet</h3>
      <p>Your order history will appear here</p>
    </div>`;
    return;
  }

  const statusMap = {
    delivered: "delivered",
    preparing: "preparing",
    transit: "transit",
  };
  const statusLabel = {
    delivered: "Delivered",
    preparing: "Preparing",
    transit: "In Transit",
  };

  body.innerHTML =
    '<div style="height:16px"></div>' +
    ORDERS_DATA.map(
      (o) => `
    <div class="order-card">
      <div class="order-header">
        <div class="order-id">${o.id}</div>
        <div class="status-pill ${statusMap[o.status] || "delivered"}">${statusLabel[o.status] || "Delivered"}</div>
      </div>
      <div class="order-items-preview">
        ${o.items
          .slice(0, 3)
          .map((i) => `<img src="${i.img}" alt="${i.name}" />`)
          .join("")}
        ${o.items.length > 3 ? `<div style="width:48px;height:48px;border-radius:10px;background:var(--gray-light);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;color:var(--gray)">+${o.items.length - 3}</div>` : ""}
      </div>
      <div class="order-foot">
        <div>
          <div class="order-total">₦${o.total.toLocaleString()}</div>
          <div class="order-date">${o.date}</div>
        </div>
        <div style="display:flex;gap:8px">
          <button class="reorder-btn" onclick="viewOrder('${o.id}')">View</button>
          <button class="reorder-btn" style="background:var(--pink);color:white" onclick="reorder(${ORDERS_DATA.indexOf(o)})">Reorder</button>
        </div>
      </div>
    </div>
  `,
    ).join("") +
    '<div style="height:20px"></div>';
}

function viewOrder(id) {
  showPage("page-tracking");
  document.getElementById("track-order-id").textContent = id;
}

function reorder(idx) {
  const order = ORDERS_DATA[idx];
  order.items.forEach((item) => {
    const existing = cart.find((c) => c.id === item.id);
    if (existing) {
      existing.qty++;
    } else {
      cart.push({ ...item, qty: 1, addonTotal: 0 });
    }
  });
  updateCartUI();
  showToast("Items added to cart");
  navTo("cart");
}

// ===================== UTILS =====================
function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2500);
}
