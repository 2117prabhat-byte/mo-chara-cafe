/* ==========================================================================
   MO CHARA CAFE — Shared App Logic
   Cart (localStorage) · Drawer · Nav · Toast · Reveal · Checkout
   Depends on: site-config.js, menu.js, art.js
   ========================================================================== */

(function () {
  "use strict";

  const CART_KEY = "mc_cart_v1";
  const ORDER_KEY = "mc_last_order_v1";

  /* ------------------------------------------------------------------
     Cart state
     ------------------------------------------------------------------ */
  let cart = loadCart();

  function loadCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.filter((l) => l && l.id) : [];
    } catch {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      /* storage blocked — cart still works in-memory */
    }
  }

  function lineFor(id) {
    return cart.find((l) => l.id === id);
  }

  function addToCart(id, qty = 1) {
    const item = findMenuItem(id);
    if (!item) return null;
    const line = lineFor(id);
    if (line) line.qty += qty;
    else cart.push({ id, qty });
    saveCart();
    renderCart();
    return item;
  }

  function setQty(id, qty) {
    const line = lineFor(id);
    if (!line) return;
    if (qty <= 0) cart = cart.filter((l) => l.id !== id);
    else line.qty = Math.min(qty, 99);
    saveCart();
    renderCart();
  }

  function removeLine(id) {
    cart = cart.filter((l) => l.id !== id);
    saveCart();
    renderCart();
  }

  function clearCart() {
    cart = [];
    saveCart();
    renderCart();
  }

  /** Cart subtotal in rupees. */
  function subtotal() {
    return cart.reduce((sum, line) => {
      const item = findMenuItem(line.id);
      return sum + (item ? item.price * line.qty : 0);
    }, 0);
  }

  function cartCount() {
    return cart.reduce((n, l) => n + l.qty, 0);
  }

  /* ------------------------------------------------------------------
     Shared footer / header rendering
     ------------------------------------------------------------------ */
  function renderShared() {
    // Topbar hours + phone
    const topOpen = document.querySelector("[data-site-hours]");
    const topPhone = document.querySelector("[data-site-phone]");
    const topWa = document.querySelector("[data-site-whatsapp]");
    if (topOpen) topOpen.textContent = SITE.hours;
    if (topPhone) {
      topPhone.textContent = SITE.phone;
      topPhone.href = SITE_UTILS.phoneLink();
    }
    if (topWa) {
      topWa.href = SITE_UTILS.whatsappLink(
        `Hi ${SITE.brand}! I'd like to place an order.`
      );
      topWa.target = "_blank";
      topWa.rel = "noopener";
    }

    // Footer
    document.querySelectorAll("[data-site-address]").forEach((el) => {
      el.textContent = SITE.address;
    });
    document.querySelectorAll("[data-site-hours-long]").forEach((el) => {
      el.innerHTML = `Mon – Fri: <strong>${SITE.hours}</strong><br>Sat – Sun: <strong>${SITE.hoursWeekend}</strong>`;
    });
    document.querySelectorAll("[data-site-phone-text]").forEach((el) => {
      el.textContent = SITE.phone;
      el.href = SITE_UTILS.phoneLink();
    });
    document.querySelectorAll("[data-site-instagram-text]").forEach((el) => {
      el.textContent = SITE.instagram;
      el.href = SITE_UTILS.instagramUrl();
      el.target = "_blank";
      el.rel = "noopener";
    });
    document.querySelectorAll("[data-site-instagram-link]").forEach((el) => {
      el.href = SITE_UTILS.instagramUrl();
      el.target = "_blank";
      el.rel = "noopener";
    });
    document.querySelectorAll("[data-site-wa-link]").forEach((el) => {
      el.href = SITE_UTILS.whatsappLink(
        `Hi ${SITE.brand}! I'd like to place an order.`
      );
      el.target = "_blank";
      el.rel = "noopener";
    });
    document.querySelectorAll("[data-site-maps]").forEach((el) => {
      el.href = SITE.mapsUrl;
      el.target = "_blank";
      el.rel = "noopener";
    });
    document.querySelectorAll("[data-site-email]").forEach((el) => {
      el.textContent = SITE.email;
      el.href = `mailto:${SITE.email}`;
    });
    document.querySelectorAll("[data-year]").forEach((el) => {
      el.textContent = new Date().getFullYear();
    });
  }

  /* ------------------------------------------------------------------
     Toast
     ------------------------------------------------------------------ */
  let toastTimer;
  function toast(message, iconName = "check") {
    let el = document.querySelector(".toast");
    if (!el) {
      el = document.createElement("div");
      el.className = "toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    el.innerHTML = `${ART.icon(iconName, 20)}${message}`;
    el.dataset.show = "true";
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.dataset.show = "false";
    }, 2400);
  }

  /* ------------------------------------------------------------------
     Drawer
     ------------------------------------------------------------------ */
  function drawerEls() {
    return {
      drawer: document.querySelector("[data-drawer]"),
      backdrop: document.querySelector("[data-drawer-backdrop]"),
      body: document.querySelector("[data-drawer-body]"),
      foot: document.querySelector("[data-drawer-foot]"),
    };
  }

  function openDrawer() {
    const { drawer, backdrop } = drawerEls();
    if (!drawer) return;
    drawer.dataset.open = "true";
    if (backdrop) backdrop.dataset.open = "true";
    document.body.style.overflow = "hidden";
    const close = drawer.querySelector(".drawer__close");
    if (close) close.focus();
    trapFocus(drawer);
  }

  function closeDrawer() {
    const { drawer, backdrop } = drawerEls();
    if (!drawer) return;
    drawer.dataset.open = "false";
    if (backdrop) backdrop.dataset.open = "false";
    document.body.style.overflow = "";
    releaseFocus(drawer);
  }

  /** Distance in km used for delivery maths — read from the order form if present. */
  function currentDistance() {
    const el = document.querySelector("[data-distance]");
    if (!el) return 0;
    const v = Number(el.value);
    return Number.isFinite(v) && v > 0 ? v : 0;
  }

  function renderCart() {
    const count = cartCount();
    const sub = subtotal();

    // Header button badge
    document.querySelectorAll("[data-cart-count]").forEach((el) => {
      el.textContent = count;
      el.dataset.empty = count === 0 ? "true" : "false";
    });

    const { body, foot } = drawerEls();
    if (!body) return;

    if (count === 0) {
      body.innerHTML = `
        <div class="drawer__empty">
          ${ART.beanGrid()}
          <h3 style="margin-top:1rem">Your cart is empty</h3>
          <p>Pick something warm — we brew to order.</p>
          <a class="btn btn--caramel" href="menu.html" data-close-drawer>Browse the menu</a>
        </div>`;
      if (foot) foot.innerHTML = "";
      bindDrawerDelegates();
      return;
    }

    body.innerHTML = cart
      .map((line) => {
        const item = findMenuItem(line.id);
        if (!item) return "";
        const dm = dietMeta(item.diet);
        return `
        <div class="cart-line" data-line="${item.id}">
          <div>
            <div class="cart-line__name">${item.name}</div>
            <div class="cart-line__meta">
              ${SITE_UTILS.money(item.price)} each
              ${dm.label ? `· ${dm.label}` : ""}
            </div>
          </div>
          <div class="cart-line__right">
            <span class="cart-line__price">${SITE_UTILS.money(item.price * line.qty)}</span>
            <div class="qty">
              <button type="button" data-act="dec" aria-label="Decrease ${item.name}">−</button>
              <span>${line.qty}</span>
              <button type="button" data-act="inc" aria-label="Increase ${item.name}">+</button>
            </div>
            <button type="button" class="menu-item__add" data-act="rm" aria-label="Remove ${item.name}" style="width:30px;height:30px">${ART.icon("x", 15)}</button>
          </div>
        </div>`;
      })
      .join("");

    if (foot) {
      const distance = currentDistance();
      const fee = SITE_UTILS.deliveryFee(sub, distance);
      const canOrder = fee !== null;
      const feeLine =
        fee === null
          ? `<div class="sum-row"><span>Delivery</span><span>—</span></div>`
          : fee === 0
          ? `<div class="sum-row sum-row--free"><span>Delivery</span><span>FREE</span></div>`
          : `<div class="sum-row"><span>Delivery</span><span>${SITE_UTILS.money(fee)}</span></div>`;
      const total = canOrder ? sub + fee : sub;

      foot.innerHTML = `
        <div class="sum-row"><span>Subtotal</span><span>${SITE_UTILS.money(sub)}</span></div>
        ${feeLine}
        <div class="sum-row sum-row--total"><span>Total</span><span>${SITE_UTILS.money(total)}</span></div>
        <p class="drawer__note">${
          canOrder
            ? fee === 0
              ? "Free delivery unlocked 🎉 Pay by UPI on delivery or order online."
              : `${SITE_UTILS.money(fee)} delivery · free above ${SITE_UTILS.money(SITE.delivery.freeAbove)}`
            : `Minimum order is ${SITE_UTILS.money(SITE.delivery.minOrder)}. Add a little more to continue.`
        }</p>
        <a class="btn btn--terra btn--block" href="order.html" ${canOrder ? "" : "aria-disabled=\"true\""} data-close-drawer>
          ${ART.icon("cart", 18)} Proceed to checkout
        </a>`;
    }

    bindDrawerDelegates();
  }

  function bindDrawerDelegates() {
    const { body, foot } = drawerEls();
    if (!body) return;

    body.querySelectorAll("[data-act]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const lineEl = btn.closest("[data-line]");
        const id = lineEl?.dataset.line;
        if (!id) return;
        const line = lineFor(id);
        if (!line) return;
        const act = btn.dataset.act;
        if (act === "inc") setQty(id, line.qty + 1);
        else if (act === "dec") setQty(id, line.qty - 1);
        else if (act === "rm") {
          removeLine(id);
          toast("Removed from cart", "x");
        }
        e.preventDefault();
      });
    });

    foot?.querySelectorAll("[data-close-drawer]").forEach((a) => {
      a.addEventListener("click", () => closeDrawer());
    });
  }

  /* ------------------------------------------------------------------
     Global event wiring
     ------------------------------------------------------------------ */
  function wire() {
    // Add-to-cart buttons anywhere on the page
    document.addEventListener("click", (e) => {
      const addBtn = e.target.closest("[data-add]");
      if (addBtn) {
        e.preventDefault();
        const id = addBtn.dataset.add;
        const item = addToCart(id, 1);
        if (item) {
          addBtn.dataset.added = "true";
          addBtn.innerHTML = ART.icon("check", 18);
          setTimeout(() => {
            addBtn.dataset.added = "false";
            addBtn.innerHTML = ART.icon("plus", 18);
          }, 1100);
          toast(`${item.name} added`, "cart");
        }
        return;
      }

      // Open drawer
      if (e.target.closest("[data-open-cart]")) {
        e.preventDefault();
        openDrawer();
        return;
      }

      // Close drawer
      if (e.target.closest("[data-close-drawer]")) {
        e.preventDefault();
        closeDrawer();
        return;
      }

      // Mobile nav toggle
      const burger = e.target.closest("[data-nav-toggle]");
      if (burger) {
        e.preventDefault();
        const links = document.querySelector(".nav__links");
        if (links) {
          const open = links.dataset.open === "true";
          links.dataset.open = open ? "false" : "true";
          burger.setAttribute("aria-expanded", open ? "false" : "true");
          if (!open) trapFocus(links);
          else releaseFocus(links);
        }
        return;
      }

      // Close mobile nav on link click
      if (e.target.closest(".nav__links a")) {
        const links = document.querySelector(".nav__links");
        if (links) links.dataset.open = "false";
      }
    });

    // Backdrop + close button + Escape
    document.addEventListener("click", (e) => {
      const backdrop = document.querySelector("[data-drawer-backdrop]");
      if (backdrop && e.target === backdrop) closeDrawer();
      if (e.target.closest(".drawer__close")) closeDrawer();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeDrawer();
        const links = document.querySelector(".nav__links");
        if (links) links.dataset.open = "false";
      }
    });

    // Distance change → recompute delivery maths
    document.addEventListener("change", (e) => {
      if (e.target.matches("[data-distance]")) renderCart();
    });

    // Scroll reveal
    const io = "IntersectionObserver" in window
      ? new IntersectionObserver(
          (entries) => {
            entries.forEach((en) => {
              if (en.isIntersecting) {
                en.target.classList.add("is-in");
                io.unobserve(en.target);
              }
            });
          },
          { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
        )
      : null;

    document.querySelectorAll(".reveal").forEach((el) => {
      if (io) io.observe(el);
      else el.classList.add("is-in");
    });
  }

  /* ------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------ */
  function init() {
    renderShared();
    wire();
    renderCart();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  /* ------------------------------------------------------------------
     Focus trap utility (for drawer & mobile nav)
     ------------------------------------------------------------------ */
  function trapFocus(element) {
    const focusable = element.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    element._trapHandler = function(e) {
      if (e.key !== "Tab") return;
      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    element.addEventListener("keydown", element._trapHandler);
  }

  function releaseFocus(element) {
    if (element._trapHandler) {
      element.removeEventListener("keydown", element._trapHandler);
      delete element._trapHandler;
    }
  }

  /* ------------------------------------------------------------------
     Cart multi-tab sync
     ------------------------------------------------------------------ */
  window.addEventListener("storage", (e) => {
    if (e.key === CART_KEY) {
      cart = loadCart();
      renderCart();
    }
  });

  /* ------------------------------------------------------------------
     Public API — used by order.html / menu.html
     ------------------------------------------------------------------ */
  window.MC = {
    cart: () => cart,
    addToCart,
    setQty,
    removeLine,
    clearCart,
    subtotal,
    cartCount,
    renderCart,
    openDrawer,
    closeDrawer,
    toast,
    currentDistance,
    saveOrder(order) {
      try {
        localStorage.setItem(ORDER_KEY, JSON.stringify(order));
      } catch {
        /* ignore */
      }
    },
    lastOrder() {
      try {
        return JSON.parse(localStorage.getItem(ORDER_KEY) || "null");
      } catch {
        return null;
      }
    },
  };
})();
