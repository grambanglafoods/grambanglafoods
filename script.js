(function () {
  var firebaseConfig = {
    apiKey: "AIzaSyCQhllTW2lHZh6oMHC22Jyzw5ZTUUKL1VA",
    authDomain: "grambanglafoods-42156.firebaseapp.com",
    projectId: "grambanglafoods-42156",
    storageBucket: "grambanglafoods-42156.firebasestorage.app",
    messagingSenderId: "2936943077",
    appId: "1:2936943077:web:896f73d34bbbe8e4faff0c",
    measurementId: "G-T3C7SHY1H2"
  };

  var ADMIN_EMAIL = "mdsazedulhaque2030@gmail.com";

  // Fixed Site Settings (No public settings editing)
  var FIXED_SETTINGS = {
    notice: "🌿 ১০০% প্রাকৃতিক পণ্য | সরাসরি সাপাহার, নওগাঁ থেকে সরবরাহকৃত",
    deliveryFee: 0,
    phone1: "+880 1799-013270",
    phone2: "+880 1799-069636",
    phone3: "+880 1774-093163",
    email: "mdsazedulhaque2030@gmail.com",
    founder: "SAD",
    theme: "light"
  };

  var KEYS = {
    products: "gbf_products_v7",
    orders: "gbf_orders_v7",
    users: "gbf_users_v6",
    currentUser: "gbf_user_v6",
    theme: "gbf_theme_v1",
    lastSeenOrderTs: "gbf_last_seen_order_ts"
  };

  var defaultProducts = [
    { id: "p1", name: "সাপাহারের খাঁটি সরিষা তেল", category: "সরিষা তেল", price: 220, unit: "১ লিটার", createdAt: 1700000008 },
    { id: "p2", name: "প্রিমিয়াম নাজিরশাইল চাউল", category: "চাউল", price: 85, unit: "১ কেজি", createdAt: 1700000007 },
    { id: "p3", name: "সাপাহার খাঁটি আম", category: "আম", price: 180, unit: "১ কেজি", createdAt: 1700000006 },
    { id: "p4", name: "খাঁটি খেজুর গুড় ও খেজুর", category: "খেজুর", price: 320, unit: "১ কেজি", createdAt: 1700000005 },
    { id: "p5", name: "দেশি মানসম্মত গম", category: "গম", price: 55, unit: "১ কেজি", createdAt: 1700000004 },
    { id: "p6", name: "সোনালী ভুট্টা", category: "ভুট্টা", price: 48, unit: "১ কেজি", createdAt: 1700000003 },
    { id: "p7", name: "মৌসুমি লিচু", category: "লিচু", price: 260, unit: "১০০ পিস", createdAt: 1700000002 },
    { id: "p8", name: "টক-মিষ্টি বরই", category: "বরই", price: 90, unit: "১ কেজি", createdAt: 1700000001 }
  ];

  var CATEGORY_ICONS = {
    "সব": "🧺",
    "চাউল": "🍚",
    "গম": "🌾",
    "ভুট্টা": "🌽",
    "সরিষা তেল": "🫙",
    "আম": "🥭",
    "লিচু": "🍒",
    "বরই": "🍏",
    "খেজুর": "🌴"
  };

  function readStore(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  var savedTheme = localStorage.getItem(KEYS.theme) || FIXED_SETTINGS.theme;
  var products = readStore(KEYS.products, null) || defaultProducts.slice();
  var orders = readStore(KEYS.orders, []);
  var users = readStore(KEYS.users, []);
  var currentUser = readStore(KEYS.currentUser, null);
  var lastSeenOrderTs = Number(localStorage.getItem(KEYS.lastSeenOrderTs) || 0);
  var initialOrderSnapshotLoaded = false;

  var cart = [];
  var selectedCategory = "সব";
  var searchText = "";
  var db = null;
  var auth = null;

  var statusEl =
document.getElementById("dbStatus");
  var leftMenu = document.getElementById("leftMenu");
  var rightMenu = document.getElementById("rightMenu");

  function isAdminUser() {
    if (!currentUser) return false;
    var email = String(currentUser.email || currentUser.contact || "").trim().toLowerCase();
    return email === ADMIN_EMAIL.toLowerCase();
  }

  function saveLocal() {
    try {
      localStorage.setItem(KEYS.products, JSON.stringify(products));
      localStorage.setItem(KEYS.orders, JSON.stringify(orders));
      localStorage.setItem(KEYS.users, JSON.stringify(users));
      localStorage.setItem(KEYS.currentUser, JSON.stringify(currentUser));
      localStorage.setItem(KEYS.theme, savedTheme);
      localStorage.setItem(KEYS.lastSeenOrderTs, String(lastSeenOrderTs));
    } catch (e) {}
  }

  function cleanTel(phone) {
    return "+" + String(phone || "").replace(/[^\d]/g, "");
  }

  function cleanWaNumber(phone) {
    var digits = String(phone || "").replace(/[^\d]/g, "");
    if (digits.indexOf("880") === 0) return digits;
    if (digits.indexOf("0") === 0) return "880" + digits.slice(1);
    return digits || "8801799013270";
  }

  function applyTheme() {
    var theme = savedTheme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", theme);
    document.getElementById("themeToggleBtn").textContent = theme === "dark" ? "☀️" : "🌙";
  }

  function applyFixedSettingsToUI() {
    applyTheme();
    document.getElementById("topStrip").textContent = FIXED_SETTINGS.notice;
    document.getElementById("contact1").textContent = FIXED_SETTINGS.phone1;
    document.getElementById("contact2").textContent = FIXED_SETTINGS.phone2;
    document.getElementById("contact3").textContent = FIXED_SETTINGS.phone3;
    document.getElementById("founderEmail").textContent = FIXED_SETTINGS.email;
    document.getElementById("footerFounder").textContent = FIXED_SETTINGS.founder;
    document.getElementById("year").textContent = new Date().getFullYear();

    var tel1 = cleanTel(FIXED_SETTINGS.phone1);
    var tel2 =
cleanTel(FIXED_SETTINGS.phone2);
    var tel3 = cleanTel(FIXED_SETTINGS.phone3);

    document.getElementById("hotlineLink1").href = "tel:" + tel1;
    document.getElementById("hotlineLink1").textContent = "📞 " + FIXED_SETTINGS.phone1.replace(/^\+880\s*/, "");
    document.getElementById("hotlineLink2").href = "tel:" + tel2;
    document.getElementById("hotlineLink2").textContent = "📞 " + FIXED_SETTINGS.phone2.replace(/^\+880\s*/, "");
    document.getElementById("hotlineLink3").href = "tel:" + tel3;
    document.getElementById("hotlineLink3").textContent = "📞 " + FIXED_SETTINGS.phone3.replace(/^\+880\s*/, "");
    document.getElementById("bottomCallLink").href = "tel:" + tel1;
  }

  function esc(str) {
    return String(str || "").replace(/[&<>"']/g, function (m) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m];
    });
  }

  function closeMenus() {
    leftMenu.classList.remove("open");
    rightMenu.classList.remove("open");
  }

  function navigateTo(tabName, shouldScroll) {
    if (tabName === "admin" && !isAdminUser()) {
      tabName = "account";
    }

    var panels = document.querySelectorAll(".panel");
    for (var j = 0; j < panels.length; j++) {
      panels[j].classList.toggle("active", panels[j].id === "tab-" + tabName);
    }

    var bottomItems = document.querySelectorAll(".bottom-item[data-go]");
    for (var k = 0; k < bottomItems.length; k++) {
      bottomItems[k].classList.toggle("active", bottomItems[k].getAttribute("data-go") === tabName);
    }

    closeMenus();

    if (tabName === "cart") {
      renderCart();
    } else if (tabName === "orders") {
      renderOrders();
    } else if (tabName === "admin") {
      updateAdminVisibility();
      renderAdminOrders();
      renderProducts();
    }

    if (shouldScroll) {
      var workspace = document.getElementById("mainWorkspace");
      if (workspace) {
        var topOffset = workspace.getBoundingClientRect().top + window.scrollY - 64;
        window.scrollTo({ top: Math.max(0, topOffset), behavior: "smooth" });
      }
    }
  }

  function updateAdminVisibility() {
    var adminMenuBtn = document.getElementById("adminMenuBtn");
    var deniedBox = document.getElementById("adminAccessDenied");
    var panelContent = document.getElementById("adminPanelContent");

    if (isAdminUser()) {
      adminMenuBtn.style.display = "flex";
      deniedBox.style.display = "none";
      panelContent.style.display = "block";
    } else {
      adminMenuBtn.style.display = "none";
      deniedBox.style.display = "block";
      panelContent.style.display = "none";
    }
  }

  function updateUserUI() {
    var chip = document.getElementById("userChip");
    var box = document.getElementById("currentUserBox");
    var menuLogoutBtn = document.getElementById("menuLogoutBtn");

    if (currentUser) {
      var roleText = isAdminUser() ? " (অ্যাডমিন)" : "";
      chip.textContent = currentUser.name + roleText;
      menuLogoutBtn.style.display = "block";
      box.innerHTML =
        '<div><strong>লগইন আছেন:</strong> ' + esc(currentUser.name) + roleText + '</div>' +
        '<div><small class="order-meta">' + esc(currentUser.contact || currentUser.email || "") + '</small></div>' +
        '<button type="button" id="logoutBtn" class="btn-outline" style="margin-top:8px;">সাইন আউট</button>';
    } else {
      chip.textContent = "অতিথি";
      menuLogoutBtn.style.display = "none";
      box.innerHTML = '<div
class="helper-text">আপনি এখনো সাইন ইন করেননি। পণ্য দেখতে পারেন, তবে অর্ডার করতে সাইন আপ বা সাইন ইন করুন।</div>';
    }

    updateAdminVisibility();
    renderCart();
  }

  function renderProducts() {
    var el = document.getElementById("productList");
    var q = searchText.trim().toLowerCase();
    var heading = document.getElementById("productsHeading");
    heading.textContent = selectedCategory === "সব" ? "আমাদের পণ্যসমূহ" : "পণ্যসমূহ • " + selectedCategory;

    var filtered = products.filter(function (p) {
      var catOk = selectedCategory === "সব" || (p.category || "চাউল") === selectedCategory;
      var nameOk = !q || String(p.name || "").toLowerCase().indexOf(q) !== -1 || String(p.category || "").toLowerCase().indexOf(q) !== -1;
      return catOk && nameOk;
    });

    var waNum = cleanWaNumber(FIXED_SETTINGS.phone1);

    if (!filtered.length) {
      el.innerHTML = '<div class="card empty" style="grid-column:1/-1;">এই ক্যাটাগরি বা নামে কোনো পণ্য পাওয়া যায়নি।</div>';
    } else {
      el.innerHTML = filtered.map(function (p) {
        var cat = p.category || "চাউল";
        var emoji = CATEGORY_ICONS[cat] || "🌿";
        var msg = encodeURIComponent("আসসালামু আলাইকুম গ্রামবাংলা ফুডস, আমি '" + p.name + "' (" + (p.unit || "") + ", ৳" + Number(p.price || 0) + ") অর্ডার করতে চাই।");
        var waUrl = "https://wa.me/" + waNum + "?text=" + msg;

        return '<div class="product-card">' +
          '<div class="product-banner">' +
            '<span class="prod-emoji">' + emoji + '</span>' +
            '<span class="prod-cat-tag">' + esc(cat) + '</span>' +
          '</div>' +
          '<div class="product-body">' +
            '<h4 class="product-title">' + esc(p.name) + '</h4>' +
            '<div class="product-unit">' + esc(p.unit || "১ কেজি") + '</div>' +
            '<div class="product-price">৳' + Number(p.price || 0) + '</div>' +
            '<div class="action-stack">' +
              '<button type="button" class="btn-cart-action add-to-cart-btn" data-id="' + esc(p.id) + '">🛒 Add to Cart</button>' +
              '<button type="button" class="btn-buy-action buy-now-btn" data-id="' + esc(p.id) + '">Buy Now</button>' +
              '<a class="btn-wa-action" href="' + waUrl + '" target="_blank" rel="noopener noreferrer">💬 WhatsApp</a>' +
            '</div>' +
          '</div>' +
        '</div>';
      }).join("");
    }

    var adminEl = document.getElementById("adminProductList");
    if (!adminEl) return;
    if (!products.length) {
      adminEl.innerHTML = '<div class="empty">কোনো পণ্য নেই।</div>';
    } else {
      adminEl.innerHTML = products.map(function (p) {
        return '<div class="order-item order-row">' +
          '<div><strong>' + esc(p.name) + '</strong> — <span>৳' + Number(p.price || 0) + '</span>' +
          '<br/><small class="order-meta">' + esc(p.category || "") + ' • ' + esc(p.unit || "") + '</small></div>' +
          '<button type="button" class="btn-danger delete-product-btn" data-id="' + esc(p.id) + '">ডিলিট</button>' +
          '</div>';
      }).join("");
    }
  }

  function addProductToCart(prodId) {
    var prod = products.find(function (p) { return String(p.id) === String(prodId); });
    if (!prod) return false;
    var existing = cart.find(function (c) { return String(c.id) === String(prod.id); });
    if (existing) existing.qty += 1;
    else cart.push({ id: prod.id, name: prod.name, price: Number(prod.price), qty: 1 });
    renderCart();
    return true;
  }

  function renderCart() {
    var totalQty = 0;
    for (var i = 0; i < cart.length; i++) totalQty += cart[i].qty;
    document.getElementById("cartCount").textContent = totalQty;

    var noticeBox = document.getElementById("authRequiredNotice");
    var placeBtn = document.getElementById("placeOrderBtn");
    if (!currentUser) {
      noticeBox.style.display = "flex";
      placeBtn.textContent = "অর্ডার করতে আগে সাইন ইন করুন";
    } else {
      noticeBox.style.display = "none";
      placeBtn.textContent = "অর্ডার কনফার্ম করুন";
      var nameInput = document.getElementById("customerName");
      if (nameInput && !nameInput.value && currentUser.name) {
        nameInput.value = currentUser.name;
      }
    }

    var listEl = document.getElementById("cartItems");
    var subEl = document.getElementById("cartSubtotal");
    var delEl = document.getElementById("cartDelivery");
    var totalEl = document.getElementById("cartTotal");
    var fee = Number(FIXED_SETTINGS.deliveryFee || 0);

    if (!cart.length) {
      listEl.innerHTML = '<div class="empty">কার্ট খালি আছে।</div>';
      subEl.textContent = "সাবটোটাল: ৳0";
      delEl.textContent = "ডেলিভারি চার্জ: ৳" + fee;
      totalEl.textContent = "সর্বমোট: ৳0";
      return;
    }

    var subtotal = 0;
listEl.innerHTML = cart.map(function (item) {
      var sub = Number(item.price) * item.qty;
      subtotal += sub;
      return '<div class="order-item order-row">' +
        '<div><strong>' + esc(item.name) + '</strong><br/><small>৳' + Number(item.price) + ' × ' + item.qty + ' = ৳' + sub + '</small></div>' +
        '<button type="button" class="btn-outline remove-cart-btn" data-id="' + esc(item.id) + '">বাদ দিন</button>' +
        '</div>';
    }).join("");

    subEl.textContent = "সাবটোটাল: ৳" + subtotal;
    delEl.textContent = "ডেলিভারি চার্জ: ৳" + fee;
    totalEl.textContent = "সর্বমোট: ৳" + (subtotal + fee);
  }

  function formatOrderTime(ts) {
    if (!ts) return "";
    try {
      return new Date(Number(ts)).toLocaleString("bn-BD", { dateStyle: "medium", timeStyle: "short" });
    } catch (e) {
      return "";
    }
  }

  function getUnseenOrders() {
    return orders.filter(function (o) {
      return Number(o.createdAt || 0) > lastSeenOrderTs;
    });
  }

  function updateOrderAlerts() {
    var unseen = getUnseenOrders();
    var banner = document.getElementById("newOrderBanner");
    var summary = document.getElementById("newOrderSummaryText");
    var badge = document.getElementById("adminOrderBadge");
    var menuDot = document.getElementById("newOrderMenuBadge");

    if (badge) badge.textContent = String(orders.length);

    if (isAdminUser() && unseen.length > 0) {
      if (banner) banner.style.display = "flex";
      if (summary) {
        summary.textContent = " আপনার কাছে " + unseen.length + "টি নতুন অর্ডার এসেছে!";
      }
      if (menuDot) menuDot.style.display = "inline-block";
    } else {
      if (banner) banner.style.display = "none";
      if (menuDot) menuDot.style.display = "none";
    }
  }

  function renderOrders() {
    var el = document.getElementById("orderList");
    var visibleOrders = orders;

    if (!isAdminUser()) {
      if (!currentUser) {
        el.innerHTML = '<div class="empty">আপনার অর্ডার দেখতে অনুগ্রহ করে সাইন ইন করুন।</div>';
        return;
      }
      var uKey = String(currentUser.contact || currentUser.email || "").toLowerCase();
      visibleOrders = orders.filter(function (o) {
        return String(o.userContact || "").toLowerCase() === uKey;
      });
    }

    if (!visibleOrders.length) {
      el.innerHTML = '<div class="empty">এখনো কোনো অর্ডার আসেনি।</div>';
      return;
    }

    el.innerHTML = visibleOrders.map(function (o) {
      var itemsText = Array.isArray(o.items)
        ? o.items.map(function (i) { return i.name + " (" + i.qty + ")"; }).join(", ")
        : "";
      var statusLabel = o.status === "Completed" ? "✅ সম্পন্ন" : "🕒 পেন্ডিং";
      return '<div class="order-item">' +
        '<div class="order-row">' +
          '<strong>' + esc(o.customerName || "গ্রাহক") + ' — <span class="total-price" style="font-size:1rem;">৳' + Number(o.total || 0) + '</span></strong>' +
          '<span class="status-pill">' + statusLabel + '</span>' +
        '</div>' +
        '<small>ফোন: ' + esc(o.customerPhone || "-") + ' | ঠিকানা: ' + esc(o.customerAddress || "-") + '</small>' +
        (itemsText ? '<div><small class="order-meta">পণ্য: ' + esc(itemsText) + '</small></div>' : '') +
        (o.createdAt ? '<div><small class="order-meta">সময়: ' + esc(formatOrderTime(o.createdAt)) + '</small></div>' : '') +
        '</div>';
    }).join("");
  }

  function renderAdminOrders() {
    var el = document.getElementById("adminOrderList");
    if (!el) return;
    if (!isAdminUser()) {
      el.innerHTML = '<div class="empty">অ্যাডমিন হিসেবে লগইন করুন।</div>';
      return;
    }
    if (!orders.length) {
      el.innerHTML = '<div class="empty">এখনো কোনো কাস্টমার অর্ডার আসেনি।</div>';
      return;
    }

    el.innerHTML = orders.map(function (o) {
      var isNew = Number(o.createdAt || 0) > lastSeenOrderTs;
      var itemsText = Array.isArray(o.items)
        ? o.items.map(function (i) { return i.name + " × " + i.qty + " (৳" + (Number(i.price) * Number(i.qty)) + ")"; }).join(", ")
        : "";
      var isDone = o.status === "Completed";

      return '<div class="order-item ' + (isNew ? "new-order-highlight" : "") + '">' +
        '<div class="order-row">' +
          '<div>' +
            (isNew ? '<span class="new-badge">নতুন</span> ' : '') +
            '<strong>' + esc(o.customerName || "গ্রাহক") + '</strong> — ' +
            '<span class="total-price" style="font-size:1rem;">৳' + Number(o.total || 0) + '</span>' +
          '</div>' +
          '<button type="button" class="btn-outline toggle-order-status-btn" data-id="' + esc(o.id) + '" data-status="' + (isDone ? "Pending" : "Completed") + '">' +
            (isDone ? "✅ সম্পন্ন (Pending করুন)" : "🕒 পেন্ডিং (সম্পন্ন করুন)") +
          '</button>' +
        '</div>' +
        '<div><small>📞 ফোন: ' + esc(o.customerPhone || "-") + ' | 📍 ঠিকানা: ' + esc(o.customerAddress || "-") + '</small></div>' +
        (o.userContact ? '<div><small class="order-meta">অ্যাকাউন্ট: ' + esc(o.userContact) + '</small></div>' : '') +
        (itemsText ? '<div><small class="order-meta">🛒 পণ্য: ' + esc(itemsText) + '</small></div>' : '') +
        (o.createdAt ? '<div><small class="order-meta">🕒 সময়: ' + esc(formatOrderTime(o.createdAt)) + '</small></div>' : '') +
        '</div>';
    }).join("");
  }

  function performLogout() {
    currentUser = null;
    saveLocal();
    if (auth && auth.currentUser) {
      auth.signOut().catch(function () {});
    }
    updateUserUI();
    renderOrders();
    renderAdminOrders();
    updateOrderAlerts();
    navigateTo("home", false);
  }

  document.addEventListener("click", function (e) {
    var t = e.target;

    if (t.closest("#leftMenuBtn")) {
      rightMenu.classList.remove("open");
      leftMenu.classList.toggle("open");
      return;
    }

    if (t.closest("#rightMenuBtn")) {
      leftMenu.classList.remove("open");
      rightMenu.classList.toggle("open");
      return;
    }

    if (!t.closest(".side-dropdown")) {
      closeMenus();
    }

    if (t.closest("#themeToggleBtn")) {
savedTheme = savedTheme === "dark" ? "light" : "dark";
      saveLocal();
      applyTheme();
      return;
    }

    if (t.closest("#scrollFooterBtn")) {
      closeMenus();
      var footer = document.getElementById("siteFooter");
      if (footer) footer.scrollIntoView({ behavior: "smooth" });
      return;
    }

    if (t.closest("#resetCatBtn") || t.closest("#resetCatMenuBtn")) {
      selectedCategory = "সব";
      searchText = "";
      document.getElementById("searchInput").value = "";
      var allCat = document.querySelectorAll(".cat-card");
      for (var c = 0; c < allCat.length; c++) {
        allCat[c].classList.toggle("active", allCat[c].getAttribute("data-cat") === "সব");
      }
      navigateTo("home", false);
      renderProducts();
      return;
    }

    var goEl = t.closest("[data-go]");
    if (goEl) {
      if (goEl.tagName === "A") e.preventDefault();
      navigateTo(goEl.getAttribute("data-go"), true);
      return;
    }

    var catCard = t.closest(".cat-card");
    if (catCard) {
      selectedCategory = catCard.getAttribute("data-cat");
      var cards = document.querySelectorAll(".cat-card");
      for (var i = 0; i < cards.length; i++) {
        cards[i].classList.toggle("active", cards[i] === catCard);
      }
      renderProducts();
      var heading = document.getElementById("productsHeading");
      if (heading) {
        var y = heading.getBoundingClientRect().top + window.scrollY - 72;
        window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      }
      return;
    }

    var addBtn = t.closest(".add-to-cart-btn");
    if (addBtn) {
      if (addProductToCart(addBtn.getAttribute("data-id"))) {
        addBtn.textContent = "✓ Added";
        setTimeout(function () { addBtn.textContent = "🛒 Add to Cart"; }, 700);
      }
      return;
    }

    var buyBtn = t.closest(".buy-now-btn");
    if (buyBtn) {
      if (addProductToCart(buyBtn.getAttribute("data-id"))) {
        navigateTo("cart", true);
      }
      return;
    }

    var remBtn = t.closest(".remove-cart-btn");
    if (remBtn) {
      cart = cart.filter(function (c) { return String(c.id) !== String(remBtn.getAttribute("data-id")); });
      renderCart();
      return;
    }

    var delBtn = t.closest(".delete-product-btn");
    if (delBtn) {
      if (!isAdminUser()) {
        alert("শুধুমাত্র অ্যাডমিন পণ্য ডিলিট করতে পারবেন।");
        return;
      }
      var did = delBtn.getAttribute("data-id");
      if (!confirm("আপনি কি এই পণ্যটি ডিলিট করতে চান?")) return;
      products = products.filter(function (p) { return String(p.id) !== String(did); });
      saveLocal();
      renderProducts();
      if (db) {
        db.collection("products").doc(String(did)).delete().catch(function () {});
      }
      return;
    }

    var statusBtn = t.closest(".toggle-order-status-btn");
    if (statusBtn) {
      if (!isAdminUser()) return;
      var oid = statusBtn.getAttribute("data-id");
      var nextStatus = statusBtn.getAttribute("data-status") || "Completed";
      orders = orders.map(function (o) {
        if (String(o.id) === String(oid)) {
          o.status = nextStatus;
        }
        return o;
      });
      saveLocal();
      renderOrders();
      renderAdminOrders();
      if (db) {
        db.collection("orders").doc(String(oid)).update({ status: nextStatus }).catch(function () {});
      }
      return;
    }

    if (t.closest("#markOrdersSeenBtn")) {
      var maxTs = 0;
      for (var m = 0; m < orders.length; m++) {
        var ts = Number(orders[m].createdAt || 0);
        if (ts > maxTs) maxTs = ts;
      }
      lastSeenOrderTs = Math.max(Date.now(), maxTs);
      saveLocal();
      updateOrderAlerts();
      renderAdminOrders();
      return;
    }

    if (t.closest("#logoutBtn") || t.closest("#menuLogoutBtn")) {
      performLogout();
    }
  });

  document.getElementById("searchInput").addEventListener("input", function (e) {
    searchText = e.target.value;
    navigateTo("home", false);
    renderProducts();
  });

  document.getElementById("showSignupBtn").addEventListener("click", function () {
    document.getElementById("signupForm").style.display = "grid";
    document.getElementById("signinForm").style.display = "none";
    document.getElementById("showSignupBtn").className = "btn-primary";
    document.getElementById("showSigninBtn").className = "btn-outline";
  });

  document.getElementById("showSigninBtn").addEventListener("click", function () {
    document.getElementById("signupForm").style.display = "none";
    document.getElementById("signinForm").style.display = "grid";
    document.getElementById("showSignupBtn").className = "btn-outline";
    document.getElementById("showSigninBtn").className = "btn-accent";
  });

  document.getElementById("signupForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("signupName").value.trim();
    var contact = document.getElementById("signupContact").value.trim().toLowerCase();
    var password = document.getElementById("signupPassword").value;
    if (!name || !contact || !password) return;

    var exists = users.find(function (u) { return u.contact === contact; });
    if (exists) {
      alert("এই জিমেইল বা মোবাইল নম্বর দিয়ে ইতিমধ্যে অ্যাকাউন্ট আছে। সাইন ইন করুন।");
      document.getElementById("showSigninBtn").click();
      return;
    }

    var isEmail = contact.indexOf("@") !== -1;
    if (auth && isEmail) {
      auth.createUserWithEmailAndPassword(contact, password)
        .then(function (cred) {
          if (cred.user && cred.user.updateProfile) {
            cred.user.updateProfile({ displayName: name }).catch(function () {});
          }
          users.push({ name: name, contact: contact, email: contact });
          currentUser = { name: name, contact: contact, email: contact };
          saveLocal();
          updateUserUI();
          renderOrders();
          e.target.reset();
          alert("সাইন আপ সফল হয়েছে! এখন আপনি অর্ডার করতে পারবেন।");
          navigateTo("home", false);
        })
        .catch(function (err) {
          if (err && err.code === "auth/email-already-in-use") {
alert("এই ইমেইল দিয়ে ইতিমধ্যে অ্যাকাউন্ট আছে। সাইন ইন করুন।");
            document.getElementById("showSigninBtn").click();
          } else {
            users.push({ name: name, contact: contact, password: password });
            currentUser = { name: name, contact: contact };
            saveLocal();
            updateUserUI();
            renderOrders();
            e.target.reset();
            alert("সাইন আপ সফল হয়েছে!");
            navigateTo("home", false);
          }
        });
    } else {
      users.push({ name: name, contact: contact, password: password });
      currentUser = { name: name, contact: contact };
      saveLocal();
      updateUserUI();
      renderOrders();
      e.target.reset();
      alert("সাইন আপ সফল হয়েছে! এখন আপনি অর্ডার করতে পারবেন।");
      navigateTo("home", false);
    }
  });

  document.getElementById("signinForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var contact = document.getElementById("signinContact").value.trim().toLowerCase();
    var password = document.getElementById("signinPassword").value;
    var isEmail = contact.indexOf("@") !== -1;

    if (auth && isEmail) {
      auth.signInWithEmailAndPassword(contact, password)
        .then(function (cred) {
          var displayName = (cred.user && cred.user.displayName) ||
            (contact === ADMIN_EMAIL.toLowerCase() ? "SAD (Admin)" : contact.split("@")[0]);
          currentUser = { name: displayName, contact: contact, email: contact };
          saveLocal();
          updateUserUI();
          renderOrders();
          renderAdminOrders();
          updateOrderAlerts();
          e.target.reset();
          if (isAdminUser()) {
            alert("স্বাগতম অ্যাডমিন! অ্যাডমিন প্যানেল ও অর্ডার ম্যানেজমেন্ট চালু হয়েছে।");
            navigateTo("admin", true);
          } else {
            alert("স্বাগতম, " + displayName + "!");
            navigateTo("home", false);
          }
        })
        .catch(function () {
          var foundLocal = users.find(function (u) { return u.contact === contact && u.password === password; });
          if (foundLocal) {
            currentUser = { name: foundLocal.name, contact: foundLocal.contact, email: foundLocal.contact };
            saveLocal();
            updateUserUI();
            renderOrders();
            renderAdminOrders();
            updateOrderAlerts();
            e.target.reset();
            alert("স্বাগতম, " + foundLocal.name + "!");
            navigateTo(isAdminUser() ? "admin" : "home", false);
          } else {
            alert("জিমেইল বা পাসওয়ার্ড সঠিক নয়।");
          }
        });
    } else {
      var found = users.find(function (u) { return u.contact === contact && u.password === password; });
      if (!found) {
        alert("জিমেইল/মোবাইল নম্বর বা পাসওয়ার্ড সঠিক নয়।");
        return;
      }
      currentUser = { name: found.name, contact: found.contact };
      saveLocal();
      updateUserUI();
      renderOrders();
      e.target.reset();
      alert("স্বাগতম, " + found.name + "!");
      navigateTo("home", false);
    }
  });

  document.getElementById("addProductForm").addEventListener("submit", function (e) {
    e.preventDefault();
    if (!isAdminUser()) {
      alert("শুধুমাত্র অ্যাডমিন পণ্য যোগ করতে পারবেন।");
      return;
    }
    var customName = document.getElementById("prodCustomName").value.trim();
    var selectedName = document.getElementById("prodName").value.trim();
    var name = customName || selectedName;
    var category = document.getElementById("prodCategory").value;
    var unit = document.getElementById("prodUnit").value.trim() || "১ কেজি";
    var price = Number(document.getElementById("prodPrice").value);

    if (!name || !price) {
      alert("পণ্যের নাম এবং দাম দিন।");
      return;
    }

    var docId = String(Date.now());
    var newProduct = {
      id: docId,
      name: name,
      category: category,
      unit: unit,
      price: price,
      createdAt: Date.now()
    };

    if (db) {
      db.collection("products").doc(docId).set(newProduct).catch(function () {
        products.unshift(newProduct);
        saveLocal();
        renderProducts();
      });
    } else {
      products.unshift(newProduct);
      saveLocal();
      renderProducts();
    }

    e.target.reset();
    document.getElementById("prodUnit").value = "১ কেজি";
    alert("নতুন পণ্য পোস্ট করা হয়েছে।");
    navigateTo("home", true);
  });

  document.getElementById("placeOrderBtn").addEventListener("click", function () {
    if (!currentUser) {
      alert("অর্ডার কনফার্ম করতে হলে আগে সাইন আপ বা সাইন ইন করুন।");
      navigateTo("account", true);
      return;
    }

    if (!cart.length) {
      alert("আগে কার্টে অন্তত একটি পণ্য যোগ করুন।");
      return;
    }

    var customerName = document.getElementById("customerName").value.trim() || currentUser.name || "";
    var customerPhone = document.getElementById("customerPhone").value.trim();
    var customerAddress = document.getElementById("customerAddress").value.trim();

    if (!customerName || !customerPhone) {
      alert("অনুগ্রহ করে গ্রাহকের নাম ও মোবাইল নম্বর দিন।");
      return;
    }

    var subtotal = 0;
    for (var i = 0; i < cart.length; i++) subtotal += Number(cart[i].price) * cart[i].qty;
    var total = subtotal + Number(FIXED_SETTINGS.deliveryFee || 0);
    var orderId = String(Date.now());

    var newOrder = {
      id: orderId,
      userContact: String(currentUser.contact || currentUser.email || "").toLowerCase(),
      customerName: customerName,
      customerPhone: customerPhone,
      customerAddress: customerAddress,
      items: cart.slice(),
      deliveryFee: Number(FIXED_SETTINGS.deliveryFee || 0),
      total: total,
      status: "Pending",
      createdAt: Date.now()
    };

    if (db) {
      db.collection("orders").doc(orderId).set(newOrder).catch(function () {
        orders.unshift(newOrder);
        saveLocal();
        renderOrders();
        renderAdminOrders();
        updateOrderAlerts();
      });
    } else {
      orders.unshift(newOrder);
      saveLocal();
      renderOrders();
      renderAdminOrders();
      updateOrderAlerts();
    }

    cart = [];
    renderCart();
    document.getElementById("customerName").value = currentUser.name || "";
    document.getElementById("customerPhone").value = "";
    document.getElementById("customerAddress").value = "";
    alert("আপনার অর্ডারটি সফলভাবে গ্রহণ করা হয়েছে।");
    navigateTo("orders", true);
  });

  applyFixedSettingsToUI();
  updateUserUI();
  renderProducts();
  renderCart();
  renderOrders();
  renderAdminOrders();
updateOrderAlerts();

  try {
    if (window.firebase && firebase.initializeApp) {
      firebase.initializeApp(firebaseConfig);
      db = firebase.firestore();
      if (firebase.auth) {
        auth = firebase.auth();
        auth.onAuthStateChanged(function (fbUser) {
          if (fbUser && fbUser.email) {
            var em = fbUser.email.toLowerCase();
            var nm = fbUser.displayName || (em === ADMIN_EMAIL.toLowerCase() ? "SAD (Admin)" : em.split("@")[0]);
            currentUser = { name: nm, contact: em, email: em };
            saveLocal();
            updateUserUI();
            renderOrders();
            renderAdminOrders();
            updateOrderAlerts();
          }
        });
      }
      statusEl.textContent = "Firestore Live";

      db.collection("products").orderBy("createdAt", "desc").onSnapshot(function (snap) {
        var list = [];
        snap.forEach(function (doc) {
          var d = doc.data();
          d.id = doc.id;
          list.push(d);
        });
        if (list.length) {
          products = list;
          saveLocal();
          renderProducts();
        }
      });

      db.collection("orders").orderBy("createdAt", "desc").onSnapshot(function (snap) {
        var list = [];
        var newestTs = 0;
        snap.forEach(function (doc) {
          var d = doc.data();
          d.id = doc.id;
          list.push(d);
          if (Number(d.createdAt || 0) > newestTs) {
            newestTs = Number(d.createdAt || 0);
          }
        });

        if (!initialOrderSnapshotLoaded) {
          initialOrderSnapshotLoaded = true;
          if (!lastSeenOrderTs && newestTs > 0) {
            lastSeenOrderTs = newestTs;
          }
        }

        orders = list;
        saveLocal();
        renderOrders();
        renderAdminOrders();
        updateOrderAlerts();
      });
    } else {
      statusEl.textContent = "Local Mode";
    }
  } catch (err) {
    statusEl.textContent = "Local Fallback";
  }
})();

