/* ==========================================================================
   MO CHARA CAFE — Gallery page wiring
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

  /* ---- Gallery data ------------------------------------------------ */
  const gallery = [
    { art: "cup",     tone: "gal-item__art--coffee", cap: "Morning pour",      sub: "First espresso at 7 AM" },
    { art: "croissant",tone: "gal-item__art--olive",   cap: "Bakery shelf",     sub: "Muffins, samosas, croissants" },
    { art: "burger",  tone: "gal-item__art--terra",    cap: "Mo Chara Burger",  sub: "House patty, secret sauce" },
    { art: "plate",   tone: "gal-item__art--caramel",  cap: "All-day mains",    sub: "Rajma chawal, paneer butter masala" },
    { art: "shake",   tone: "gal-item__art--olive",    cap: "Thick shakes",     sub: "Chocolate, strawberry, lassi" },
    { art: "momo",    tone: "gal-item__art--terra",    cap: "Evening momos",    sub: "Chilli garlic, served hot" },
    { art: "pizza",   tone: "gal-item__art--caramel",  cap: "Paneer pizza",     sub: "8\", loaded, cheese pull" },
    { art: "scooter", tone: "gal-item__art--coffee",   cap: "Delivery crew",    sub: "Two scooters, 15 min avg" },
    { art: "table",   tone: "gal-item__art--olive",    cap: "Study corner",     sub: "Power at every table" },
    { art: "student", tone: "gal-item__art--caramel",  cap: "Campus life",      sub: "ID gets you 10% off" },
    { art: "pay",     tone: "gal-item__art--coffee",   cap: "UPI at the gate",  sub: "GPay, PhonePe, Paytm, BHIM" },
    { art: "bean",    tone: "gal-item__art--terra",    cap: "Bean bag",         sub: "The signature illustration" },
  ];

  /* ---- Render ------------------------------------------------------ */
  const grid = document.getElementById("galleryGrid");
  if (grid) {
    grid.innerHTML = gallery
      .map(
        (g, i) => `
        <article class="gal-item ${i === 5 || i === 10 ? "gal-item--tall" : ""} reveal" style="animation-delay:${i * 40}ms">
          <div class="gal-item__art ${g.tone}">${ART[g.art]()}</div>
          <div class="gal-item__cap">
            <span>${g.cap}</span>
            <small>${g.sub}</small>
          </div>
        </article>`
      )
      .join("");
  }

  /* ---- Re-observe -------------------------------------------------- */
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
})();