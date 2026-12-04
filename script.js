(() => {
  "use strict";

  const STORAGE_KEY = "rama_ice_creams_cart_v1";
  const FREE_DELIVERY_THRESHOLD = 199;
  const STANDARD_DELIVERY_FEE = 25;

  const PRODUCTS = [
    {
      id: "chhotu-vanilla-cone",
      name: "Chhotu Vanilla Crunch Cone",
      price: 10,
      unit: "Mini Wafer Cone • 55ml",
      categories: ["ten", "kids"],
      badge: "₹10 First Treat!",
      isTen: true,
      bg: "linear-gradient(180deg, #FFF3DB 0%, #FFE4B8 100%)",
      description: "Our signature ₹10 starter treat! Pure A2 milk vanilla scoop with roasted cashew-choco crunch in a crisp waffle cone.",
      ingredients: "A2 Cow Milk, Madagascan Vanilla, Crisp Wafer, Dark Choco Crunch",
      type: "cone",
      colors: ["#FFFDF7", "#FDE68A", "#78350F"]
    },
    {
      id: "nimbu-pudina-lolly",
      name: "Nimbu Pudina Ice Lolly",
      price: 10,
      unit: "Icy Stick • 60ml",
      categories: ["ten", "kids"],
      badge: "₹10 Kids Fave",
      isTen: true,
      bg: "linear-gradient(180deg, #ECFEF2 0%, #C7F7D8 100%)",
      description: "Zesty Indian lemon & garden mint popsicle kissed with a playful pinch of kala namak. Refreshing, light & ₹10!",
      ingredients: "Fresh Kagzi Lemon Juice, Pudina Leaves, Cane Sugar, Pink Salt",
      type: "lolly",
      colors: ["#86EFAC", "#22C55E", "#FDE047"]
    },
    {
      id: "kala-khatta-stick",
      name: "Kala Khatta Gola Stick",
      price: 10,
      unit: "Desi Stick • 60ml",
      categories: ["ten", "kids"],
      badge: "₹10 Desi Classic",
      isTen: true,
      bg: "linear-gradient(180deg, #F5ECFF 0%, #E4D0FF 100%)",
      description: "Street-style jamun & tangy kokum spiced ice stick that brings back summer school-holiday memories for just ₹10.",
      ingredients: "Real Jamun Pulp, Roasted Jeera, Black Salt, Kokum Extract",
      type: "lolly",
      colors: ["#A855F7", "#6B21A8", "#F472B6"]
    },
    {
      id: "aamras-mango-pop",
      name: "Aamras Alphonso Pop",
      price: 20,
      unit: "Real Fruit Bar • 75ml",
      categories: ["kids"],
      badge: "Real Alphonso",
      isTen: false,
      bg: "linear-gradient(180deg, #FFF5E5 0%, #FFD699 100%)",
      description: "Silky Ratnagiri Alphonso mango puree churned with fresh cream on a kid-friendly stick.",
      ingredients: "42% Ratnagiri Alphonso Pulp, Fresh Cream, Raw Cane Sugar",
      type: "lolly",
      colors: ["#FBBF24", "#F59E0B", "#FFFBEB"]
    },
    {
      id: "gulabo-strawberry-cup",
      name: "Gulabo Strawberry Swirl Cup",
      price: 35,
      unit: "Rainbow Cup • 90ml",
      categories: ["kids", "scoops"],
      badge: "Kids Special",
      isTen: false,
      bg: "linear-gradient(180deg, #FFF0F5 0%, #FFD1E2 100%)",
      description: "Mahabaleshwar strawberries folded into creamy pink ice cream topped with crunchy rainbow sprinkles.",
      ingredients: "Fresh Strawberries, A2 Cream, Natural Beet Tint, Sugar Sprinkles",
      type: "cup",
      colors: ["#F472B6", "#FB7185", "#FDE047"]
    },
    {
      id: "kids-smile-pack",
      name: "Kids' ₹50 Smile Pack (5 Treats)",
      price: 50,
      unit: "5 × ₹10 Pocket Treats",
      categories: ["ten", "kids"],
      badge: "Value Combo",
      isTen: true,
      bg: "linear-gradient(180deg, #FFF0E6 0%, #FFD5BF 100%)",
      description: "2 Chhotu Vanilla Cones, 2 Nimbu Pudina Lollies & 1 Kala Khatta Stick + free Rama sticker sheet!",
      ingredients: "Assorted Pure Milk Cones & Real Fruit Icy Lollies",
      type: "combo",
      colors: ["#FB923C", "#F43F5E", "#34D399"]
    },
    {
      id: "kesar-pista-scoop",
      name: "Kesar Pista Royal Scoop",
      price: 55,
      unit: "Artisanal Cup • 110ml",
      categories: ["scoops"],
      badge: "Signature",
      isTen: false,
      bg: "linear-gradient(180deg, #FFF9E2 0%, #FCE7A2 100%)",
      description: "Pampore saffron threads steeped overnight in thick malai cream and crowned with roasted Iranian pistachios.",
      ingredients: "Kashmiri Kesar, Green Cardamom, Roasted Pistachios, A2 Milk",
      type: "cup",
      colors: ["#FBBF24", "#10B981", "#FEF3C7"]
    },
    {
      id: "choco-paan-cone",
      name: "Banarasi Choco Paan Cone",
      price: 60,
      unit: "Waffle Cone • 115ml",
      categories: ["scoops"],
      badge: "Modern Indian",
      isTen: false,
      bg: "linear-gradient(180deg, #E9FBF2 0%, #C1EED8 100%)",
      description: "Refreshing sweet Banarasi betel leaf & gulkand ice cream dipped in crackly Belgian dark chocolate.",
      ingredients: "Meetha Paan Leaf, Gulkand, Fennel Seeds, 55% Dark Chocolate",
      type: "cone",
      colors: ["#34D399", "#065F46", "#451A03"]
    },
    {
      id: "malai-matka-kulfi",
      name: "Malai Matka Kulfi",
      price: 70,
      unit: "Terracotta Pot • 120ml",
      categories: ["kulfi"],
      badge: "Bestseller",
      isTen: false,
      bg: "linear-gradient(180deg, #FDF2E9 0%, #F5D5BC 100%)",
      description: "Slow-reduced khoya rabri set inside an authentic earthen clay pot with elaichi, almonds & rose petals.",
      ingredients: "Slow-Simmered Rabri, Green Cardamom, Almonds, Saffron",
      type: "matka",
      colors: ["#FFF8EB", "#C2410C", "#F59E0B"]
    },
    {
      id: "rose-gulkand-sundae",
      name: "Rose Gulkand Royal Sundae",
      price: 85,
      unit: "Sundae Jar • 150ml",
      categories: ["scoops", "kulfi"],
      badge: "Chef's Favorite",
      isTen: false,
      bg: "linear-gradient(180deg, #FFEBF2 0%, #FFC8DC 100%)",
      description: "Double vanilla-rose scoop layered with Pushkar sun-cooked gulkand, rabri drizzle, and caramelized cashews.",
      ingredients: "Damask Rose Gulkand, Thick Rabri, Roasted Cashews, Pistachio Dust",
      type: "cup",
      colors: ["#EC4899", "#FFF1F2", "#F59E0B"]
    },
    {
      id: "sitaphal-tub",
      name: "Sitaphal Cream Tub (500ml)",
      price: 220,
      unit: "Family Tub • 500ml",
      categories: ["tubs"],
      badge: "Family Pack",
      isTen: false,
      bg: "linear-gradient(180deg, #F4FCEB 0%, #DCF2C4 100%)",
      description: "Hand-deseeded custard apple pulp folded delicately into rich whipped dairy cream. Serves 5–6!",
      ingredients: "Fresh Custard Apple Pulp, Pure Cream, A2 Milk",
      type: "tub",
      colors: ["#ECFCCB", "#65A30D", "#FFFBEB"]
    },
    {
      id: "belgian-choco-jaggery-tub",
      name: "Belgian Choco & Jaggery Tub",
      price: 240,
      unit: "Family Tub • 500ml",
      categories: ["tubs"],
      badge: "Zero Refined Sugar",
      isTen: false,
      bg: "linear-gradient(180deg, #F6EDE9 0%, #E2CAC0 100%)",
      description: "Velvety single-origin cocoa sweetened naturally with organic Kolhapur palm jaggery and roasted hazelnut bits.",
      ingredients: "Belgian Cocoa, Organic Jaggery, A2 Cream, Roasted Hazelnuts",
      type: "tub",
      colors: ["#5C2B18", "#92400E", "#FDE68A"]
    }
  ];

  // State
  let cart = loadCart();
  let activeCategory = "all";
  let searchQuery = "";
  let sortMode = "featured";
  let couponApplied = false;

  // DOM References
  const productGrid = document.getElementById("productGrid");
  const categoryFilters = document.getElementById("categoryFilters");
  const flavorSearch = document.getElementById("flavorSearch");
  const sortSelect = document.getElementById("sortSelect");

  const cartDrawer = document.getElementById("cartDrawer");
  const cartBackdrop = document.getElementById("cartBackdrop");
  const openCartBtn = document.getElementById("openCartBtn");
  const closeCartBtn = document.getElementById("closeCartBtn");
  const cartItemsContainer = document.getElementById("cartItemsContainer");
  const cartCountBadge = document.getElementById("cartCountBadge");
  const headerSubtotal = document.getElementById("headerSubtotal");
  const mobileCartCount = document.getElementById("mobileCartCount");
  const mobileCartTotal = document.getElementById("mobileCartTotal");
  const mobileCartBtn = document.getElementById("mobileCartBtn");
  const mobileTenBtn = document.getElementById("mobileTenBtn");
  const cartSubtotalEl = document.getElementById("cartSubtotal");
  const discountRow = document.getElementById("discountRow");
  const cartDiscountEl = document.getElementById("cartDiscount");
  const cartDeliveryFeeEl = document.getElementById("cartDeliveryFee");
  const cartGrandTotalEl = document.getElementById("cartGrandTotal");
  const deliveryProgressText = document.getElementById("deliveryProgressText");
  const deliveryProgressFill = document.getElementById("deliveryProgressFill");
  const couponInput = document.getElementById("couponInput");
  const applyCouponBtn = document.getElementById("applyCouponBtn");
  const proceedCheckoutBtn = document.getElementById("proceedCheckoutBtn");

  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalBody = document.getElementById("modalBody");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const toastContainer = document.getElementById("toastContainer");

  // Format INR currency cleanly
  function formatINR(amount) {
    return `₹${Number(amount).toLocaleString("en-IN")}`;
  }

  function loadCart() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }

  function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 2800);
  }

  // Bespoke SVG Illustration generator per treat type
  function getProductSVG(item) {
    const [c1, c2, c3] = item.colors;
    if (item.type === "cone") {
      return `
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M40 58H80L60 108L40 58Z" fill="#D97706" stroke="#78350F" stroke-width="2.5" stroke-linejoin="round"/>
          <path d="M46 67H74M51 79H69M55 91H65" stroke="#FDE68A" stroke-width="2" stroke-linecap="round"/>
          <circle cx="48" cy="50" r="16" fill="${c1}" stroke="#28110B" stroke-width="2"/>
          <circle cx="72" cy="50" r="16" fill="${c2}" stroke="#28110B" stroke-width="2"/>
          <circle cx="60" cy="36" r="18" fill="${c1}" stroke="#28110B" stroke-width="2"/>
          <path d="M52 25C57 22 65 23 68 29" stroke="${c3}" stroke-width="3.2" stroke-linecap="round"/>
          <circle cx="60" cy="18" r="4" fill="#D81B60"/>
        </svg>`;
    }
    if (item.type === "lolly") {
      return `
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="54" y="76" width="12" height="32" rx="6" fill="#FDE68A" stroke="#78350F" stroke-width="2.2"/>
          <rect x="37" y="18" width="46" height="64" rx="23" fill="${c1}" stroke="#28110B" stroke-width="2.5"/>
          <rect x="44" y="25" width="32" height="48" rx="16" fill="${c2}" fill-opacity="0.45"/>
          <path d="M47 32C47 28 50 25 54 25" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round"/>
          <circle cx="68" cy="40" r="3" fill="${c3}"/>
          <circle cx="54" cy="56" r="2.5" fill="#FFFFFF"/>
        </svg>`;
    }
    if (item.type === "matka") {
      return `
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="60" cy="42" rx="28" ry="14" fill="${c1}" stroke="#28110B" stroke-width="2.2"/>
          <path d="M31 48C28 74 40 98 60 98C80 98 92 74 89 48H31Z" fill="${c2}" stroke="#28110B" stroke-width="2.5"/>
          <ellipse cx="60" cy="48" rx="30" ry="7" fill="#EA580C" stroke="#28110B" stroke-width="2"/>
          <circle cx="52" cy="39" r="3" fill="#16A34A"/>
          <circle cx="67" cy="41" r="2.8" fill="#D81B60"/>
          <circle cx="60" cy="34" r="3" fill="${c3}"/>
        </svg>`;
    }
    if (item.type === "tub") {
      return `
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M26 46H94L85 96C84 100 80 103 76 103H44C40 103 36 100 35 96L26 46Z" fill="${c1}" stroke="#28110B" stroke-width="2.5"/>
          <rect x="22" y="34" width="76" height="14" rx="7" fill="${c2}" stroke="#28110B" stroke-width="2.5"/>
          <circle cx="60" cy="72" r="15" fill="${c3}" stroke="#28110B" stroke-width="2"/>
          <path d="M54 72L59 77L68 67" stroke="#28110B" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>`;
    }
    if (item.type === "combo") {
      return `
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="22" y="48" width="76" height="52" rx="12" fill="#FFF8EB" stroke="#28110B" stroke-width="2.5"/>
          <path d="M22 64H98" stroke="#D81B60" stroke-width="6"/>
          <circle cx="42" cy="36" r="14" fill="${c1}" stroke="#28110B" stroke-width="2"/>
          <circle cx="62" cy="30" r="15" fill="${c2}" stroke="#28110B" stroke-width="2"/>
          <circle cx="80" cy="38" r="13" fill="${c3}" stroke="#28110B" stroke-width="2"/>
          <text x="60" y="88" text-anchor="middle" font-family="Fraunces, serif" font-weight="800" font-size="16" fill="#28110B">5×₹10</text>
        </svg>`;
    }
    // Cup default
    return `
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="48" cy="48" r="16" fill="${c1}" stroke="#28110B" stroke-width="2"/>
        <circle cx="72" cy="48" r="16" fill="${c2}" stroke="#28110B" stroke-width="2"/>
        <circle cx="60" cy="36" r="17" fill="${c1}" stroke="#28110B" stroke-width="2"/>
        <path d="M32 58H88L79 98C78 102 74 104 70 104H50C46 104 42 102 41 98L32 58Z" fill="#D81B60" stroke="#28110B" stroke-width="2.5"/>
        <circle cx="60" cy="24" r="3.5" fill="${c3}"/>
        <circle cx="52" cy="34" r="2.2" fill="#16A34A"/>
        <circle cx="68" cy="38" r="2.2" fill="#FFFFFF"/>
      </svg>`;
  }

  // ---------- PRODUCT GRID RENDERING ----------
  function getFilteredProducts() {
    const query = searchQuery.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      const matchesCat = activeCategory === "all" || p.categories.includes(activeCategory);
      const matchesSearch =
        !query ||
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        String(p.price).includes(query);
      return matchesCat && matchesSearch;
    });

    if (sortMode === "price-asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortMode === "price-desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }

  function renderProducts() {
    const items = getFilteredProducts();
    if (!items.length) {
      productGrid.innerHTML = `
        <div class="empty-state">
          <h3>No scoops matched “${escapeHTML(searchQuery)}”</h3>
          <p style="margin: 0.4rem 0 1rem; color: var(--muted);">Try searching for “₹10”, “Mango”, “Kulfi”, or reset filters.</p>
          <button type="button" class="btn-primary-indian" id="resetFilterBtn">Show All Flavors (₹10+)</button>
        </div>`;
      const resetBtn = document.getElementById("resetFilterBtn");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          setCategory("all");
          flavorSearch.value = "";
          searchQuery = "";
          renderProducts();
        });
      }
      return;
    }

    productGrid.innerHTML = items
      .map((item) => {
        const qty = cart[item.id] || 0;
        const actionHTML =
          qty > 0
            ? `<div class="qty-stepper" aria-label="Quantity controls for ${escapeHTML(item.name)}">
                 <button type="button" data-qty-delta="-1" data-id="${item.id}" aria-label="Decrease quantity">−</button>
                 <span>${qty}</span>
                 <button type="button" data-qty-delta="1" data-id="${item.id}" aria-label="Increase quantity">+</button>
               </div>`
            : `<button type="button" class="add-btn" data-add-id="${item.id}">+ Add</button>`;

        return `
          <article class="product-card ${item.isTen ? "product-card--ten" : ""}">
            <div>
              <div class="product-art" style="background:${item.bg}" data-quick-view="${item.id}" title="Click for flavor details">
                <span class="product-badge ${item.isTen ? "product-badge--ten" : ""}">${item.badge}</span>
                <span class="veg-dot" title="100% Pure Vegetarian"></span>
                ${getProductSVG(item)}
              </div>
              <div class="product-info">
                <h3>${escapeHTML(item.name)}</h3>
                <p>${escapeHTML(item.description)}</p>
              </div>
            </div>
            <div class="product-footer">
              <div class="price-stack">
                <span class="price-current">${formatINR(item.price)}</span>
                <span class="price-unit">${escapeHTML(item.unit)}</span>
              </div>
              ${actionHTML}
            </div>
          </article>
        `;
      })
      .join("");
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ---------- CART LOGIC ----------
  function addToCart(id, amount = 1) {
    const product = PRODUCTS.find((p) => p.id === id);
    if (!product) return;
    cart[id] = (cart[id] || 0) + amount;
    if (cart[id] <= 0) delete cart[id];
    saveCart();
    renderProducts();
    renderCart();
    if (amount > 0) {
      showToast(`Added ${product.name} (${formatINR(product.price)}) to bag!`);
    }
  }

  function calculateTotals() {
    let count = 0;
    let subtotal = 0;
    const entries = Object.entries(cart)
      .map(([id, qty]) => {
        const product = PRODUCTS.find((p) => p.id === id);
        if (!product || qty <= 0) return null;
        count += qty;
        subtotal += product.price * qty;
        return { product, qty, lineTotal: product.price * qty };
      })
      .filter(Boolean);

    const discount = couponApplied ? Math.round(subtotal * 0.1) : 0;
    const afterDiscount = Math.max(0, subtotal - discount);
    const deliveryFee =
      entries.length === 0 ? 0 : afterDiscount >= FREE_DELIVERY_THRESHOLD ? 0 : STANDARD_DELIVERY_FEE;
    const grandTotal = afterDiscount + deliveryFee;

    return { entries, count, subtotal, discount, deliveryFee, grandTotal };
  }

  function renderCart() {
    const { entries, count, subtotal, discount, deliveryFee, grandTotal } = calculateTotals();

    cartCountBadge.textContent = count;
    headerSubtotal.textContent = formatINR(subtotal);
    if (mobileCartCount) mobileCartCount.textContent = count;
    if (mobileCartTotal) mobileCartTotal.textContent = formatINR(subtotal);
    cartSubtotalEl.textContent = formatINR(subtotal);

    if (couponApplied && discount > 0) {
      discountRow.hidden = false;
      cartDiscountEl.textContent = `-${formatINR(discount)}`;
    } else {
      discountRow.hidden = true;
    }

    cartDeliveryFeeEl.textContent =
      entries.length === 0 ? "₹0" : deliveryFee === 0 ? "FREE" : formatINR(deliveryFee);
    cartGrandTotalEl.textContent = formatINR(grandTotal);
    proceedCheckoutBtn.disabled = entries.length === 0;

    // Free delivery progress bar
    const progressPct = Math.min(100, Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100));
    deliveryProgressFill.style.width = `${progressPct}%`;
    if (subtotal >= FREE_DELIVERY_THRESHOLD) {
      deliveryProgressText.innerHTML = `🎉 Yay! You unlocked <strong>FREE chilled delivery</strong>!`;
    } else {
      const remaining = FREE_DELIVERY_THRESHOLD - subtotal;
      deliveryProgressText.innerHTML = `Add <strong>${formatINR(remaining)}</strong> more for FREE chilled delivery!`;
    }

    if (!entries.length) {
      cartItemsContainer.innerHTML = `
        <div class="cart-empty">
          <span>🍦</span>
          <h4>Your Rama Scoop Bag is empty</h4>
          <p style="font-size:0.86rem; margin-top:0.3rem;">Start with our iconic ₹10 Chhotu Vanilla Cone!</p>
          <button type="button" class="btn-primary-indian" style="margin-top:1rem;" id="quickAddEmptyBtn">
            Add ₹10 Chhotu Cone
          </button>
        </div>`;
      const quickEmptyBtn = document.getElementById("quickAddEmptyBtn");
      if (quickEmptyBtn) {
        quickEmptyBtn.addEventListener("click", () => addToCart("chhotu-vanilla-cone", 1));
      }
      return;
    }

    cartItemsContainer.innerHTML = entries
      .map(
        ({ product, qty, lineTotal }) => `
        <div class="cart-item">
          <div class="cart-item__meta">
            <h4>${escapeHTML(product.name)}</h4>
            <span>${formatINR(product.price)} × ${qty}</span>
          </div>
          <div class="cart-item__right">
            <strong>${formatINR(lineTotal)}</strong>
            <div class="qty-stepper">
              <button type="button" data-qty-delta="-1" data-id="${product.id}" aria-label="Remove one">−</button>
              <span>${qty}</span>
              <button type="button" data-qty-delta="1" data-id="${product.id}" aria-label="Add one">+</button>
            </div>
          </div>
        </div>`
      )
      .join("");
  }

  function openCart() {
    cartDrawer.classList.add("is-open");
    cartBackdrop.classList.add("is-open");
    cartDrawer.setAttribute("aria-hidden", "false");
  }

  function closeCart() {
    cartDrawer.classList.remove("is-open");
    cartBackdrop.classList.remove("is-open");
    cartDrawer.setAttribute("aria-hidden", "true");
  }

  // ---------- MODALS ----------
  function openModal(html) {
    modalBody.innerHTML = html;
    modalBackdrop.classList.add("is-open");
    modalBackdrop.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    modalBackdrop.classList.remove("is-open");
    modalBackdrop.setAttribute("aria-hidden", "true");
  }

  function openQuickView(id) {
    const item = PRODUCTS.find((p) => p.id === id);
    if (!item) return;
    openModal(`
      <div style="display:grid; gap:1rem;">
        <div class="product-art" style="background:${item.bg}; height:210px; margin-bottom:0;">
          <span class="product-badge ${item.isTen ? "product-badge--ten" : ""}">${item.badge}</span>
          ${getProductSVG(item)}
        </div>
        <div>
          <h2 id="modalTitle" style="font-family:var(--font-display); font-size:1.65rem;">${escapeHTML(item.name)}</h2>
          <p style="color:var(--gulab); font-weight:800; font-size:1.35rem; margin:0.25rem 0 0.6rem;">${formatINR(item.price)} <small style="font-size:0.8rem; color:var(--muted); font-weight:600;">(${escapeHTML(item.unit)})</small></p>
          <p style="color:var(--muted); margin-bottom:0.8rem;">${escapeHTML(item.description)}</p>
          <p style="font-size:0.84rem; background:#fff; padding:0.75rem; border-radius:12px; border:1px solid var(--border);">
            <strong>Crafted With:</strong> ${escapeHTML(item.ingredients)}
          </p>
        </div>
        <button type="button" class="btn-primary-indian btn-full" id="modalAddBtn">
          Add to Bag • ${formatINR(item.price)}
        </button>
      </div>
    `);
    document.getElementById("modalAddBtn").addEventListener("click", () => {
      addToCart(item.id, 1);
      closeModal();
      openCart();
    });
  }

  function openCheckoutModal() {
    const { count, grandTotal } = calculateTotals();
    openModal(`
      <h2 id="modalTitle" style="font-family:var(--font-display); font-size:1.6rem;">Complete Your Rama Order</h2>
      <p style="color:var(--muted); font-size:0.9rem; margin-top:0.25rem;">
        ${count} treat(s) • Total Payable: <strong style="color:var(--ink);">${formatINR(grandTotal)}</strong>
      </p>
      <form class="modal-form" id="checkoutForm">
        <label>
          Full Name
          <input type="text" required placeholder="e.g. Aarav Verma" />
        </label>
        <label>
          Mobile Number (+91)
          <input type="tel" required pattern="[0-9+\\s-]{10,15}" placeholder="98765 43210" />
        </label>
        <label>
          Delivery Address &amp; Landmark
          <textarea rows="2" required placeholder="Flat 402, Marigold Residency, MI Road, Jaipur"></textarea>
        </label>
        <label>
          Payment Method (INR)
          <select required>
            <option value="upi">UPI (GPay / PhonePe / Paytm) — Instant</option>
            <option value="cod">Cash on Chilled Delivery</option>
            <option value="card">Debit / Credit Card</option>
          </select>
        </label>
        <button type="submit" class="btn-primary-indian btn-full">
          Place Order • ${formatINR(grandTotal)}
        </button>
      </form>
    `);

    document.getElementById("checkoutForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const orderId = "RAMA-" + Math.floor(100000 + Math.random() * 900000);
      cart = {};
      couponApplied = false;
      saveCart();
      renderProducts();
      renderCart();
      closeCart();
      openModal(`
        <div style="text-align:center; padding:1rem 0;">
          <div style="font-size:3.2rem; margin-bottom:0.5rem;">🎉🍨</div>
          <h2 id="modalTitle" style="font-family:var(--font-display); font-size:1.75rem; color:var(--pistachio);">Order Confirmed!</h2>
          <p style="color:var(--muted); margin:0.5rem 0 1rem;">
            Order <strong>#${orderId}</strong> is being packed with dry ice at your nearest Rama parlor. Arriving in ~20 mins!
          </p>
          <button type="button" class="btn-primary-indian" id="doneOrderBtn">Back to Scoops</button>
        </div>
      `);
      document.getElementById("doneOrderBtn").addEventListener("click", closeModal);
    });
  }

  function openEventCartModal() {
    openModal(`
      <h2 id="modalTitle" style="font-family:var(--font-display); font-size:1.6rem;">Book a Live Rama Party Cart</h2>
      <p style="color:var(--muted); font-size:0.9rem; margin-top:0.25rem;">
        Starting at <strong>₹1,999</strong> for 50 guests (includes Matka Kulfis &amp; ₹10 Chhotu Cones).
      </p>
      <form class="modal-form" id="eventCartForm">
        <label>
          Your Name
          <input type="text" required placeholder="e.g. Meera Joshi" />
        </label>
        <label>
          City &amp; Event Date
          <input type="text" required placeholder="Pune • 18 Dec 2026" />
        </label>
        <label>
          Estimated Guests
          <select>
            <option>30 – 50 Guests (₹1,999)</option>
            <option>50 – 120 Guests (₹3,999)</option>
            <option>120+ Shaadi / Corporate Mela (Custom Quote)</option>
          </select>
        </label>
        <button type="submit" class="btn-primary-indian btn-full">Request Callback</button>
      </form>
    `);
    document.getElementById("eventCartForm").addEventListener("submit", (e) => {
      e.preventDefault();
      closeModal();
      showToast("✨ Event Cart request received! Our team will call within 2 hours.");
    });
  }

  // ---------- 1. HERO BANNER AUTO-SLIDER ----------
  function initHeroSlider() {
    const slides = Array.from(document.querySelectorAll(".hero-slide"));
    const dots = Array.from(document.querySelectorAll(".hero-dot"));
    const prevBtn = document.getElementById("heroPrev");
    const nextBtn = document.getElementById("heroNext");
    const slider = document.getElementById("heroSlider");
    const progressBar = document.getElementById("heroProgressBar");
    let current = 0;
    const DURATION = 5500;
    let timer = null;

    function resetProgressBar() {
      progressBar.style.transition = "none";
      progressBar.style.width = "0%";
      void progressBar.offsetWidth;
      progressBar.style.transition = `width ${DURATION}ms linear`;
      progressBar.style.width = "100%";
    }

    function goTo(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle("is-active", i === current));
      dots.forEach((d, i) => d.classList.toggle("is-active", i === current));
      resetProgressBar();
    }

    function startAuto() {
      stopAuto();
      resetProgressBar();
      timer = setInterval(() => goTo(current + 1), DURATION);
    }

    function stopAuto() {
      if (timer) clearInterval(timer);
      timer = null;
    }

    prevBtn.addEventListener("click", () => {
      goTo(current - 1);
      startAuto();
    });
    nextBtn.addEventListener("click", () => {
      goTo(current + 1);
      startAuto();
    });
    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        goTo(Number(dot.dataset.goto));
        startAuto();
      });
    });

    slider.addEventListener("mouseenter", stopAuto);
    slider.addEventListener("mouseleave", startAuto);

    // Touch swipe support
    let touchStartX = 0;
    slider.addEventListener("touchstart", (e) => {
      touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });
    slider.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 45) {
        goTo(dx < 0 ? current + 1 : current - 1);
        startAuto();
      }
    }, { passive: true });

    startAuto();
  }

  // ---------- 2. HORIZONTAL MOOD SCROLLER ----------
  function initMoodScroller() {
    const scroller = document.getElementById("moodScroller");
    const leftBtn = document.getElementById("moodScrollLeft");
    const rightBtn = document.getElementById("moodScrollRight");
    const thumb = document.getElementById("moodScrollThumb");

    function updateThumb() {
      const maxScroll = scroller.scrollWidth - scroller.clientWidth;
      if (maxScroll <= 0) return;
      const ratio = scroller.scrollLeft / maxScroll;
      const trackTravel = 230; // percentage travel for 30% width thumb
      thumb.style.transform = `translateX(${ratio * trackTravel}%)`;
    }

    leftBtn.addEventListener("click", () => scroller.scrollBy({ left: -280, behavior: "smooth" }));
    rightBtn.addEventListener("click", () => scroller.scrollBy({ left: 280, behavior: "smooth" }));
    scroller.addEventListener("scroll", updateThumb, { passive: true });

    // Drag to scroll on desktop
    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;
    let dragged = false;

    scroller.addEventListener("mousedown", (e) => {
      isDown = true;
      dragged = false;
      startX = e.pageX - scroller.offsetLeft;
      scrollLeft = scroller.scrollLeft;
    });
    window.addEventListener("mouseup", () => {
      isDown = false;
    });
    scroller.addEventListener("mousemove", (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - scroller.offsetLeft;
      const walk = (x - startX) * 1.4;
      if (Math.abs(walk) > 6) dragged = true;
      scroller.scrollLeft = scrollLeft - walk;
    });

    scroller.querySelectorAll("[data-mood-filter]").forEach((card) => {
      card.addEventListener("click", () => {
        if (dragged) return;
        setCategory(card.dataset.moodFilter);
        document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  // ---------- 3. MOMENTS TESTIMONIAL SLIDER ----------
  function initMomentsSlider() {
    const viewport = document.getElementById("momentsViewport");
    const track = document.getElementById("momentsTrack");
    const cards = Array.from(track.children);
    const prevBtn = document.getElementById("momentsPrev");
    const nextBtn = document.getElementById("momentsNext");
    const dotsWrap = document.getElementById("momentsDots");
    let pageIndex = 0;

    function getPerView() {
      if (window.innerWidth <= 580) return 1;
      if (window.innerWidth <= 1080) return 2;
      return 3;
    }

    function getMaxIndex() {
      return Math.max(0, cards.length - getPerView());
    }

    function renderDots() {
      const max = getMaxIndex();
      dotsWrap.innerHTML = "";
      for (let i = 0; i <= max; i++) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `moments-dot ${i === pageIndex ? "is-active" : ""}`;
        btn.setAttribute("aria-label", `Review slide ${i + 1}`);
        btn.addEventListener("click", () => updateSlider(i));
        dotsWrap.appendChild(btn);
      }
    }

    function updateSlider(index) {
      const max = getMaxIndex();
      pageIndex = Math.max(0, Math.min(index, max));
      const cardWidth = cards[0].getBoundingClientRect().width;
      const gap = parseFloat(getComputedStyle(track).gap) || 20;
      track.style.transform = `translateX(-${pageIndex * (cardWidth + gap)}px)`;
      renderDots();
    }

    prevBtn.addEventListener("click", () => updateSlider(pageIndex - 1));
    nextBtn.addEventListener("click", () => updateSlider(pageIndex >= getMaxIndex() ? 0 : pageIndex + 1));
    window.addEventListener("resize", () => updateSlider(pageIndex));

    // Touch swipe support on mobile
    let touchStartX = 0;
    viewport.addEventListener("touchstart", (e) => {
      touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });
    viewport.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 40) {
        updateSlider(dx < 0 ? (pageIndex >= getMaxIndex() ? 0 : pageIndex + 1) : pageIndex - 1);
      }
    }, { passive: true });

    updateSlider(0);
  }

  function setCategory(cat) {
    activeCategory = cat;
    categoryFilters.querySelectorAll(".filter-pill").forEach((pill) => {
      pill.classList.toggle("is-active", pill.dataset.category === cat);
    });
    renderProducts();
  }

  // ---------- EVENT BINDINGS ----------
  function bindEvents() {
    // Sticky header shadow
    const siteHeader = document.getElementById("siteHeader");
    window.addEventListener(
      "scroll",
      () => {
        siteHeader.classList.toggle("is-scrolled", window.scrollY > 12);
      },
      { passive: true }
    );

    // Mobile menu
    const mobileBtn = document.getElementById("mobileMenuBtn");
    const mainNav = document.getElementById("mainNav");
    function closeMobileNav() {
      mainNav.classList.remove("is-open");
      mobileBtn.setAttribute("aria-expanded", "false");
    }
    mobileBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = mainNav.classList.toggle("is-open");
      mobileBtn.setAttribute("aria-expanded", String(open));
    });
    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMobileNav);
    });
    document.addEventListener("click", (e) => {
      if (mainNav.classList.contains("is-open") && !mainNav.contains(e.target) && e.target !== mobileBtn) {
        closeMobileNav();
      }
    });

    // Category filter clicks
    categoryFilters.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-category]");
      if (!btn) return;
      setCategory(btn.dataset.category);
    });

    // Jump links that set filter
    document.querySelectorAll("[data-filter-jump]").forEach((el) => {
      el.addEventListener("click", () => {
        setCategory(el.dataset.filterJump);
      });
    });

    flavorSearch.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderProducts();
    });

    sortSelect.addEventListener("change", (e) => {
      sortMode = e.target.value;
      renderProducts();
    });

    // Product grid & cart click delegation
    document.addEventListener("click", (e) => {
      const addBtn = e.target.closest("[data-add-id]");
      if (addBtn) {
        addToCart(addBtn.dataset.addId, 1);
        return;
      }

      const qtyBtn = e.target.closest("[data-qty-delta]");
      if (qtyBtn) {
        addToCart(qtyBtn.dataset.id, Number(qtyBtn.dataset.qtyDelta));
        return;
      }

      const quickView = e.target.closest("[data-quick-view]");
      if (quickView) {
        openQuickView(quickView.dataset.quickView);
        return;
      }

      const copyBtn = e.target.closest("[data-copy-code]");
      if (copyBtn) {
        const code = copyBtn.dataset.copyCode;
        if (navigator.clipboard) {
          navigator.clipboard.writeText(code).catch(() => {});
        }
        couponInput.value = code;
        couponApplied = true;
        renderCart();
        showToast(`🎉 Coupon ${code} copied & applied (10% OFF)!`);
      }
    });

    // Quick action buttons
    document.getElementById("scrollToTenBtn").addEventListener("click", () => {
      setCategory("ten");
      document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
    });

    if (mobileTenBtn) {
      mobileTenBtn.addEventListener("click", () => {
        setCategory("ten");
        document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
      });
    }

    if (mobileCartBtn) {
      mobileCartBtn.addEventListener("click", openCart);
    }

    document.getElementById("addFirstTenTreatBtn").addEventListener("click", () => {
      addToCart("chhotu-vanilla-cone", 1);
      openCart();
    });

    document.getElementById("addKidsSmileHeroBtn").addEventListener("click", () => {
      addToCart("kids-smile-pack", 1);
      openCart();
    });

    document.getElementById("addKidsComboBtn").addEventListener("click", () => {
      addToCart("kids-smile-pack", 1);
      openCart();
    });

    document.getElementById("bookCartBtn").addEventListener("click", openEventCartModal);

    // Cart Drawer toggles
    openCartBtn.addEventListener("click", openCart);
    closeCartBtn.addEventListener("click", closeCart);
    cartBackdrop.addEventListener("click", closeCart);

    applyCouponBtn.addEventListener("click", () => {
      const code = couponInput.value.trim().toUpperCase();
      if (code === "RAMA10") {
        couponApplied = true;
        renderCart();
        showToast("🎉 RAMA10 applied! 10% off your scoops.");
      } else {
        showToast("Try coupon code RAMA10 for 10% off!");
      }
    });

    proceedCheckoutBtn.addEventListener("click", openCheckoutModal);
    closeModalBtn.addEventListener("click", closeModal);
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeModal();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeCart();
        closeModal();
      }
    });

    document.getElementById("newsletterForm").addEventListener("submit", (e) => {
      e.preventDefault();
      e.target.reset();
      showToast("🍦 Welcome to Rama Club! Watch out for ₹10 flash drops.");
    });
  }

  // Initialize
  renderProducts();
  renderCart();
  initHeroSlider();
  initMoodScroller();
  initMomentsSlider();
  bindEvents();
})();
