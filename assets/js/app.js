/* =========================================================
   GRADI Pizzería Napoletana — App logic
   Cart · Quantity · Reviews · i18n (EN/ES) · UI
   ========================================================= */
(function () {
  "use strict";

  /* ---------- State ---------- */
  let lang = localStorage.getItem("gradi_lang") || "en";
  let cart = JSON.parse(localStorage.getItem("gradi_cart") || "{}");      // {id:qty}
  let activeCat = "pizzas";
  let formStars = 0;

  const $ = (s, ctx = document) => ctx.querySelector(s);
  const $$ = (s, ctx = document) => Array.from(ctx.querySelectorAll(s));

  /* Flat lookup of every purchasable item by id */
  const ITEMS = {};
  ["pizzas", "starters", "desserts", "drinks"].forEach((cat) =>
    MENU[cat].forEach((it) => (ITEMS[it.id] = { ...it, cat }))
  );

  const t = (key) => (I18N[lang] && I18N[lang][key]) || key;
  const money = (n) => "€" + n.toFixed(2);

  /* ---------- i18n ---------- */
  function applyLang() {
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
    $$("[data-i18n-ph]").forEach((el) => (el.placeholder = t(el.dataset.i18nPh)));
    $$(".lang-switch button").forEach((b) =>
      b.classList.toggle("active", b.dataset.lang === lang)
    );
    renderMenu();
    renderReviews();
    renderCart();
    localStorage.setItem("gradi_lang", lang);
  }

  /* ---------- Menu rendering ---------- */
  function tagChip(tag) {
    return `<span class="chip ${tag}">${t("tag." + tag)}</span>`;
  }

  function renderMenu() {
    const grid = $("#menuGrid");
    const list = MENU[activeCat] || [];
    grid.innerHTML = list
      .map((it) => {
        const qty = cart[it.id] || 0;
        if (activeCat === "drinks") {
          return `
          <div class="card drink">
            <div class="card-img">${it.icon}</div>
            <div class="card-body">
              <div class="card-title"><h3>${it.name[lang]}</h3><span class="card-price">${money(it.price)}</span></div>
              <p class="card-desc">${it.desc[lang]}</p>
              <div class="card-foot">
                <div class="qty" data-id="${it.id}">
                  <button data-act="dec">−</button><span>${qty}</span><button data-act="inc">+</button>
                </div>
                <button class="add-btn" data-add="${it.id}">${t("menu.add")}</button>
              </div>
            </div>
          </div>`;
        }
        const tags = (it.tags || []).map(tagChip).join("");
        return `
        <div class="card">
          <div class="card-img">
            <img src="${it.img}" alt="${it.name[lang]}" loading="lazy" />
            <div class="card-tags">${tags}</div>
          </div>
          <div class="card-body">
            <div class="card-title"><h3>${it.name[lang]}</h3><span class="card-price">${money(it.price)}</span></div>
            <p class="card-desc">${it.desc[lang]}</p>
            <div class="card-foot">
              <div class="qty" data-id="${it.id}">
                <button data-act="dec">−</button><span>${qty}</span><button data-act="inc">+</button>
              </div>
              <button class="add-btn" data-add="${it.id}">${t("menu.add")}</button>
            </div>
          </div>
        </div>`;
      })
      .join("");
  }

  /* ---------- Cart ---------- */
  function saveCart() {
    localStorage.setItem("gradi_cart", JSON.stringify(cart));
  }
  function cartCount() {
    return Object.values(cart).reduce((a, b) => a + b, 0);
  }
  function cartTotal() {
    return Object.entries(cart).reduce(
      (sum, [id, q]) => sum + (ITEMS[id] ? ITEMS[id].price * q : 0),
      0
    );
  }
  function addToCart(id, n = 1) {
    cart[id] = (cart[id] || 0) + n;
    if (cart[id] <= 0) delete cart[id];
    saveCart();
    renderCart();
    renderMenu();
  }
  function setQty(id, q) {
    if (q <= 0) delete cart[id];
    else cart[id] = q;
    saveCart();
    renderCart();
    renderMenu();
  }

  function renderCart() {
    $("#cartCount").textContent = cartCount();
    $("#cartTotal").textContent = money(cartTotal());
    const box = $("#cartItems");
    const ids = Object.keys(cart);
    if (!ids.length) {
      box.innerHTML = `<p class="cart-empty">${t("cart.empty")}</p>`;
      return;
    }
    box.innerHTML = ids
      .map((id) => {
        const it = ITEMS[id];
        if (!it) return "";
        const q = cart[id];
        const thumb = it.img
          ? `<img src="${it.img}" alt="">`
          : `<div style="width:64px;height:64px;border-radius:10px;background:linear-gradient(135deg,#1c1c1c,#333);display:flex;align-items:center;justify-content:center;font-size:1.8rem">${it.icon || "🍽️"}</div>`;
        return `
        <div class="cart-item">
          ${thumb}
          <div class="ci-info">
            <h4>${it.name[lang]}</h4>
            <span class="ci-price">${money(it.price)} ${t("cart.each")}</span>
            <div class="ci-controls">
              <div class="qty" data-id="${id}">
                <button data-act="dec">−</button><span>${q}</span><button data-act="inc">+</button>
              </div>
              <button class="ci-remove" data-remove="${id}">✕</button>
            </div>
          </div>
          <div class="ci-line">${money(it.price * q)}</div>
        </div>`;
      })
      .join("");
  }

  function openCart(open) {
    $("#cartDrawer").classList.toggle("open", open);
    $("#cartOverlay").classList.toggle("open", open);
    $("#cartDrawer").setAttribute("aria-hidden", String(!open));
  }

  /* ---------- Reviews ---------- */
  function getReviews() {
    const stored = localStorage.getItem("gradi_reviews");
    if (stored) return JSON.parse(stored);
    // seed on first run
    const seeded = SEED_REVIEWS.map((r) => ({
      name: r.name,
      rating: r.rating,
      text: r.text[lang],
      bi: r.text, // keep bilingual for seeds
    }));
    return seeded;
  }
  function saveReviews(list) {
    localStorage.setItem("gradi_reviews", JSON.stringify(list));
  }
  function stars(n) {
    return "★".repeat(n) + "☆".repeat(5 - n);
  }
  function renderReviews() {
    const list = getReviews();
    const box = $("#reviewsList");
    if (!list.length) {
      box.innerHTML = `<p class="cart-empty">${t("reviews.empty")}</p>`;
      return;
    }
    box.innerHTML = list
      .map((r) => {
        const txt = r.bi ? r.bi[lang] : r.text; // seeds switch language
        return `
        <div class="review">
          <div class="review-top">
            <span class="review-name">${escapeHtml(r.name)}</span>
            <span class="review-stars">${stars(r.rating)}</span>
          </div>
          <p class="review-text">${escapeHtml(txt)}</p>
        </div>`;
      })
      .join("");
  }
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
    );
  }

  /* ---------- Toast ---------- */
  let toastTimer;
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  /* ---------- Events ---------- */
  function bind() {
    // language
    $("#langSwitch").addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (b) { lang = b.dataset.lang; applyLang(); }
    });

    // menu tabs
    $("#menuTabs").addEventListener("click", (e) => {
      const b = e.target.closest(".tab");
      if (!b) return;
      activeCat = b.dataset.cat;
      $$("#menuTabs .tab").forEach((x) => x.classList.toggle("active", x === b));
      renderMenu();
    });

    // menu grid: qty +/- and add
    $("#menuGrid").addEventListener("click", (e) => {
      const qtyWrap = e.target.closest(".qty");
      if (qtyWrap && e.target.dataset.act) {
        const id = qtyWrap.dataset.id;
        const delta = e.target.dataset.act === "inc" ? 1 : -1;
        addToCart(id, delta);
        return;
      }
      const addBtn = e.target.closest("[data-add]");
      if (addBtn) {
        const id = addBtn.dataset.add;
        if (!cart[id]) addToCart(id, 1); else { renderCart(); }
        addBtn.textContent = t("menu.added");
        addBtn.classList.add("added");
        toast(ITEMS[id].name[lang] + " · " + t("menu.added"));
        setTimeout(() => { addBtn.textContent = t("menu.add"); addBtn.classList.remove("added"); }, 1200);
      }
    });

    // cart drawer controls
    $("#cartItems").addEventListener("click", (e) => {
      const rm = e.target.closest("[data-remove]");
      if (rm) { setQty(rm.dataset.remove, 0); return; }
      const qtyWrap = e.target.closest(".qty");
      if (qtyWrap && e.target.dataset.act) {
        const id = qtyWrap.dataset.id;
        const cur = cart[id] || 0;
        setQty(id, cur + (e.target.dataset.act === "inc" ? 1 : -1));
      }
    });

    $("#cartToggle").addEventListener("click", () => openCart(true));
    $("#cartClose").addEventListener("click", () => openCart(false));
    $("#cartOverlay").addEventListener("click", () => openCart(false));
    $("#clearCart").addEventListener("click", () => { cart = {}; saveCart(); renderCart(); renderMenu(); });
    $("#checkoutBtn").addEventListener("click", () => {
      if (!cartCount()) { toast(t("cart.empty")); return; }
      cart = {}; saveCart(); renderCart(); renderMenu();
      openCart(false);
      toast(t("cart.success"));
    });

    // star input
    const starWrap = $("#starInput");
    starWrap.addEventListener("click", (e) => {
      if (e.target.dataset.v) {
        formStars = +e.target.dataset.v;
        paintStars(formStars);
      }
    });
    starWrap.addEventListener("mouseover", (e) => {
      if (e.target.dataset.v) paintStars(+e.target.dataset.v);
    });
    starWrap.addEventListener("mouseout", () => paintStars(formStars));

    // review form
    $("#reviewForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#revName").value.trim();
      const text = $("#revText").value.trim();
      const msg = $("#revMsg");
      if (!name || !text || !formStars) {
        msg.textContent = t("reviews.form.error");
        msg.className = "form-msg error";
        return;
      }
      const list = getReviews();
      list.unshift({ name, rating: formStars, text });
      saveReviews(list);
      renderReviews();
      e.target.reset();
      formStars = 0;
      paintStars(0);
      msg.textContent = t("reviews.form.thanks");
      msg.className = "form-msg ok";
      setTimeout(() => { msg.textContent = ""; }, 3000);
    });

    // mobile nav (burger + X animation, close on link / outside click)
    const burger = $("#burger");
    const navLinks = $("#navLinks");
    const toggleNav = (open) => {
      const willOpen = open !== undefined ? open : !navLinks.classList.contains("open");
      navLinks.classList.toggle("open", willOpen);
      burger.classList.toggle("active", willOpen);
      document.body.style.overflow = willOpen ? "hidden" : "";
    };
    burger.addEventListener("click", (e) => { e.stopPropagation(); toggleNav(); });
    $$("#navLinks a").forEach((a) => a.addEventListener("click", () => toggleNav(false)));
    document.addEventListener("click", (e) => {
      if (navLinks.classList.contains("open") &&
          !navLinks.contains(e.target) && !burger.contains(e.target)) {
        toggleNav(false);
      }
    });
    // reset nav state when resizing back to desktop
    window.addEventListener("resize", () => {
      if (window.innerWidth > 760) toggleNav(false);
    });

    // navbar scroll style
    const nav = $("#navbar");
    const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    onScroll();
  }

  function paintStars(n) {
    $$("#starInput span").forEach((s) =>
      s.classList.toggle("on", +s.dataset.v <= n)
    );
  }

  /* ---------- Init ---------- */
  $("#year").textContent = new Date().getFullYear();
  bind();
  applyLang();
})();
