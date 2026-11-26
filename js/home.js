/* ==========================================================================
   MO CHARA CAFE — Home page wiring
   ========================================================================== */

(function () {
  "use strict";

  /* ---- Nav brand mark + icons -------------------------------------- */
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

  /* ---- Hero art ---------------------------------------------------- */
  const heroArt = document.getElementById("heroArt");
  if (heroArt) {
    heroArt.innerHTML = `
      <div class="arch arch--back"></div>
      <div class="arch arch--main">${ART.cup()}</div>
      <div class="arch arch--front">${ART.croissant()}</div>
      <div class="hero__stamp">Since<b>2024</b>UPES</div>`;
  }

  /* ---- Signature picks --------------------------------------------- */
  const picks = [
    { id: "c-cold",  art: "glass",   tone: "",        label: "Most ordered" },
    { id: "b-croiss",art: "croissant", tone: "arch--olive", label: "Baked fresh" },
    { id: "m-burger",art: "burger",  tone: "arch--terra",  label: "Campus classic" },
    { id: "a-chick", art: "momo",    tone: "arch--caramel",label: "Evening favourite" },
  ];

  const grid = document.getElementById("signatureGrid");
  if (grid) {
    grid.innerHTML = picks
      .map((p) => {
        const item = findMenuItem(p.id);
        if (!item) return "";
        const dm = dietMeta(item.diet);
        return `
        <article class="card card--arch card--hover reveal">
          <div class="arch ${p.tone}">${ART[p.art]()}</div>
          <span class="eyebrow" style="font-size:.66rem;margin-bottom:.5rem">${p.label}</span>
          <h3 class="card__title" style="font-size:1.2rem">${item.name}</h3>
          <p style="font-size:.87rem">${item.desc}</p>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:.75rem;margin-top:1rem">
            <span class="menu-item__price">${SITE_UTILS.money(item.price)}</span>
            <button class="menu-item__add" data-add="${item.id}" aria-label="Add ${item.name} to cart">${ART.icon("plus", 18)}</button>
          </div>
          <span class="diet ${dm.cls}" style="position:absolute;top:14px;right:14px;z-index:2" title="${dm.label}"></span>
        </article>`;
      })
      .join("");
  }

  /* ---- Offers ------------------------------------------------------ */
  const offers = [
    {
      tag: "Students",
      icon: "student",
      title: "Campus Student Card",
      desc: "Show your UPES ID at the counter and get 10% off every coffee, any day of the week.",
      meta: ["10% off all coffee", "ID required"],
    },
    {
      tag: "Combo",
      icon: "gift",
      title: "Study Session Combo",
      desc: "Any burger or pizza with a coffee — 15% off the combo. Built for a three-hour library sprint.",
      meta: ["15% off combos", "Best value"],
    },
    {
      tag: "Free",
      icon: "scooter",
      title: "Free Campus Delivery",
      desc: "Your order travels free to any spot inside the 3 km campus ring once you cross ₹199.",
      meta: ["Free above ₹199", "Up to 3 km"],
    },
  ];

  const offersGrid = document.getElementById("offersGrid");
  if (offersGrid) {
    offersGrid.innerHTML = offers
      .map(
        (o) => `
        <article class="offer reveal">
          <span class="offer__tag">${o.tag}</span>
          <span class="offer__icon">${ART.icon(o.icon, 26)}</span>
          <h3>${o.title}</h3>
          <p>${o.desc}</p>
          <div class="offer__meta">
            ${o.meta.map((m) => `<span>${m}</span>`).join("")}
          </div>
        </article>`
      )
      .join("");
  }

  /* ---- Re-run reveal for dynamically inserted cards ----------------- */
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
