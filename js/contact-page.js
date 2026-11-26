/* ==========================================================================
   MO CHARA CAFE — Contact page wiring
   Booking form + message form → WhatsApp deep link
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

  // Hours (weekend)
  document.querySelectorAll("[data-site-hours-weekend]").forEach((el) => {
    el.textContent = SITE.hoursWeekend;
  });

  /* ---- Validation helpers ------------------------------------------ */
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
  function clearAll(form) {
    form.querySelectorAll(".field--error").forEach((f) => f.classList.remove("field--error"));
  }

  /* ---- Booking form ------------------------------------------------ */
  const bForm = document.getElementById("bookingForm");
  if (bForm) {
    // Set min date = today
    const today = new Date().toISOString().split("T")[0];
    document.getElementById("b-date").min = today;

    bForm.addEventListener("submit", (e) => {
      e.preventDefault();
      clearAll(bForm);

      let ok = true;
      const name = document.getElementById("b-name").value.trim();
      if (!name) { showError("b-name", "Please enter your name"); ok = false; }
      const phone = document.getElementById("b-phone").value.replace(/\D/g, "");
      if (phone.length !== 10) { showError("b-phone", "Enter a valid 10-digit number"); ok = false; }
      const date = document.getElementById("b-date").value;
      if (!date) { showError("b-date", "Pick a date"); ok = false; }
      const time = document.getElementById("b-time").value;
      if (!time) { showError("b-time", "Pick a time"); ok = false; }
      const guests = document.getElementById("b-guests").value;
      if (!guests) { showError("b-guests", "How many seats?"); ok = false; }

      if (!ok) {
        MC.toast("Please fix the highlighted fields", "x");
        return;
      }

      // Build WhatsApp message
      const occasion = document.getElementById("b-occasion").value || "Not specified";
      const notes = document.getElementById("b-notes").value.trim() || "—";

      const msg = `*Table Booking Request — ${SITE.brand}*%0A%0A` +
        `*Name:* ${name}%0A` +
        `*Phone:* ${phone}%0A` +
        `*Date:* ${date}%0A` +
        `*Time:* ${time}%0A` +
        `*Guests:* ${guests}%0A` +
        `*Occasion:* ${occasion}%0A` +
        `*Notes:* ${notes}`;

      window.open(SITE_UTILS.whatsappLink(msg), "_blank");
      MC.toast("Opening WhatsApp — we'll confirm shortly!", "wa");
      bForm.reset();
    });
  }

  /* ---- Contact form ------------------------------------------------ */
  const cForm = document.getElementById("contactForm");
  if (cForm) {
    cForm.addEventListener("submit", (e) => {
      e.preventDefault();
      clearAll(cForm);

      let ok = true;
      const name = document.getElementById("c-name").value.trim();
      if (!name) { showError("c-name", "Please enter your name"); ok = false; }
      const email = document.getElementById("c-email").value.trim();
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showError("c-email", "Valid email, please"); ok = false;
      }
      const subject = document.getElementById("c-subject").value;
      if (!subject) { showError("c-subject", "Pick a subject"); ok = false; }
      const message = document.getElementById("c-message").value.trim();
      if (!message) { showError("c-message", "Please write something"); ok = false; }

      if (!ok) {
        MC.toast("Please fix the highlighted fields", "x");
        return;
      }

      const msg = `*${SITE.brand} — ${subject}*%0A%0A` +
        `*From:* ${name} (${email || "no email"})%0A%0A` +
        `${message}`;

      window.open(SITE_UTILS.whatsappLink(msg), "_blank");
      MC.toast("Opening WhatsApp — thanks for reaching out!", "wa");
      cForm.reset();
    });
  }
})();