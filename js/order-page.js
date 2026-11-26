/* ==========================================================================
   MO CHARA CAFE — Order page wiring
   Form validation · delivery maths · UPI deep link · success modal
   ========================================================================== */

(function () {
  "use strict";

  /* ---- Nav / shared icons ------------------------------------------ */
  const mark = document.getElementById("brandMark");
  if (mark) mark.innerHTML = ART.icon("chef", 26);
  document.querySelectorAll("[data-brand-mark]").forEach((el) => {
    el.innerHTML = ART.icon("chef", 26);
  });
  const cartIcon = document.getElementById("cartIcon");
  if (cartIcon) cartIcon.innerHTML = ART.icon("cart", 18);
  const burgerIcon = document.getElementById("burgerIcon");
  if (burgerIcon) burgerIcon.innerHTML = ART.icon("book", 20);
  document.querySelectorAll("[data-ico]").forEach((el) => {
    el.innerHTML = ART.icon(el.dataset.ico, 24);
  });
  document.getElementById("igIcon").innerHTML = ART.icon("ig", 20);
  document.getElementById("waIcon").innerHTML = ART.icon("wa", 20);
  document.getElementById("mapIcon").innerHTML = ART.icon("pin", 20);
  document.getElementById("waFloatIcon").innerHTML = ART.icon("wa", 26);

  /* ---- Refs -------------------------------------------------------- */
  const itemsEl = document.getElementById("orderItems");
  const summaryLines = document.getElementById("summaryLines");
  const sumSub = document.getElementById("sumSub");
  const sumDiscountRow = document.getElementById("sumDiscountRow");
  const sumDiscount = document.getElementById("sumDiscount");
  const sumDeliveryRow = document.getElementById("sumDeliveryRow");
  const sumDelivery = document.getElementById("sumDelivery");
  const sumTotal = document.getElementById("sumTotal");
  const deliveryNote = document.getElementById("deliveryNote");
  const deliveryBlock = document.getElementById("deliveryBlock");
  const upiNote = document.getElementById("upiNote");
  const promoInput = document.getElementById("promo");
  const promoMsg = document.getElementById("promoMsg");
  const promoApply = document.getElementById("promoApply");
  const placeOrder = document.getElementById("placeOrder");

  const methodRadios = document.querySelectorAll('input[name="method"]');
  const paymentRadios = document.querySelectorAll('input[name="payment"]');

  const successModal = document.getElementById("successModal");
  const successBody = document.getElementById("successBody");
  const modalBackdrop = document.querySelector("[data-modal-backdrop]");
  const successClose = document.getElementById("successClose");

  /* ---- State ------------------------------------------------------- */
  let promoCode = "";
  let discount = 0;

  /* ---- Promo codes (hardcoded for the demo) ------------------------ */
  const PROMOS = {
    CAMPUS10: { percent: 10, label: "Student 10% off" },
    WELCOME: { flat: 50, label: "Welcome ₹50 off" },
    COMBO15: { percent: 15, label: "Combo 15% off" },
  };

  function validatePromo(code) {
    const p = PROMOS[code.toUpperCase()];
    if (!p) return null;
    return p;
  }

  /* ---- Render helpers ---------------------------------------------- */
  function renderOrderItems() {
    const cart = MC.cart();
    if (!cart.length) {
      itemsEl.innerHTML = `
        <div class="drawer__empty" style="padding:2rem 1rem">
          ${ART.beanGrid()}
          <h3 style="margin-top:1rem">Your cart is empty</h3>
          <p>Add something from the <a href="menu.html">menu</a> first.</p>
        </div>`;
      return;
    }
    itemsEl.innerHTML = cart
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

    // Bind quantity buttons
    itemsEl.querySelectorAll("[data-act]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const lineEl = btn.closest("[data-line]");
        const id = lineEl?.dataset.line;
        if (!id) return;
        const line = MC.cart().find((l) => l.id === id);
        if (!line) return;
        if (btn.dataset.act === "inc") MC.setQty(id, line.qty + 1);
        else if (btn.dataset.act === "dec") MC.setQty(id, line.qty - 1);
        else if (btn.dataset.act === "rm") {
          MC.removeLine(id);
          MC.toast("Removed", "x");
        }
        renderAll();
      });
    });
  }

  function distance() {
    const v = Number(document.getElementById("distance").value);
    return Number.isFinite(v) && v > 0 ? v : 0;
  }

  function isDelivery() {
    return document.querySelector('input[name="method"]:checked')?.value === "delivery";
  }

  function paymentMethod() {
    return document.querySelector('input[name="payment"]:checked')?.value || "upi";
  }

  function recompute() {
    const sub = MC.subtotal();
    const d = isDelivery() ? distance() : 0;
    const fee = SITE_UTILS.deliveryFee(sub, d);

    let disc = 0;
    if (promoCode) {
      const p = PROMOS[promoCode.toUpperCase()];
      if (p) {
        if (p.percent) disc = Math.round(sub * p.percent / 100);
        else if (p.flat) disc = p.flat;
        disc = Math.min(disc, sub); // can't discount more than subtotal
      }
    }

    const afterDisc = sub - disc;
    const finalFee = SITE_UTILS.deliveryFee(afterDisc, d);
    const total = afterDisc + (finalFee === null ? 0 : finalFee);

    // Update summary
    sumSub.textContent = SITE_UTILS.money(sub);
    if (disc > 0) {
      sumDiscountRow.style.display = "flex";
      sumDiscount.textContent = `− ${SITE_UTILS.money(disc)}`;
    } else {
      sumDiscountRow.style.display = "none";
    }
    if (fee === null) {
      sumDeliveryRow.style.display = "flex";
      sumDelivery.textContent = "—";
    } else if (fee === 0) {
      sumDeliveryRow.style.display = "flex";
      sumDelivery.textContent = "FREE";
      sumDelivery.classList.add("sum-row--free");
    } else {
      sumDeliveryRow.style.display = "flex";
      sumDelivery.textContent = SITE_UTILS.money(fee);
      sumDelivery.classList.remove("sum-row--free");
    }
    sumTotal.textContent = SITE_UTILS.money(total);

    // Delivery note
    if (!isDelivery()) {
      deliveryNote.textContent = "You'll pick this up at the counter — no delivery charge.";
      deliveryNote.style.borderLeftColor = "var(--olive)";
    } else if (fee === null) {
      deliveryNote.textContent = `Minimum order is ${SITE_UTILS.money(SITE.delivery.minOrder)}. Add a little more to unlock delivery.`;
      deliveryNote.style.borderLeftColor = "var(--terra)";
    } else if (fee === 0) {
      deliveryNote.textContent = "🎉 Free delivery unlocked! Your order ships at no extra cost.";
      deliveryNote.style.borderLeftColor = "var(--olive)";
    } else {
      deliveryNote.textContent = `Delivery: ${SITE_UTILS.money(fee)} (${d} km). Free above ${SITE_UTILS.money(SITE.delivery.freeAbove)} inside campus.`;
      deliveryNote.style.borderLeftColor = "var(--caramel)";
    }

    // Place order button
    const canOrder = sub >= SITE.delivery.minOrder && (!isDelivery() || fee !== null);
    placeOrder.disabled = !canOrder;
    placeOrder.textContent = canOrder ? "Place order" : `Minimum order ${SITE_UTILS.money(SITE.delivery.minOrder)}`;
  }

  function renderSummaryLines() {
    const cart = MC.cart();
    if (!cart.length) {
      summaryLines.innerHTML = '<div class="summary__empty">Add items from the menu</div>';
      return;
    }
    summaryLines.innerHTML = cart
      .map((line) => {
        const item = findMenuItem(line.id);
        if (!item) return "";
        return `
        <div class="summary__line">
          <span>${item.name} × ${line.qty}</span>
          <span>${SITE_UTILS.money(item.price * line.qty)}</span>
        </div>`;
      })
      .join("");
  }

  function renderAll() {
    renderOrderItems();
    renderSummaryLines();
    recompute();
  }

  /* ---- Events ------------------------------------------------------ */
  // Method toggle
  methodRadios.forEach((r) =>
    r.addEventListener("change", () => {
      deliveryBlock.style.display = r.value === "delivery" ? "block" : "none";
      renderAll();
    })
  );

  // Distance input
  document.getElementById("distance").addEventListener("input", renderAll);

  // Payment toggle
  paymentRadios.forEach((r) =>
    r.addEventListener("change", () => {
      upiNote.style.display = r.value === "upi" ? "block" : "none";
    })
  );

  // Promo
  promoApply.addEventListener("click", () => {
    const code = promoInput.value.trim().toUpperCase();
    const p = validatePromo(code);
    if (!p) {
      promoMsg.textContent = "Invalid code";
      promoMsg.style.color = "var(--nonveg)";
      return;
    }
    promoCode = code;
    discount = p.percent ? Math.round(MC.subtotal() * p.percent / 100) : p.flat || 0;
    promoMsg.textContent = `Applied: ${p.label}`;
    promoMsg.style.color = "var(--olive)";
    renderAll();
  });
  promoInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      promoApply.click();
    }
  });

  // Validation
  function showError(id, msg) {
    const field = document.getElementById(id).closest(".field");
    if (!field) return;
    field.classList.add("field--error");
    field.querySelector(".field__err").textContent = msg;
  }
  function clearError(id) {
    const field = document.getElementById(id).closest(".field");
    if (!field) return;
    field.classList.remove("field--error");
  }

  function validateForm() {
    let ok = true;
    const name = document.getElementById("name").value.trim();
    if (!name) {
      showError("name", "Please enter your name");
      ok = false;
    } else clearError("name");

    const phone = document.getElementById("phone").value.replace(/\D/g, "");
    if (phone.length !== 10) {
      showError("phone", "Enter a valid 10-digit mobile number");
      ok = false;
    } else clearError("phone");

    const email = document.getElementById("email").value.trim();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showError("email", "Enter a valid email address");
      ok = false;
    } else clearError("email");

    if (isDelivery()) {
      const dist = distance();
      if (!dist || dist > 8) {
        showError("distance", "Enter a distance between 0 and 8 km");
        ok = false;
      } else clearError("distance");

      const hostel = document.getElementById("hostel").value.trim();
      if (!hostel) {
        showError("hostel", "Tell us where to deliver");
        ok = false;
      } else clearError("hostel");
    }

    return ok;
  }

  /* ---- Place order ------------------------------------------------- */
  function openModal(html) {
    successBody.innerHTML = html;
    successModal.dataset.open = "true";
    modalBackdrop.dataset.open = "true";
    document.body.style.overflow = "hidden";
    successClose.focus();
  }

  function closeModal() {
    successModal.dataset.open = "false";
    modalBackdrop.dataset.open = "false";
    document.body.style.overflow = "";
  }

  modalBackdrop.addEventListener("click", closeModal);
  successClose.addEventListener("click", closeModal);

  placeOrder.addEventListener("click", async () => {
    if (!validateForm()) {
      MC.toast("Please fix the highlighted fields", "x");
      return;
    }

    const cart = MC.cart();
    if (!cart.length) {
      MC.toast("Cart is empty", "x");
      return;
    }

    // Build order object
    const sub = MC.subtotal();
    const d = isDelivery() ? distance() : 0;
    const fee = SITE_UTILS.deliveryFee(sub, d) || 0;
    const disc = discount || 0;
    const total = sub - disc + fee;

    const order = {
      id: "MC" + Date.now().toString(36).toUpperCase(),
      time: new Date().toISOString(),
      method: isDelivery() ? "delivery" : "pickup",
      payment: paymentMethod(),
      distance: isDelivery() ? d : 0,
      location: {
        hostel: document.getElementById("hostel").value.trim(),
        landmark: document.getElementById("landmark").value.trim(),
      },
      customer: {
        name: document.getElementById("name").value.trim(),
        phone: document.getElementById("phone").value.replace(/\D/g, ""),
        email: document.getElementById("email").value.trim(),
      },
      notes: document.getElementById("notes").value.trim(),
      promo: promoCode || null,
      items: cart.map((line) => {
        const item = findMenuItem(line.id);
        return {
          id: item.id,
          name: item.name,
          price: item.price,
          qty: line.qty,
        };
      }),
      totals: { sub, discount: disc, delivery: fee, total },
    };

    // Save to localStorage
    MC.saveOrder(order);

    // Clear cart
    MC.clearCart();

    // Show success
    const payHtml =
      order.payment === "upi"
        ? `
        <div style="text-align:center;margin-bottom:1rem">
          <div style="width:72px;height:72px;border-radius:50%;background:var(--olive);color:var(--cream);display:grid;place-items:center;margin:0 auto 1rem;font-size:2.2rem">${ART.icon("check", 36)}</div>
          <h3 style="margin:.5rem 0">Order confirmed</h3>
          <p style="color:var(--text-muted)">Your order ID: <strong>${order.id}</strong></p>
        </div>
        <div style="padding:1rem;background:var(--butter);border:2px solid var(--border);border-radius:12px;margin-bottom:1rem;text-align:center">
          <p style="margin:0 0 .6rem;font-weight:700">Pay ${SITE_UTILS.money(total)} via UPI</p>
          <button class="btn btn--terra btn--block" id="upiPay" style="margin-bottom:.5rem">
            ${ART.icon("pay", 18)} Open UPI app
          </button>
          <p style="font-size:.8rem;color:var(--text-muted);margin:0">Opens GPay / PhonePe / Paytm / BHIM with amount pre-filled</p>
        </div>`
        : `
        <div style="text-align:center;margin-bottom:1rem">
          <div style="width:72px;height:72px;border-radius:50%;background:var(--olive);color:var(--cream);display:grid;place-items:center;margin:0 auto 1rem;font-size:2.2rem">${ART.icon("check", 36)}</div>
          <h3 style="margin:.5rem 0">Order confirmed</h3>
          <p style="color:var(--text-muted)">Your order ID: <strong>${order.id}</strong></p>
        </div>
        <div style="padding:1rem;background:var(--butter);border:2px solid var(--border);border-radius:12px;margin-bottom:1rem;text-align:center">
          <p style="margin:0 0 .6rem;font-weight:700">Pay ${SITE_UTILS.money(total)} on delivery</p>
          <p style="font-size:.9rem;color:var(--text-muted);margin:0">The rider will collect cash or UPI at your gate</p>
        </div>`;

    openModal(payHtml);

    // UPI button
    const upiBtn = document.getElementById("upiPay");
    if (upiBtn) {
      upiBtn.addEventListener("click", () => {
        const url = SITE_UTILS.upiLink(order.totals.total, `Mo Chara Cafe - ${order.id}`);
        window.location.href = url;
        MC.toast("Opening your UPI app…", "pay");
      });
    }
  });

  /* ---- Boot -------------------------------------------------------- */
  renderAll();
})();