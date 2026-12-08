  function applyTheme() {
    document.documentElement.setAttribute("data-theme", theme === "dark" ? "dark" : "light");
    if ($("themeToggleBtn")) $("themeToggleBtn").textContent = theme === "dark" ? "☀️" : "🌙";
  }

  function applyInfo() {
    applyTheme();
    if ($("topStrip")) $("topStrip").textContent = INFO.notice;
    if ($("contact1")) $("contact1").textContent = INFO.p1;
    if ($("contact2")) $("contact2").textContent = INFO.p2;
    if ($("contact3")) $("contact3").textContent = INFO.p3;
    if ($("founderEmail")) $("founderEmail").textContent = INFO.email;
    if ($("footerFounder")) $("footerFounder").textContent = INFO.founder;
    if ($("year")) $("year").textContent = new Date().getFullYear();

    if ($("hotlineLink1")) { $("hotlineLink1").href = "tel:" + telNum(INFO.p1); $("hotlineLink1").textContent = "📞 " + INFO.p1.replace(/^\+880\s*/, ""); }
    if ($("hotlineLink2")) { $("hotlineLink2").href = "tel:" + telNum(INFO.p2); $("hotlineLink2").textContent = "📞 " + INFO.p2.replace(/^\+880\s*/, ""); }
    if ($("hotlineLink3")) { $("hotlineLink3").href = "tel:" + telNum(INFO.p3); $("hotlineLink3").textContent = "📞 " + INFO.p3.replace(/^\+880\s*/, ""); }
    if ($("bottomCallLink")) $("bottomCallLink").href = "tel:" + telNum(INFO.p1);
  }

  function closeMenus() {
    if ($("leftMenu")) $("leftMenu").classList.remove("open");
    if ($("rightMenu")) $("rightMenu").classList.remove("open");
  }

  function go(tab, scroll) {
    if (tab === "admin" && !isAdmin()) tab = "account";
    document.querySelectorAll(".panel").forEach(function (p) {
      p.classList.toggle("active", p.id === "tab-" + tab);
    });
    document.querySelectorAll(".bottom-item[data-go]").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-go") === tab);
    });
    closeMenus();
    if (tab === "cart") renderCart();
    if (tab === "orders") renderOrders();
    if (tab === "admin") { syncAdmin(); renderAdminOrders(); renderProducts(); }
    if (scroll && $("mainWorkspace")) {
      var y = $("mainWorkspace").getBoundingClientRect().top + window.scrollY - 64;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    }
  }

  function syncAdmin() {
    if ($("adminMenuBtn")) $("adminMenuBtn").style.display = isAdmin() ? "flex" : "none";
    if ($("adminAccessDenied")) $("adminAccessDenied").style.display = isAdmin() ? "none" : "block";
    if ($("adminPanelContent")) $("adminPanelContent").style.display = isAdmin() ? "block" : "none";
  }

  function syncUser() {
    var chip = $("userChip"), box = $("currentUserBox"), outBtn = $("menuLogoutBtn");
    if (user) {
      if (chip) chip.textContent = user.name + (isAdmin() ? " (অ্যাডমিন)" : "");
      if (outBtn) outBtn.style.display = "block";if (box) {
        box.innerHTML = '<div><strong>লগইন:</strong> ' + esc(user.name) + '</div>' +
          '<div><small class="order-meta">' + esc(user.contact || user.email || "") + '</small></div>' +
          '<button type="button" id="logoutBtn" class="btn-outline" style="margin-top:8px;">সাইন আউট</button>';
      }
    } else {
      if (chip) chip.textContent = "অতিথি";
      if (outBtn) outBtn.style.display = "none";
      if (box) box.innerHTML = '<div class="helper-text">পণ্য দেখতে পারেন, কিন্তু অর্ডার করতে সাইন আপ বা সাইন ইন করুন।</div>';
    }
    syncAdmin();
    renderCart();
  }

  function renderProducts() {
    $("customerName").value = user.name || "";

    var listEl = $("cartItems");
    if (!listEl) return;
    if (!cart.length) {
      listEl.innerHTML = '<div class="empty">কার্ট খালি আছে।</div>';
      if ($("cartSubtotal")) $("cartSubtotal").textContent = "সাবটোটাল: ৳0";
      if ($("cartDelivery")) $("cartDelivery").textContent = "ডেলিভারি চার্জ: ৳" + INFO.fee;
      if ($("cartTotal")) $("cartTotal").textContent = "সর্বমোট: ৳0";
      return;
    }

    var sub = 0;
    listEl.innerHTML = cart.map(function (it) {
      var line = Number(it.price) * it.qty;
      sub += line;
      return '<div class="order-item order-row">' +
        '<div><strong>' + esc(it.name) + '</strong><br/><small>৳' + Number(it.price) + ' × ' + it.qty + ' = ৳' + line + '</small></div>' +
        '<button type="button" class="btn-outline rm-cart" data-id="' + esc(it.id) + '">বাদ দিন</button></div>';
    }).join("");

    if ($("cartSubtotal")) $("cartSubtotal").textContent = "সাবটোটাল: ৳" + sub;
    if ($("cartDelivery")) $("cartDelivery").textContent = "ডেলিভারি চার্জ: ৳" + INFO.fee;
    if ($("cartTotal")) $("cartTotal").textContent = "সর্বমোট: ৳" + (sub + INFO.fee);
  }

  function fmtTime(ts) {
    if (!ts) return "";
    try { return new Date(Number(ts)).toLocaleString("bn-BD", { dateStyle: "medium", timeStyle: "short" }); } catch (e) { return ""; }
  }

  function syncAlerts() {
    var unseen = orders.filter(function (o) { return Number(o.createdAt || 0) > seenTs; });
    if ($("adminOrderBadge")) $("adminOrderBadge").textContent = String(orders.length);
    var show = isAdmin() && unseen.length > 0;
    if ($("newOrderBanner")) $("newOrderBanner").style.display = show ? "flex" : "none";
    if ($("newOrderSummaryText")) $("newOrderSummaryText").textContent = " আপনার কাছে " + unseen.length + "টি নতুন অর্ডার এসেছে!";
    if ($("newOrderMenuBadge")) $("newOrderMenuBadge").style.display = show ? "inline-block" : "none";
  }

  function renderOrders() {
    var el = $("orderList");
    if (!el) return;
    if (!user) { el.innerHTML = '<div class="empty">অর্ডার দেখতে সাইন ইন করুন।</div>'; return; }

    var uKey = String(user.contact || user.email || "").toLowerCase();
    var list = isAdmin() ? orders : orders.filter(function (o) { return String(o.userContact || "").toLowerCase() === uKey; });
    if (!list.length) { el.innerHTML = '<div class="empty">এখনো কোনো অর্ডার আসেনি।</div>'; return; }

    el.innerHTML = list.map(function (o) {
      var items = Array.isArray(o.items) ? o.items.map(function (i) { return i.name + " (" + i.qty + ")"; }).join(", ") : "";
      return '<div class="order-item">' +
        '<div class="order-row"><strong>' + esc(o.customerName || "গ্রাহক") + ' — ৳' + Number(o.total || 0) + '</strong>' +
        '<span class="status-pill">' + (o.status === "Completed" ? "✅ সম্পন্ন" : "🕒 পেন্ডিং") + '</span></div>' +
        '<small>ফোন: ' + esc(o.customerPhone || "-") + ' | ঠিকানা: ' + esc(o.customerAddress || "-") + '</small>' +
        
  if ($("searchInput")) $("searchInput").addEventListener("input", function (e) { query = e.target.value; go("home", false); renderProducts(); });
  if ($("showSignupBtn")) $("showSignupBtn").addEventListener("click", function () { $("signupForm").style.display = "grid"; $("signinForm").style.display = "none"; });
  if ($("showSigninBtn")) $("showSigninBtn").addEventListener("click", function () { $("signupForm").style.display = "none"; $("signinForm").style.display = "grid"; });

  if ($("signupForm")) $("signupForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var name = $("signupName").value.trim(), contact = $("signupContact").value.trim().toLowerCase(), pass = $("signupPassword").value;
    if (!name || !contact || !pass) return;
    if (users.some(function (u) { return u.contact === contact; })) {
      alert("এই অ্যাকাউন্ট ইতিমধ্যে আছে। সাইন ইন করুন।");
      if ($("showSigninBtn")) $("showSigninBtn").click();
      return;
    }
    var finish = function () {
      users.push({ name: name, contact: contact, email: contact });
      user = { name: name, contact: contact, email: contact };
      save("gbf_usrs", users); save("gbf_usr", user);
      syncUser(); renderOrders(); e.target.reset();
      alert("সাইন আপ সফল হয়েছে!"); go("home", false);
    };
    if (auth && contact.indexOf("@") !== -1) {
      auth.createUserWithEmailAndPassword(contact, pass).then(function (cr) {
        if (cr.user && cr.user.updateProfile) cr.user.updateProfile({ displayName: name }).catch(function () {});
        finish();
      }).catch(finish);
    } else finish();
  });

  if ($("signinForm")) $("signinForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var contact = $("signinContact").value.trim().toLowerCase(), pass = $("signinPassword").value;
    var okLogin = function (nm) {
      user = { name: nm || (contact === ADMIN_EMAIL ? "SAD (Admin)" : contact.split("@")[0]), contact: contact, email: contact };
      save("gbf_usr", user);
      syncUser(); renderOrders(); renderAdminOrders(); syncAlerts(); e.target.reset();
      alert(isAdmin() ? "স্বাগতম অ্যাডমিন!" : "স্বাগতম!");
      go(isAdmin() ? "admin" : "home", false);
    };
    if (auth && contact.indexOf("@") !== -1) {
      auth.signInWithEmailAndPassword(contact, pass).then(function (cr) {
        okLogin(cr.user && 
                renderAdminOrders(); syncAlerts();
          }
        });
      }
      db.collection("products").orderBy("createdAt", "desc").onSnapshot(function (snap) {
        var list = []; snap.forEach(function (d) { var x = d.data(); x.id = d.id; list.push(x); });
        if (list.length) { products = list; save("gbf_prods", products); renderProducts(); }
      });
      db.collection("orders").orderBy("createdAt", "desc").onSnapshot(function (snap) {
        var list = [], mx = 0;
        snap.forEach(function (d) { var x = d.data(); x.id = d.id; list.push(x); if (Number(x.createdAt || 0) > mx) mx = Number(x.createdAt || 0); });
        if (!firstOrderSnap) { firstOrderSnap = true; if (!seenTs && mx > 0) seenTs = mx; }
        orders = list; save("gbf_ords", orders); renderOrders(); renderAdminOrders(); syncAlerts();
      });
    } else if ($("dbStatus")) $("dbStatus").textContent = "Local Mode";
  } catch (e) { if ($("dbStatus")) $("dbStatus").textContent = "Local Fallback"; }
})();
