const ADMIN_HASH = 'add506fb5a5cfb87f938f67828465c4b2ecf3545c44bb5a14941eb7249bb97d8';
const WHATSAPP_NUMBER = '8801799013270';

const CATEGORIES = [
  { id: 'all', label: 'সব পণ্য', icon: '🧺' },
  { id: 'rice', label: 'চাউল', icon: '🍚' },
  { id: 'wheat', label: 'গম', icon: '🌾' },
  { id: 'corn', label: 'ভুট্টা', icon: '🌽' },
  { id: 'mustard-oil', label: 'সরিষা তেল', icon: '🫙' },
  { id: 'mango', label: 'আম', icon: '🥭' },
  { id: 'litchi', label: 'লিচু', icon: '🍒' },
  { id: 'jujube', label: 'বরই', icon: '🍏' },
  { id: 'dates', label: 'খেজুর', icon: '🌴' },
];

const DEFAULT_PRODUCTS = [
  {
    id: 'kataribhog-rice',
    name: 'সাপাহারের কাটারিভোগ চাল',
    category: 'rice',
    categoryLabel: 'চাউল',
    icon: '🍚',
    origin: 'সাপাহার, নওগাঁ',
    desc: 'সরাসরি কৃষকের গোলা থেকে সংগৃহীত প্রাকৃতিক সুগন্ধিযুক্ত কাটারিভোগ চাল।',
    variants: [{ label: '১ কেজি', price: 95 }, { label: '৫ কেজি', price: 460 }, { label: '১০ কেজি', price: 900 }],
    inStock: true,
  },
  {
    id: 'ghani-sorisha-tel',
    name: 'কাঠের ঘানির খাঁটি সরিষার তেল',
    category: 'mustard-oil',
    categoryLabel: 'সরিষা তেল',
    icon: '🫙',
    origin: 'সাপাহার, নওগাঁ',
    desc: 'দেশি লাল ও মাঘী সরিষা থেকে কাঠের ঘানিতে ভাঙানো ১০০% খাঁটি ঝাঁঝালো তেল।',
    variants: [{ label: '৫০০ মি.লি.', price: 180 }, { label: '১ লিটার', price: 340 }, { label: '৫ লিটার', price: 1620 }],
    inStock: true,
  },
  {
    id: 'himsagar-mango',
    name: 'সাপাহারের বাগান ফ্রেশ হিমসাগর আম',
    category: 'mango',
    categoryLabel: 'আম',
    icon: '🥭',
    origin: 'সাপাহার, নওগাঁ',
    desc: 'নিজস্ব বাগান থেকে গাছপাকা কার্বাইড ও ফরমালিনমুক্ত মিষ্টি হিমসাগর আম।',
    variants: [{ label: '৫ কেজি', price: 600 }, { label: '১০ কেজি', price: 1150 }, { label: '২০ কেজি', price: 2200 }],
    inStock: true,
  },
  {
    id: 'bombai-litchi',
    name: 'রসালো বোম্বাই ও চায়না-৩ লিচু',
    category: 'litchi',
    categoryLabel: 'লিচু',
    icon: '🍒',
    origin: 'সাপাহার ও দিনাজপুর',
    desc: 'বাগান থেকে ভোরবেলা সংগ্রহ করা টসটসে রসালো ও ছোট বিচির লিচু।',
    variants: [{ label: '১০০ পিস', price: 450 }, { label: '২০০ পিস', price: 880 }],
    inStock: true,
  },
  {
    id: 'khejur-patali',
    name: 'খাঁটি খেজুরের পাটালি ও নলেন গুড়',
    category: 'dates',
    categoryLabel: 'খেজুর',
    icon: '🌴',
    origin: 'নাটোর ও নওগাঁ',
    desc: 'চিনি ও হাইড্রোজমুক্ত ১০০% বিশুদ্ধ খেজুরের রসের পাটালি ও ঝোলা গুড়।',
    variants: [{ label: '১ কেজি', price: 380 }, { label: '২ কেজি', price: 740 }],
    inStock: true,
  },
  {
    id: 'deshi-gom',
    name: 'সাপাহারের দেশি লাল গম ও আটা',
    category: 'wheat',
    categoryLabel: 'গম',
    icon: '🌾',
    origin: 'সাপাহার, নওগাঁ',
    desc: 'বরেন্দ্র অঞ্চলের উর্বর জমিতে উৎপাদিত পুষ্টিকর লাল গম ও চাক্কি আটা।',
    variants: [{ label: '২ কেজি গম', price: 135 }, { label: '৫ কেজি আটা', price: 360 }],
    inStock: true,
  },
  {
    id: 'deshi-vutta',
    name: 'দেশি হলুদ ভুট্টা ও ভুট্টার ছাতু',
    category: 'corn',
    categoryLabel: 'ভুট্টা',
    icon: '🌽',
    origin: 'নওগাঁ',
    desc: 'রোদে শুকানো পরিষ্কার দেশি ভুট্টা দানা এবং ভাজা পুষ্টিকর ভুট্টার ছাতু।',
    variants: [{ label: '১ কেজি দানা', price: 55 }, { label: '১ কেজি ছাতু', price: 140 }],
    inStock: true,
  },
  {
    id: 'apple-boroi',
    name: 'মিষ্টি আপেল কুল ও বাউ কুল বরই',
    category: 'jujube',
    categoryLabel: 'বরই',
    icon: '🍏',
    origin: 'সাপাহার, নওগাঁ',
    desc: 'সাপাহারের বাগানে উৎপাদিত মচমচে ও মিষ্টি আপেল কুল বরই।',
    variants: [{ label: '২ কেজি', price: 180 }, { label: '৫ কেজি', price: 430 }],
    inStock: true,
  },
];

