/* ==========================================================================
   MO CHARA CAFE — About page wiring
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

  /* ---- Hero art ---------------------------------------------------- */
  const heroArt = document.getElementById("heroArt");
  if (heroArt) {
    heroArt.innerHTML = `
      <div class="arch arch--back"></div>
      <div class="arch arch--main" style="width:72%;margin-left:auto;aspect-ratio:4/4.4">${ART.bean()}</div>
      <div class="arch arch--front" style="bottom:6%;left:6%;width:34%">${ART.cup()}</div>
      <div class="hero__stamp">Since<b>2024</b>UPES</div>`;
  }

  /* ---- Timeline ---------------------------------------------------- */
  const timelineData = [
    {
      year: "2024",
      title: "Ground broken",
      body: "A 120 sq ft kiosk near the old canteen. One espresso machine, a borrowed oven, and a hope that students wanted better coffee than instant.",
    },
    {
      year: "2024",
      title: "First pour",
      body: "Opened 15 August. The first 100 cups were free — we wanted people to taste the difference. The queue wrapped around the academic block by noon.",
    },
    {
      year: "2025",
      title: "Bakery in-house",
      body: "Installed a deck oven. Samosas, muffins, croissants — all baked fresh at 6 AM. Sold out by 5 PM every day since.",
    },
    {
      year: "2025",
      title: "Delivery launched",
      body: "Two scooters, a 3 km campus radius. Free delivery above ₹199. Orders doubled in the first month.",
    },
    {
      year: "2026",
      title: "Full menu + UPI",
      body: "Mains added — pav bhaji, rajma chawal, paneer butter masala. UPI deep links mean no gateway fees, no accounts, just tap and pay.",
    },
    {
      year: "Now",
      title: "Still learning",
      body: "Every semester brings new faces, new requests, new reasons to open at 7 AM. We're still the same crew — just with more regulars.",
    },
  ];

  const tl = document.getElementById("timeline");
  if (tl) {
    tl.innerHTML = timelineData
      .map(
        (t) => `
        <article class="tl-item reveal">
          <time class="tl-item__year">${t.year}</time>
          <div class="tl-item__body">
            <h4>${t.title}</h4>
            <p>${t.body}</p>
          </div>
        </article>`
      )
      .join("");
  }

  /* ---- Values ------------------------------------------------------ */
  const values = [
    { icon: "cup", title: "Beans matter", desc: "Single-origin, roasted in Dehradun, ground per cup. No pre-ground, no stale bags." },
    { icon: "leaf", title: "Fresh daily", desc: "Bakes out of the oven at 8 AM. Samosas fried to order. Nothing sits overnight." },
    { icon: "gift", title: "Student first", desc: "Pricing set for a ₹500/week budget. 10% off with campus ID. Combos that make sense." },
    { icon: "table", title: "Space to breathe", desc: "Power at every table. Fast Wi-Fi. No purchase minimum to sit and study." },
  ];

  const vg = document.getElementById("valuesGrid");
  if (vg) {
    vg.innerHTML = values
      .map(
        (v) => `
        <article class="card card--hover reveal">
          <span class="card__icon">${ART.icon(v.icon, 28)}</span>
          <h3 class="card__title">${v.title}</h3>
          <p>${v.desc}</p>
        </article>`
      )
      .join("");
  }

  /* ---- Team -------------------------------------------------------- */
  const team = [
    { name: "Aarav", role: "Founder & Head Barista", desc: "Trained at Blue Tokai. Wakes up at 5 AM to dial in the espresso." },
    { name: "Priya", role: "Operations & Bakery", desc: "Everything baked is her call. The reason the croissants are actually good." },
    { name: "Rohan", role: "Kitchen Lead", desc: "Pav bhaji, rajma, momos — his recipes. The evening rush runs on his timing." },
    { name: "Neha", role: "Community & Delivery", desc: "Knows every hostel, every floor, every regular's usual by heart." },
  ];

  const tg = document.getElementById("teamGrid");
  if (tg) {
    tg.innerHTML = team
      .map(
        (m) => `
        <article class="card card--hover reveal" style="text-align:center">
          <div class="card__icon" style="width:80px;height:80px;border-radius:50%;margin:0 auto 1rem;background:var(--butter);box-shadow:var(--lift-sm)">${ART.icon("chef", 36)}</div>
          <h3 class="card__title" style="font-size:1.15rem">${m.name}</h3>
          <p style="font-size:.82rem;color:var(--text-muted);margin:0 0 .6rem;letter-spacing:.08em;text-transform:uppercase;font-weight:700">${m.role}</p>
          <p style="font-size:.88rem">${m.desc}</p>
        </article>`
      )
      .join("");
  }

  /* ---- Re-observe for dynamic elements ----------------------------- */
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