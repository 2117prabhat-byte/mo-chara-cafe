/* ==========================================================================
   MO CHARA CAFE — Menu page wiring
   Renders the menu from MENU, with category tabs + add-to-cart.
   ========================================================================== */

(function () {
  "use strict";

  /* ---- Nav bits ---------------------------------------------------- */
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

  /* ---- Tabs -------------------------------------------------------- */
  const tabsEl = document.getElementById("menuTabs");
  const bodyEl = document.getElementById("menuBody");

  const ICON_FOR = {
    cup: "cup",
    glass: "glass",
    croissant: "croissant",
    burger: "burger",
    plate: "plate",
    shake: "shake",
  };

  const TONES = ["", "arch--olive", "arch--terra", "arch--caramel"];

  function renderTabs(activeId) {
    const all = [
      { id: "all", name: "Everything" },
      ...MENU.map((c) => ({ id: c.id, name: c.name })),
    ];
    tabsEl.innerHTML = all
      .map(
        (t) =>
          `<button class="menu-tab" role="tab" data-tab="${t.id}" aria-selected="${
            t.id === activeId
          }">${t.name}</button>`
      )
      .join("");

    tabsEl.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.tab;
        renderTabs(id);
        renderMenu(id);
        // scroll the top of the menu into view on tab change
        const top = bodyEl.getBoundingClientRect().top + window.scrollY - 110;
        window.scrollTo({ top, behavior: "smooth" });
      });
    });
  }

  /* ---- Menu body --------------------------------------------------- */
  function itemRow(item) {
    const dm = dietMeta(item.diet);
    return `
      <article class="menu-item">
        <span class="diet ${dm.cls}" title="${dm.label}" aria-label="${dm.label || "No meat"}"></span>
        <div>
          <h4 class="menu-item__name">${item.name}</h4>
          <p class="menu-item__desc">${item.desc}</p>
        </div>
        <div style="display:flex;align-items:center;gap:.85rem">
          <span class="menu-item__price">${SITE_UTILS.money(item.price)}</span>
          <button class="menu-item__add" data-add="${item.id}" aria-label="Add ${item.name} to cart">${ART.icon("plus", 18)}</button>
        </div>
      </article>`;
  }

  function renderMenu(activeId) {
    const cats = activeId === "all" ? MENU : MENU.filter((c) => c.id === activeId);

    bodyEl.innerHTML = cats
      .map((cat, i) => {
        const tone = TONES[MENU.indexOf(cat) % TONES.length];
        const artName = ICON_FOR[cat.icon] || "cup";
        return `
        <section class="menu-cat" id="cat-${cat.id}">
          <div class="menu-cat__head">
            <span class="arch ${tone}" style="width:52px;height:52px;border-radius:14px;aspect-ratio:auto;box-shadow:3px 3px 0 var(--espresso);display:grid;place-items:center">${
              ART[artName]()
            }</span>
            <div>
              <h3>${cat.name}</h3>
              <span>${cat.blurb}</span>
            </div>
          </div>
          <div class="menu-list">${cat.items.map(itemRow).join("")}</div>
        </section>`;
      })
      .join("");
  }

  /* ---- Boot -------------------------------------------------------- */
  const hash = window.location.hash.replace("#", "");
  const valid = MENU.some((c) => c.id === hash);
  const initial = valid ? hash : "all";
  renderTabs(initial);
  renderMenu(initial);

  if (valid) {
    setTimeout(() => {
      const el = document.getElementById(`cat-${hash}`);
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 110;
        window.scrollTo({ top, behavior: "smooth" });
      }
    }, 120);
  }
})();