let state = {
  category: 'all',
  selectedVariant: {},
  products: JSON.parse(localStorage.getItem('gb_products') || 'null') || DEFAULT_PRODUCTS,
  cart: JSON.parse(localStorage.getItem('gb_cart') || '[]'),
  orders: JSON.parse(localStorage.getItem('gb_orders') || '[]'),
  user: JSON.parse(localStorage.getItem('gb_user') || 'null'),
  notif: JSON.parse(localStorage.getItem('gb_notif') || '{"tgToken":"","tgChatId":""}'),
  adminUnlocked: false,
  adminTab: 'orders',
};

function sha256(ascii) {
  function rightRotate(v, a) { return (v >>> a) | (v << (32 - a)); }
  const mathPow = Math.pow, maxWord = mathPow(2, 32), l = ascii.length;
  let result = '', words = [], asciiBitLength = l * 8;
  let hash = [], k = [], primeCounter = 0, isComposite = {};
  for (let c = 2; primeCounter < 64; c++) {
    if (!isComposite[c]) {
      for (let i = 0; i < 313; i += c) isComposite[i] = c;
      hash[primeCounter] = (mathPow(c, 0.5) * maxWord) | 0;
      k[primeCounter++] = (mathPow(c, 1 / 3) * maxWord) | 0;
    }
  }
  ascii += '\x80';
  while ((ascii.length % 64) - 56) ascii += '\x00';
  for (let i = 0; i < ascii.length; i++) {
    const j = ascii.charCodeAt(i);
    words[i >> 2] |= j << (((3 - i) % 4) * 8);
  }
  words[words.length] = (asciiBitLength / maxWord) | 0;
  words[words.length] = asciiBitLength;
  for (let j = 0; j < words.length;) {
    const w = words.slice(j, (j += 16)), oldHash = hash;
    hash = hash.slice(0, 8);
    for (let i = 0; i < 64; i++) {
      const w15 = w[i - 15], w2 = w[i - 2];
      const a = hash[0], e = hash[4];
      const temp1 = hash[7] + (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) + ((e & hash[5]) ^ (~e & hash[6])) + k[i] +
        (w[i] = i < 16 ? w[i] : (w[i - 16] + (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) + w[i - 7] + (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) | 0);
      const temp2 = (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
      hash = [(temp1 + temp2) | 0].concat(hash);
      hash[4] = (hash[4] + temp1) | 0;
    }
    for (let i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
  }
  for (let i = 0; i < 8; i++) {
    for (let j = 3; j + 1; j--) {
      const b = (hash[i] >> (j * 8)) & 255;
      result += (b < 16 ? 0 : '') + b.toString(16);
    }
  }
  return result;
}

function saveState() {
  localStorage.setItem('gb_products', JSON.stringify(state.products));
  localStorage.setItem('gb_cart', JSON.stringify(state.cart));
  localStorage.setItem('gb_orders', JSON.stringify(state.orders));
  localStorage.setItem('gb_user', JSON.stringify(state.user));
  localStorage.setItem('gb_notif', JSON.stringify(state.notif));
}

function toggleTheme() {
  document.body.classList.toggle('dark');
  const isDark = document.body.classList.contains('dark');
  document.getElementById('themeBtn').textContent = isDark ? '☀️' : '🌙';
  localStorage.setItem('gb_theme', isDark ? 'dark' : 'light');
}

function toggleDrawer(open) {
  document.getElementById('mobileDrawer').classList.toggle('open', open);
}

function openModal(id) {
  document.getElementById(id).classList.add('open');
  if (id === 'authModal') renderAuthModal();
  if (id === 'adminModal') renderAdminModal();
  if (id === 'trackModal') renderTrackResults(state.orders);
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

function renderCategories() {
  const el = document.getElementById('categoryGrid');
  el.innerHTML = CATEGORIES.map(
    (c) => `<button type="button" class="cat-btn ${state.category === c.id ? 'active' : ''}" onclick="selectCategory('${c.id}')">
      <span style="font-size:22px">${c.icon}</span><span>${c.label}</span>
    </button>`
  ).join('');
}

function selectCategory(catId) {
  state.category = catId;
  renderCategories();
  renderProducts();
}

function renderProducts() {
  const q = (document.getElementById('searchInput').value || '').trim().toLowerCase();
  const sort = document.getElementById('sortSelect').value;
  const list = state.products
    .filter((p) => (state.category === 'all' || p.category === state.category) && (!q || p.name.toLowerCase().includes(q) || p.categoryLabel.toLowerCase().includes(q)))
    .sort((a, b) => {
      const pa = a.variants[0].price, pb = b.variants[0].price;
      if (sort === 'price-asc') return pa - pb;
      if (sort === 'price-desc') return pb - pa;
      return 0;
    });

  const grid = document.getElementById('productGrid');
  if (list.length === 0) {
    grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:40px;color:var(--muted)">কোনো পণ্য পাওয়া যায়নি।</div>';
    return;
  }

  grid.innerHTML = list.map((p) => {
    const vIdx = state.selectedVariant[p.id] || 0;
    const activeVar = p.variants[vIdx] || p.variants[0];
    return `<article class="product-card">
      <div class="product-thumb"><span>${p.icon || '🌾'}</span><small>${p.origin}</small></div>
      <div class="product-body">
        <div class="product-meta"><b>${p.categoryLabel}</b><span>${p.inStock ? 'স্টকে আছে' : 'স্টক শেষ'}</span></div>
        <h3 class="product-title">${p.name}</h3>
        <p class="product-desc">${p.desc}</p>
        <div class="variant-row">
          ${p.variants.map((v, i) => `<button type="button" class="variant-btn ${i === vIdx ? 'active' : ''}" onclick="pickVariant('${p.id}', ${i})">${v.label}</button>`).join('')}
        </div>
        <div class="product-foot">
          <span class="price">৳${activeVar.price}</span>
          <button type="button" class="primary-btn" ${p.inStock ? '' : 'disabled'} onclick="addToCart('${p.id}')">+ কার্টে যোগ করুন</button>
        </div>
      </div>
    </article>`;
  }).join('');
}

function pickVariant(pid, idx) {
  state.selectedVariant[pid] = idx;
  renderProducts();
}

function addToCart(pid) {
  const p = state.products.find((x) => x.id === pid);
  if (!p) return;
  const v = p.variants[state.selectedVariant[pid] || 0] || p.variants[0];
  const existing = state.cart.find((c) => c.productId === pid && c.variantLabel === v.label);
  if (existing) existing.quantity += 1;
  else state.cart.push({ productId: pid, name: p.name, variantLabel: v.label, unitPrice: v.price, quantity: 1 });
  saveState();
  updateCartBadge();
  openCart();
}

function updateCartBadge() {
  const total = state.cart.reduce((s, i) => s + i.quantity, 0);
  document.getElementById('cartBadge').textContent = total;
  document.getElementById('mobileCartCount').textContent = total;
  if (state.user) document.getElementById('accountBtn').textContent = state.user.name.split(' ')[0];
}

function openCart() {
  renderCart();
  document.getElementById('cartDrawer').classList.add('open');
}
function closeCart() {
  document.getElementById('cartDrawer').classList.remove('open');
}

function renderCart() {
  const body = document.getElementById('cartItems');
  const foot = document.getElementById('cartFooter');
  if (state.cart.length === 0) {
    body.innerHTML = '<p style="text-align:center;color:var(--muted);padding:40px 0">আপনার কার্ট এখন খালি।</p>';
    foot.innerHTML = '';
    return;
  }
  const subtotal = state.cart.reduce((s, i) => s + i.unitPrice * i.quantity, 0);
  body.innerHTML = state.cart.map((item, idx) => `
    <div class="cart-item">
      <div>
        <strong style="font-size:14px">${item.name}</strong>
        <div style="font-size:12px;color:var(--muted)">${item.variantLabel} · ৳${item.unitPrice}</div>
      </div>
      <div class="qty-box">
        <button type="button" onclick="changeQty(${idx}, -1)">-</button>
        <b>${item.quantity}</b>
        <button type="button" onclick="changeQty(${idx}, 1)">+</button>
      </div>
    </div>
  `).join('');

  foot.innerHTML = `
    <div style="border-top:1px solid var(--border);padding-top:14px">
      <div style="display:flex;justify-content:space-between;font-weight:700;margin-bottom:12px">
        <span>মোট মূল্য</span><span>৳${subtotal}</span>
      </div>
      <button type="button" class="primary-btn" style="width:100%;height:44px" onclick="closeCart();openCheckout()">অর্ডার কনফার্ম করতে এগিয়ে যান →</button>
    </div>`;
}

function changeQty(idx, delta) {
  state.cart[idx].quantity += delta;
  if (state.cart[idx].quantity <= 0) state.cart.splice(idx, 1);
  saveState();
  updateCartBadge();
  renderCart();
}

function openCheckout() {
  const box = document.getElementById('checkoutContent');
  box.innerHTML = `
    <form class="form-grid" onsubmit="submitOrder(event)">
      <input type="text" id="cName" required placeholder="আপনার পূর্ণ নাম *" value="${state.user ? state.user.name : ''}" />
      <input type="tel" id="cPhone" required placeholder="মোবাইল নম্বর (017XXXXXXXX) *" value="${state.user ? state.user.phone : ''}" />
      <select id="cDistrict" onchange="updateCheckoutTotal()">
        <option value="ঢাকা">ঢাকা (ডেলিভারি ১২০৳)</option>
        <option value="নওগাঁ">নওগাঁ / সাপাহার (ডেলিভারি ৬০৳)</option>
        <option value="রাজশাহী">রাজশাহী (ডেলিভারি ১২০৳)</option>
        <option value="চট্টগ্রাম">চট্টগ্রাম (ডেলিভারি ১২০৳)</option>
        <option value="অন্যান্য">অন্যান্য জেলা (ডেলিভারি ১২০৳)</option>
      </select>
      <select id="cPay">
        <option value="ক্যাশ অন ডেলিভারি">ক্যাশ অন ডেলিভারি (পণ্য হাতে পেয়ে টাকা)</option>
        <option value="বিকাশ">বিকাশ (01799-013270)</option>
        <option value="নগদ">নগদ (01799-013270)</option>
      </select>
      <textarea id="cAddress" rows="2" required placeholder="পূর্ণ ডেলিভারি ঠিকানা (বাড়ি, রোড, থানা) *"></textarea>
      <div id="checkoutTotalBox" style="padding:12px;border-radius:10px;background:var(--surface-muted);font-size:14px;font-weight:700"></div>
      <button type="submit" class="primary-btn" style="width:100%;height:44px">অর্ডার কনফার্ম করুন</button>
    </form>`;
  updateCheckoutTotal();
  openModal('checkoutModal');
}

function updateCheckoutTotal() {
  const subtotal = state.cart.reduce((s, i) => s + i.unitPrice * i.quantity, 0);
  const district = document.getElementById('cDistrict').value;
  const fee = subtotal >= 2000 ? 0 : district === 'নওগাঁ' ? 60 : 120;
  document.getElementById('checkoutTotalBox').textContent = `পণ্য: ৳${subtotal} + ডেলিভারি: ${fee === 0 ? 'ফ্রি' : '৳' + fee} = সর্বমোট: ৳${subtotal + fee}`;
}

async function submitOrder(e) {
  e.preventDefault();
  const subtotal = state.cart.reduce((s, i) => s + i.unitPrice * i.quantity, 0);
  const district = document.getElementById('cDistrict').value;
  const fee = subtotal >= 2000 ? 0 : district === 'নওগাঁ' ? 60 : 120;
  const order = {
    id: 'GBF-' + (1001 + state.orders.length),
    customerName: document.getElementById('cName').value.trim(),
    customerPhone: document.getElementById('cPhone').value.trim(),
    district,
    address: document.getElementById('cAddress').value.trim(),
    paymentMethod: document.getElementById('cPay').value,
    items: [...state.cart],
    subtotal,
    deliveryFee: fee,
    total: subtotal + fee,
    status: 'অর্ডার গৃহীত',
    createdAt: new Date().toLocaleString('bn-BD'),
  };
  state.orders.unshift(order);
  state.cart = [];
  saveState();
  updateCartBadge();

  const summary = `নতুন অর্ডার (${order.id})\nনাম: ${order.customerName}\nমোবাইল: ${order.customerPhone}\nঠিকানা: ${order.address}, ${order.district}\nপেমেন্ট: ${order.paymentMethod}\nপণ্য:\n${order.items.map((i) => `- ${i.name} (${i.variantLabel}) x${i.quantity} = ৳${i.unitPrice * i.quantity}`).join('\n')}\nসর্বমোট: ৳${order.total}`;

  if (state.notif.tgToken && state.notif.tgChatId) {
    fetch(`https://api.telegram.org/bot${state.notif.tgToken}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: state.notif.tgChatId, text: summary }),
    }).catch(() => {});
  }

  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(summary)}`;
  document.getElementById('checkoutContent').innerHTML = `
    <div style="text-align:center;padding:12px 0">
      <h3 style="color:var(--primary)">ধন্যবাদ! আপনার অর্ডার (${order.id}) গৃহীত হয়েছে</h3>
      <p style="margin:8px 0 18px;font-size:14px;color:var(--muted)">মোট বিল: ৳${order.total}</p>
      <a href="${waUrl}" target="_blank" rel="noopener" class="primary-btn" style="width:100%;height:44px;margin-bottom:10px">WhatsApp-এ অর্ডার রসিদ পাঠান</a>
      <button type="button" class="outline-btn" style="width:100%;height:42px" onclick="closeModal('checkoutModal');openModal('trackModal')">অর্ডার স্ট্যাটাস দেখুন</button>
    </div>`;
}

function handleTrackOrder(e) {
  e.preventDefault();
  const q = document.getElementById('trackInput').value.trim().toLowerCase();
  const found = state.orders.filter((o) => o.id.toLowerCase() === q || o.customerPhone.includes(q));
  renderTrackResults(found);
}

function renderTrackResults(list) {
  const el = document.getElementById('trackResults');
  if (list.length === 0) {
    el.innerHTML = '<p style="color:var(--muted);font-size:14px">কোনো অর্ডার পাওয়া যায়নি।</p>';
    return;
  }
  el.innerHTML = list.map((o) => `
    <div class="order-card">
      <div style="display:flex;justify-content:space-between;font-weight:700">
        <span>${o.id}</span><span style="color:var(--primary)">${o.status}</span>
      </div>
      <div style="font-size:12px;color:var(--muted);margin:4px 0">${o.customerName} · ${o.customerPhone} · ${o.createdAt}</div>
      <div style="font-size:13px;font-weight:700">মোট: ৳${o.total}</div>
    </div>`).join('');
}

function renderAuthModal() {
  const box = document.getElementById('authContent');
  if (state.user) {
    box.innerHTML = `<p style="margin-bottom:12px">লগইন করা আছেন: <b>${state.user.name}</b> (${state.user.phone})</p>
      <button type="button" class="outline-btn" style="width:100%;height:40px" onclick="state.user=null;saveState();updateCartBadge();closeModal('authModal')">লগ আউট</button>`;
    return;
  }
  box.innerHTML = `
    <form class="form-grid" onsubmit="event.preventDefault();state.user={name:uName.value,phone:uPhone.value};saveState();updateCartBadge();closeModal('authModal')">
      <input type="text" id="uName" required placeholder="আপনার নাম" />
      <input type="tel" id="uPhone" required placeholder="মোবাইল নম্বর" />
      <button type="submit" class="primary-btn" style="height:42px">সাইন ইন / সংরক্ষণ করুন</button>
    </form>`;
}

function renderAdminModal() {
  const box = document.getElementById('adminContent');
  if (!state.adminUnlocked) {
    box.innerHTML = `
      <form class="form-grid" style="max-width:340px;margin:12px auto" onsubmit="verifyAdmin(event)">
        <p style="font-size:13px;color:var(--muted)">অ্যাডমিন পাসওয়ার্ড দিয়ে প্রবেশ করুন:</p>
        <input type="password" id="adminPassInput" required placeholder="অ্যাডমিন পাসওয়ার্ড লিখুন" />
        <p id="adminErr" style="color:#dc2626;font-size:12px;display:none">ভুল পাসওয়ার্ড!</p>
        <button type="submit" class="primary-btn" style="height:42px">প্রবেশ করুন</button>
      </form>`;
    return;
  }

  const tabs = `
    <div class="tab-bar">
      <button type="button" class="tab-btn ${state.adminTab === 'orders' ? 'active' : ''}" onclick="state.adminTab='orders';renderAdminModal()">অর্ডারসমূহ (${state.orders.length})</button>
      <button type="button" class="tab-btn ${state.adminTab === 'notif' ? 'active' : ''}" onclick="state.adminTab='notif';renderAdminModal()">টেলিগ্রাম নোটিফিকেশন</button>
      <button type="button" class="tab-btn ${state.adminTab === 'products' ? 'active' : ''}" onclick="state.adminTab='products';renderAdminModal()">নতুন পণ্য যোগ</button>
    </div>`;

  if (state.adminTab === 'orders') {
    box.innerHTML = tabs + (state.orders.length === 0 ? '<p style="color:var(--muted)">এখনো কোনো অর্ডার আসেনি।</p>' : state.orders.map((o, i) => `
      <div class="order-card">
        <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;align-items:center">
          <b>${o.id} — ${o.customerName} (${o.customerPhone})</b>
          <select class="select-input" onchange="state.orders[${i}].status=this.value;saveState()">
            ${['অর্ডার গৃহীত', 'নিশ্চিত হয়েছে', 'প্যাকিং চলছে', 'কুরিয়ারে পাঠানো হয়েছে', 'ডেলিভারি সম্পন্ন', 'বাতিল হয়েছে'].map((s) => `<option ${o.status === s ? 'selected' : ''}>${s}</option>`).join('')}
          </select>
        </div>
        <p style="font-size:12px;color:var(--muted);margin-top:4px">${o.address}, ${o.district} · মো