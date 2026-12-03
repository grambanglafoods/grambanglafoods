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

  var DEFAULT_SETTINGS = {
    notice: "🌿 ১০০% প্রাকৃতিক পণ্য | সরাসরি সাপাহার, নওগাঁ থেকে সরবরাহকৃত",
    deliveryFee: 0,
    phone1: "+880 1799-013270",
    phone2: "+880 1799-069636",
    phone3: "+880 1774-093163",
    email: "mdsazedulhaque2030@gmail.com",
    founder: "SAD",
    adminPin: "2030",
    theme: "light"
  };

  var KEYS = {
    products: "gbf_products_v6",
    orders: "gbf_orders_v6",
    users: "gbf_users_v5",
    currentUser: "gbf_user_v5",
    settings: "gbf_settings_v2"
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

  var settings = Object.assign({}, DEFAULT_SETTINGS, readStore(KEYS.settings, {}));
  var products = readStore(KEYS.products, null) || defaultProducts.slice();
  var orders = readStore(KEYS.orders, []);
  var users = readStore(KEYS.users, []);
  var currentUser = readStore(KEYS.currentUser, null);
  var cart = [];
  var selectedCategory = "সব";
  var searchText = "";
  var adminUnlocked = false;
  var db = null;

  var statusEl = document.getElementById("dbStatus");
  var dotsMenu = document.getElementById("dotsMenu");

  function saveLocal() {
    try {
      localStorage.setItem(KEYS.products, JSON.stringify(products));
      localStorage.setItem(KEYS.orders, JSON.stringify(orders));
      localStorage.setItem(KEYS.users, JSON.stringify(users));
      localStorage.setItem(KEYS.currentUser, JSON.stringify(currentUser));
      localStorage.setItem(KEYS.settings, JSON.stringify(settings));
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
    var theme = settings.theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", theme);
    document.getElementById("themeToggleBtn").textContent = theme === "dark" ? "☀️" : "🌙";
  }

  function applySettingsToUI() {
    applyTheme();
    document.getElementById("topStrip").textContent = settings.notice || DEFAULT_SETTINGS.notice;
    document.getElementById("contact1").textContent = settings.phone1 || DEFAULT_SETTINGS.phone1;
    document.getElementById("contact2").textContent = settings.phone2 || DEFAULT_SETTINGS.phone2;
    document.getElementById("contact3").textContent = settings.phone3 || DEFAULT_SETTINGS.phone3;
    document.getElementById("founderEmail").textContent = settings.email || DEFAULT_SETTINGS.email;
    document.getElementById("footerFounder").textContent = settings.founder || DEFAULT_SETTINGS.founder;
    document.getElementById("year").textContent = new Date().getFullYear();

    var tel1 = cleanTel(settings.phone1 || DEFAULT_SETTINGS.phone1);
    var tel2 = cleanTel(settings.phone2 || DEFAULT_SETTINGS.phone2);
    var tel3 = cleanTel(settings.phone3 || DEFAULT_SETTINGS.phone3);

    document.getElementById("hotlineLink1").href = "tel:" + tel1;
    document.getElementById("hotlineLink1").textContent = "📞 " + (settings.phone1 || DEFAULT_SETTINGS.phone1).replace(/^\+880\s*/, "");
    document.getElementById("hotlineLink2").href = "tel:" + tel2;
    document.getElementById("hotlineLink2").textContent = "📞 " + (settings.phone2 || DEFAULT_SETTINGS.phone2).replace(/^\+880\s*/, "");
    document.getElementById("hotlineLink3").href = "tel:" + tel3;
    document.getElementById("hotlineLink3").textContent = "📞 " + (settings.phone3 || DEFAULT_SETTINGS.phone3).replace(/^\+880\s*/, "");
    document.getElementById("bottomCallLink").href = "tel:" + tel1;

    document.getElementById("setNotice").value = settings.notice || "";
    document.getElementById("setDelivery").value = Number(settings.deliveryFee || 0);
    document.getElementById("setPhone1").value = settings.phone1 || "";
    document.getElementById("setPhone2").value = settings.phone2 || "";
    document.getElementById("setPhone3").value = settings.phone3 || "";
    document.getElementById("setEmail").value = settings.email || "";
    document.getElementById("setFounder").value = settings.founder || "SAD";
    document.getElementById("setAdminPin").value = settings.adminPin || "2030";
  }

  function updateAdminView() {
    var lockBox = document.getElementById("adminLockBox");
    var panelContent = document.getElementById("adminPanelContent");
    if (adminUnlocked) {
      lockBox.style.display = "none";
      panelContent.style.display = "block";
    } else {
      lockBox.style.display = "block";
      panelContent.style.display = "none";
    }
  }

  function esc(str) {
    return String(str).replace(/[&<>"']/g, function (m) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m];
    });
  }

  function navigateTo(tabName, shouldScroll) {
    var panels = document.querySelectorAll(".panel");
    for (var j = 0; j < panels.length; j++) {
      panels[j].classList.toggle("active", panels[j].id === "tab-" + tabName);
    }

    var bottomItems = document.querySelectorAll(".bottom-item[data-go]");
    for (var k = 0; k < bottomItems.length; k++) {
      bottomItems[k].classList.toggle("active", bottomItems[k].getAttribute("data-go") === tabName);
    }

    dotsMenu.classList.remove("open");

    if (tabName === "admin") {
      updateAdminView();
    } else if (tabName === "cart") {
      renderCart();
    }

    if (shouldScroll) {
      var workspace = document.getElementById("mainWorkspace");
      if (workspace) {
        var topOffset = workspace.getBoundingClientRect().top + window.scrollY - 64;
        window.scrollTo({ top: Math.max(0, topOffset), behavior: "smooth" });
      }
    }
  }

  function updateUserUI() {
    var chip = document.getElementById("userChip");
    var box = document.getElementById("currentUserBox");
    if (currentUser) {
      chip.textContent = currentUser.name;
      box.innerHTML = '<div><strong>লগইন আছেন:</strong> ' + esc(currentUser.name) + ' (' + esc(currentUser.contact) + ')</div>' +
        '<button type="button" id="logoutBtn" class="btn-outline" style="margin-top:8px;">সাইন আউট</button>';
    } else {
      chip.textContent = "অতিথি";
      box.innerHTML = '<div class="helper-text">আপনি এখনো সাইন ইন করেননি। নিচে সাইন আপ বা সাইন ইন করুন।</div>';
    }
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

    var waNum = cleanWaNumber(settings.phone1 || DEFAULT_SETTINGS.phone1);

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

    var listEl = document.getElementById("cartItems");
    var subEl = document.getElementById("cartSubtotal");
    var delEl = document.getElementById("cartDelivery");
    var totalEl = document.getElementById("cartTotal");
    var fee = Number(settings.deliveryFee || 0);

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

  function renderOrders() {
    var el = document.getElementById("orderList");
    if (!orders.length) {
      el.innerHTML = '<div class="empty">এখনো কোনো অর্ডার আসেনি।</div>';
      return;
    }
    el.innerHTML = orders.map(function (o) {
      var itemsText = Array.isArray(o.items)
        ? o.items.map(function (i) { return i.name + " (" + i.qty + ")"; }).join(", ")
        : "";
      return '<div class="order-item">' +
        '<div><strong>' + esc(o.customerName || "গ্রাহক") + '</strong> — <span class="total-price" style="font-size:1rem;">৳' + Number(o.total || 0) + '</span></div>' +
        '<small>ফোন: ' + esc(o.customerPhone || "-") + ' | ঠিকানা: ' + esc(o.customerAddress || "-") + '</small>' +
        (itemsText ? '<div><small class="order-meta">পণ্য: ' + esc(itemsText) + '</small></div>' : '') +
        '</div>';
    }).join("");
  }

  document.addEventListener("click", function (e) {
    var t = e.target;

    if (t.closest("#dotsBtn") || t.closest("#menuToggleBtn") || t.closest("#bottomMenuBtn")) {
      dotsMenu.classList.toggle("open");
      return;
    }

    if (!t.closest(".dots-menu")) {
      dotsMenu.classList.remove("open");
    }

    if (t.closest("#themeToggleBtn")) {
      settings.theme = settings.theme === "dark" ? "light" : "dark";
      saveLocal();
      applyTheme();
      return;
    }

    if (t.closest("#openAdminTopBtn")) {
      navigateTo("admin", true);
      return;
    }

    if (t.closest("#lockAdminBtn")) {
      adminUnlocked = false;
      updateAdminView();
      return;
    }

    if (t.closest("#resetCatBtn")) {
      selectedCategory = "সব";
      searchText = "";
      document.getElementById("searchInput").value = "";
      var allCat = document.querySelectorAll(".cat-card");
      for (var c = 0; c < allCat.length; c++) {
        allCat[c].classList.toggle("active", allCat[c].getAttribute("data-cat") === "সব");
      }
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
      if (!adminUnlocked) {
        alert("আগে অ্যাডমিন পিন দিয়ে প্রবেশ করুন।");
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

    if (t.closest("#logoutBtn")) {
      currentUser = null;
      saveLocal();
      updateUserUI();
    }
  });

  document.getElementById("adminUnlockForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var pin = document.getElementById("adminPinInput").value.trim();
    if (pin === String(settings.adminPin || "2030")) {
      adminUnlocked = true;
      document.getElementById("adminPinInput").value = "";
      updateAdminView();
    } else {
      alert("ভুল অ্যাডমিন পিন! সঠিক পিন দিন।");
    }
  });

  document.getElementById("searchInput").addEventListener("input", function (e) {
    searchText = e.target.value;
    navigateTo("home", false);
    renderProducts();
  });

  document.getElementById("settingsForm").addEventListener("submit", function (e) {
    e.preventDefault();
    settings.notice = document.getElementById("setNotice").value.trim() || DEFAULT_SETTINGS.notice;
    settings.deliveryFee = Math.max(0, Number(document.getElementById("setDelivery").value || 0));
    settings.phone1 = document.getElementById("setPhone1").value.trim() || DEFAULT_SETTINGS.phone1;
    settings.phone2 = document.getElementById("setPhone2").value.trim() || DEFAULT_SETTINGS.phone2;
    settings.phone3 = document.getElementById("setPhone3").value.trim() || DEFAULT_SETTINGS.phone3;
    settings.email = document.getElementById("setEmail").value.trim() || DEFAULT_SETTINGS.email;
    settings.founder = document.getElementById("setFounder").value.trim() || DEFAULT_SETTINGS.founder;
    settings.adminPin = document.getElementById("setAdminPin").value.trim() || DEFAULT_SETTINGS.adminPin;

    saveLocal();
    applySettingsToUI();
    renderProducts();
    renderCart();
    alert("সেটিংস সফলভাবে সেভ হয়েছে।");
  });

  document.getElementById("resetDefaultProductsBtn").addEventListener("click", function () {
    if (!confirm("আপনি কি ডিফল্ট পণ্যের তালিকা আবার লোড করতে চান?")) return;
    products = defaultProducts.slice();
    saveLocal();
    renderProducts();
    alert("ডিফল্ট পণ্য রিস্টোর করা হয়েছে।");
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

    users.push({ name: name, contact: contact, password: password });
    currentUser = { name: name, contact: contact };
    saveLocal();
    updateUserUI();
    e.target.reset();
    alert("সাইন আপ সফল হয়েছে!");
    navigateTo("home", false);
  });

  document.getElementById("signinForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var contact = document.getElementById("signinContact").value.trim().toLowerCase();
    var password = document.getElementById("signinPassword").value;
    var found = users.find(function (u) { return u.contact === contact && u.password === password; });
    if (!found) {
      alert("জিমেইল/মোবাইল নম্বর বা পাসওয়ার্ড সঠিক নয়।");
      return;
    }
    currentUser = { name: found.name, contact: found.contact };
    saveLocal();
    updateUserUI();
    e.target.reset();
    alert("স্বাগতম, " + found.name + "!");
    navigateTo("home", false);
  });

  document.getElementById("addProductForm").addEventListener("submit", function (e) {
    e.preventDefault();
    if (!adminUnlocked) {
      alert("শুধুমাত্র অ্যাডমিন পিন দিয়ে প্রবেশ করা ব্যবহারকারী পণ্য যোগ করতে পারবেন।");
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

    var newProduct = {
      id: String(Date.now()),
      name: name,
      category: category,
      unit: unit,
      price: price,
      createdAt: Date.now()
    };

    if (db) {
      db.collection("products").add(newProduct).catch(function () {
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
    if (!cart.length) {
      alert("আগে কার্টে অন্তত একটি পণ্য যোগ করুন।");
      return;
    }
    var customerName = document.getElementById("customerName").value.trim() || (currentUser ? currentUser.name : "");
    var customerPhone = document.getElementById("customerPhone").value.trim();
    var customerAddress = document.getElementById("customerAddress").value.trim();

    if (!customerName || !customerPhone) {
      alert("অনুগ্রহ করে গ্রাহকের নাম ও মোবাইল নম্বর দিন।");
      return;
    }var subtotal = 0;
    for (var i = 0; i < cart.length; i++) subtotal += Number(cart[i].price) * cart[i].qty;
    var total = subtotal + Number(settings.deliveryFee || 0);

    var newOrder = {
      id: String(Date.now()),
      customerName: customerName,
      customerPhone: customerPhone,
      customerAddress: customerAddress,
      items: cart,
      deliveryFee: Number(settings.deliveryFee || 0),
      total: total,
      createdAt: Date.now()
    };

    if (db) {
      db.collection("orders").add(newOrder).catch(function () {
        orders.unshift(newOrder);
        saveLocal();
        renderOrders();
      });
    } else {
      orders.unshift(newOrder);
      saveLocal();
      renderOrders();
    }

    cart = [];
    renderCart();
    document.getElementById("customerName").value = "";
    document.getElementById("customerPhone").value = "";
    document.getElementById("customerAddress").value = "";
    alert("আপনার অর্ডারটি সফলভাবে গ্রহণ করা হয়েছে।");
    navigateTo("orders", true);
  });

  applySettingsToUI();
  updateUserUI();
  updateAdminView();
  renderProducts();
  renderCart();
  renderOrders();

  try {
    if (window.firebase && firebase.initializeApp) {
      firebase.initializeApp(firebaseConfig);
      db = firebase.firestore();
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
        snap.forEach(function (doc) {
          var d = doc.data();
          d.id = doc.id;
          list.push(d);
        });
        orders = list;
        saveLocal();
        renderOrders();
      });
    } else {
      statusEl.textContent = "Local Mode";
    }
  } catch (err) {
    statusEl.textContent = "Local Fallback";
  }
})();