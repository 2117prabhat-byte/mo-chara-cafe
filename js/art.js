/* ==========================================================================
   MO CHARA CAFE — Hand-drawn SVG Art Library
   --------------------------------------------------------------------
   Layered, flat-colour illustrations in the brand palette.
   Recolour by changing a hex in the palette object below.
   Every function returns an SVG string, ready to drop into innerHTML.
   ========================================================================== */

const ART = {
  /* Brand palette — change here, everything updates */
  c: {
    espresso: "#2E1B10",
    coffee:   "#5C3A21",
    mocha:    "#7C5133",
    caramel:  "#C8873F",
    amber:    "#E0A458",
    terra:    "#C0563A",
    olive:    "#6B7B4E",
    sage:     "#8FA07A",
    cream:    "#FBF4E8",
    butter:   "#F4E4C8",
    paper:    "#FFFDF8",
    sand:     "#E8D8BC",
    ink:      "#241610",
  },

  /* Shared defs: the layered "firm" shadow + grain */
  _defs: `
    <defs>
      <filter id="artShadow" x="-20%" y="-20%" width="150%" height="150%">
        <feOffset dx="6" dy="6" in="SourceAlpha" result="o"/>
        <feFlood flood-color="#2E1B10" flood-opacity="1" result="f"/>
        <feComposite in="f" in2="o" operator="in" result="s"/>
        <feMerge><feMergeNode in="s"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
    </defs>`,

  _wrap(inner, vb = "0 0 200 200") {
    return `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true" focusable="false">${ART._defs}${inner}</svg>`;
  },

  /* --------------------------------------------------------------------
     COFFEE CUP — saucer, body, band, steam curls
     -------------------------------------------------------------------- */
  cup() {
    const c = ART.c;
    return ART._wrap(`
      <g filter="url(#artShadow)">
        <path d="M28 96h108v52a16 16 0 0 1-16 16H44a16 16 0 0 1-16-16z" fill="${c.caramel}"/>
        <path d="M136 104h14a18 18 0 0 1 0 36h-14z" fill="none" stroke="${c.espresso}" stroke-width="7"/>
        <path d="M22 156h120a10 10 0 0 1 0 20H22a10 10 0 0 1 0-20z" fill="${c.cream}" stroke="${c.espresso}" stroke-width="6"/>
        <path d="M28 116h108v18H28z" fill="${c.espresso}" opacity=".85"/>
        <path d="M34 118h96v5H34z" fill="${c.amber}"/>
        <ellipse cx="82" cy="96" rx="54" ry="12" fill="${c.butter}" stroke="${c.espresso}" stroke-width="6"/>
        <ellipse cx="82" cy="96" rx="40" ry="7" fill="${c.coffee}"/>
        <path d="M64 66c0-12 16-12 16-24s-16-12-16-22" fill="none" stroke="${c.espresso}" stroke-width="6" stroke-linecap="round"/>
        <path d="M92 66c0-12 16-12 16-24s-16-12-16-22" fill="none" stroke="${c.espresso}" stroke-width="6" stroke-linecap="round"/>
        <path d="M120 68c0-9 11-9 11-18s-11-9-11-16" fill="none" stroke="${c.espresso}" stroke-width="5" stroke-linecap="round"/>
      </g>`);
  },

  /* --------------------------------------------------------------------
     CROISSANT — layered crescent with butter lines
     -------------------------------------------------------------------- */
  croissant() {
    const c = ART.c;
    return ART._wrap(`
      <g filter="url(#artShadow)">
        <path d="M34 118c0-34 30-56 66-56s66 22 66 56c0 14-10 22-24 22H58c-14 0-24-8-24-22z" fill="${c.caramel}"/>
        <path d="M100 62c30 0 58 20 66 52-14-24-40-38-66-38s-52 14-66 38c8-32 36-52 66-52z" fill="${c.amber}"/>
        <path d="M100 62v78" stroke="${c.espresso}" stroke-width="6" stroke-linecap="round" opacity=".55"/>
        <path d="M76 66c-8 14-10 34-6 52" stroke="${c.espresso}" stroke-width="6" stroke-linecap="round" opacity=".4" fill="none"/>
        <path d="M124 66c8 14 10 34 6 52" stroke="${c.espresso}" stroke-width="6" stroke-linecap="round" opacity=".4" fill="none"/>
        <path d="M28 140h144a8 8 0 0 1 0 16H28a8 8 0 0 1 0-16z" fill="${c.butter}" stroke="${c.espresso}" stroke-width="6"/>
      </g>`);
  },

  /* --------------------------------------------------------------------
     BURGER — stacked layers
     -------------------------------------------------------------------- */
  burger() {
    const c = ART.c;
    return ART._wrap(`
      <g filter="url(#artShadow)">
        <path d="M40 78a60 60 0 0 1 120 0z" fill="${c.caramel}"/>
        <path d="M46 74c14-6 24 6 38 0s24 6 38 0 18 4 26 2" fill="none" stroke="${c.amber}" stroke-width="5" stroke-linecap="round"/>
        <path d="M34 78h132v16H34z" fill="${c.sage}"/>
        <path d="M40 94h120v18H40z" fill="${c.coffee}"/>
        <path d="M34 112h132v16H34z" fill="${c.amber}"/>
        <path d="M40 128h120v20H40z" fill="${c.caramel}"/>
        <path d="M34 148h132a10 10 0 0 1-10 16H44a10 10 0 0 1-10-16z" fill="${c.caramel}"/>
        <path d="M40 128h120v20H40z" fill="none" stroke="${c.espresso}" stroke-width="5"/>
        <circle cx="62" cy="88" r="6" fill="${c.espresso}"/>
        <circle cx="140" cy="86" r="6" fill="${c.espresso}"/>
        <circle cx="100" cy="92" r="6" fill="${c.espresso}"/>
      </g>`);
  },

  /* --------------------------------------------------------------------
     PLATE / MAIN COURSE
     -------------------------------------------------------------------- */
  plate() {
    const c = ART.c;
    return ART._wrap(`
      <g filter="url(#artShadow)">
        <circle cx="100" cy="108" r="72" fill="${c.cream}" stroke="${c.espresso}" stroke-width="7"/>
        <circle cx="100" cy="108" r="52" fill="${c.butter}" stroke="${c.espresso}" stroke-width="5"/>
        <ellipse cx="92" cy="102" rx="30" ry="22" fill="${c.caramel}" stroke="${c.espresso}" stroke-width="5"/>
        <path d="M74 96c10-10 32-8 38 6" fill="none" stroke="${c.amber}" stroke-width="5" stroke-linecap="round"/>
        <circle cx="120" cy="118" r="9" fill="${c.terra}" stroke="${c.espresso}" stroke-width="4"/>
        <circle cx="118" cy="118" r="4" fill="${c.amber}"/>
        <path d="M58 126c-8 0-14 6-14 14s6 14 14 14" fill="none" stroke="${c.espresso}" stroke-width="5"/>
        <path d="M126 60c14 0 26 8 30 20" fill="none" stroke="${c.olive}" stroke-width="6" stroke-linecap="round"/>
        <path d="M140 44c8 6 10 16 6 24" fill="none" stroke="${c.olive}" stroke-width="6" stroke-linecap="round"/>
      </g>`);
  },

  /* --------------------------------------------------------------------
     MILKSHAKE — tall glass, straw, cream swirl
     -------------------------------------------------------------------- */
  shake() {
    const c = ART.c;
    return ART._wrap(`
      <g filter="url(#artShadow)">
        <path d="M52 78h96l-10 92a10 10 0 0 1-10 9H72a10 10 0 0 1-10-9z" fill="${c.paper}" stroke="${c.espresso}" stroke-width="7"/>
        <path d="M60 104h80l-8 66a10 10 0 0 1-10 9H78a10 10 0 0 1-10-9z" fill="${c.terra}" opacity=".9"/>
        <path d="M62 96h76l-2 18H64z" fill="${c.butter}"/>
        <circle cx="84" cy="132" r="8" fill="${c.caramel}" opacity=".9"/>
        <circle cx="108" cy="150" r="7" fill="${c.caramel}" opacity=".8"/>
        <circle cx="94" cy="112" r="6" fill="${c.paper}" opacity=".7"/>
        <ellipse cx="100" cy="78" rx="48" ry="11" fill="${c.cream}" stroke="${c.espresso}" stroke-width="7"/>
        <path d="M74 72c0-14 16-14 16-26" fill="none" stroke="${c.cream}" stroke-width="12" stroke-linecap="round"/>
        <path d="M112 68c0-12 14-12 14-22" fill="none" stroke="${c.caramel}" stroke-width="11" stroke-linecap="round"/>
        <path d="M124 28l14 46" fill="none" stroke="${c.espresso}" stroke-width="7" stroke-linecap="round"/>
        <path d="M126 24l10 4" fill="none" stroke="${c.terracotta}" stroke-width="7" stroke-linecap="round"/>
      </g>`);
  },

  /* --------------------------------------------------------------------
     GLASS — cold drink with ice and straw
     -------------------------------------------------------------------- */
  glass() {
    const c = ART.c;
    return ART._wrap(`
      <g filter="url(#artShadow)">
        <path d="M54 66h92l-9 106a12 12 0 0 1-12 11H75a12 12 0 0 1-12-11z" fill="${c.paper}" stroke="${c.espresso}" stroke-width="7"/>
        <path d="M62 96h76l-7 76a12 12 0 0 1-12 11H81a12 12 0 0 1-12-11z" fill="${c.coffee}" opacity=".92"/>
        <path d="M62 96h76l-1.6 18H63.6z" fill="${c.caramel}"/>
        <rect x="74" y="108" width="24" height="24" rx="5" fill="${c.butter}" stroke="${c.espresso}" stroke-width="4" transform="rotate(-14 86 120)"/>
        <rect x="104" y="134" width="22" height="22" rx="5" fill="${c.sand}" stroke="${c.espresso}" stroke-width="4" transform="rotate(12 115 145)"/>
        <path d="M126 34l8 58" fill="none" stroke="${c.espresso}" stroke-width="7" stroke-linecap="round"/>
        <path d="M128 30l12 4" fill="none" stroke="${c.olive}" stroke-width="7" stroke-linecap="round"/>
        <circle cx="70" cy="82" r="9" fill="${c.amber}" opacity=".85"/>
      </g>`);
  },

  /* --------------------------------------------------------------------
     MOMO — pleated dumpling
     -------------------------------------------------------------------- */
  momo() {
    const c = ART.c;
    return ART._wrap(`
      <g filter="url(#artShadow)">
        <path d="M100 48c30 0 56 26 60 56 3 24-16 40-60 40s-63-16-60-40c4-30 30-56 60-56z" fill="${c.butter}" stroke="${c.espresso}" stroke-width="7"/>
        <path d="M64 104c10-10 26-14 36-14s26 4 36 14" fill="none" stroke="${c.caramel}" stroke-width="6" stroke-linecap="round"/>
        <path d="M100 50c-6 14-6 28 0 40" fill="none" stroke="${c.espresso}" stroke-width="6" stroke-linecap="round"/>
        <path d="M76 58c-8 12-10 26-8 38" fill="none" stroke="${c.espresso}" stroke-width="6" stroke-linecap="round" opacity=".6"/>
        <path d="M124 58c8 12 10 26 8 38" fill="none" stroke="${c.espresso}" stroke-width="6" stroke-linecap="round" opacity=".6"/>
        <path d="M42 150h116a10 10 0 0 1 0 20H42a10 10 0 0 1 0-20z" fill="${c.terra}" stroke="${c.espresso}" stroke-width="6"/>
      </g>`);
  },

  /* --------------------------------------------------------------------
     PIZZA — wedge with toppings
     -------------------------------------------------------------------- */
  pizza() {
    const c = ART.c;
    return ART._wrap(`
      <g filter="url(#artShadow)">
        <path d="M100 44l72 96a80 80 0 0 1-144 0z" fill="${c.caramel}" stroke="${c.espresso}" stroke-width="7" stroke-linejoin="round"/>
        <path d="M100 62l54 74a58 58 0 0 1-108 0z" fill="${c.amber}"/>
        <circle cx="100" cy="106" r="10" fill="${c.terra}" stroke="${c.espresso}" stroke-width="4"/>
        <circle cx="80" cy="120" r="9" fill="${c.terra}" stroke="${c.espresso}" stroke-width="4"/>
        <circle cx="118" cy="122" r="9" fill="${c.terra}" stroke="${c.espresso}" stroke-width="4"/>
        <circle cx="98" cy="140" r="8" fill="${c.olive}" stroke="${c.espresso}" stroke-width="4"/>
        <path d="M70 96c6-6 12-6 18 0" fill="none" stroke="${c.olive}" stroke-width="5" stroke-linecap="round"/>
      </g>`);
  },

  /* --------------------------------------------------------------------
     BEAN BAG — the signature illustration
     -------------------------------------------------------------------- */
  bean() {
    const c = ART.c;
    return ART._wrap(`
      <g filter="url(#artShadow)">
        <path d="M100 34c34 0 62 34 62 66s-28 60-62 60-62-28-62-60 28-66 62-66z" fill="${c.caramel}" stroke="${c.espresso}" stroke-width="7"/>
        <path d="M100 52c-20 16-24 44-12 66 8 14 20 20 20 34" fill="none" stroke="${c.espresso}" stroke-width="7" stroke-linecap="round"/>
        <path d="M46 92c-8 14-8 34 2 50" fill="none" stroke="${c.espresso}" stroke-width="6" stroke-linecap="round" opacity=".5"/>
        <path d="M148 84c8 16 8 36-2 52" fill="none" stroke="${c.espresso}" stroke-width="6" stroke-linecap="round" opacity=".5"/>
        <path d="M40 164h120a10 10 0 0 1 0 20H40a10 10 0 0 1 0-20z" fill="${c.olive}" stroke="${c.espresso}" stroke-width="6"/>
      </g>`);
  },

  /* --------------------------------------------------------------------
     LEAF — vegan / fresh marker
     -------------------------------------------------------------------- */
  leaf() {
    const c = ART.c;
    return ART._wrap(`
      <g filter="url(#artShadow)">
        <path d="M40 160c0-52 36-90 120-90 0 84-38 116-90 116-18 0-30-10-30-26z" fill="${c.olive}" stroke="${c.espresso}" stroke-width="7" stroke-linejoin="round"/>
        <path d="M50 150c30-34 60-54 100-70" fill="none" stroke="${c.sage}" stroke-width="7" stroke-linecap="round"/>
        <path d="M92 116c8-6 18-8 26-8M68 140c8-6 16-10 24-12" fill="none" stroke="${c.sage}" stroke-width="5" stroke-linecap="round"/>
        <path d="M46 172h100a10 10 0 0 1 0 20H46a10 10 0 0 1 0-20z" fill="${c.caramel}" stroke="${c.espresso}" stroke-width="6"/>
      </g>`);
  },

  /* --------------------------------------------------------------------
     DELIVERY — scooter
     -------------------------------------------------------------------- */
  scooter() {
    const c = ART.c;
    return ART._wrap(`
      <g filter="url(#artShadow)">
        <circle cx="50" cy="146" r="24" fill="${c.paper}" stroke="${c.espresso}" stroke-width="7"/>
        <circle cx="50" cy="146" r="9" fill="${c.caramel}" stroke="${c.espresso}" stroke-width="5"/>
        <circle cx="152" cy="146" r="24" fill="${c.paper}" stroke="${c.espresso}" stroke-width="7"/>
        <circle cx="152" cy="146" r="9" fill="${c.caramel}" stroke="${c.espresso}" stroke-width="5"/>
        <path d="M50 146h34l22-40h18" fill="none" stroke="${c.espresso}" stroke-width="7" stroke-linecap="round"/>
        <path d="M106 106l-8 40h44" fill="none" stroke="${c.espresso}" stroke-width="7" stroke-linecap="round"/>
        <path d="M138 106l12-28" fill="none" stroke="${c.espresso}" stroke-width="7" stroke-linecap="round"/>
        <path d="M62 74h56l14 32H76z" fill="${c.caramel}" stroke="${c.espresso}" stroke-width="7" stroke-linejoin="round"/>
        <path d="M78 74l-8 32" fill="none" stroke="${c.espresso}" stroke-width="6" opacity=".6"/>
        <path d="M118 74V56h22v34" fill="none" stroke="${c.espresso}" stroke-width="7" stroke-linecap="round"/>
      </g>`);
  },

  /* --------------------------------------------------------------------
     MONEY / UPI — phone with a pay wave
     -------------------------------------------------------------------- */
  pay() {
    const c = ART.c;
    return ART._wrap(`
      <g filter="url(#artShadow)">
        <rect x="58" y="32" width="84" height="140" rx="16" fill="${c.paper}" stroke="${c.espresso}" stroke-width="7"/>
        <rect x="72" y="50" width="56" height="96" rx="8" fill="${c.butter}" stroke="${c.espresso}" stroke-width="5"/>
        <path d="M86 82c4-14 24-16 32-4" fill="none" stroke="${c.caramel}" stroke-width="7" stroke-linecap="round"/>
        <path d="M84 100h40" stroke="${c.espresso}" stroke-width="7" stroke-linecap="round"/>
        <path d="M84 118h26" stroke="${c.espresso}" stroke-width="7" stroke-linecap="round"/>
        <circle cx="100" cy="154" r="9" fill="${c.caramel}" stroke="${c.espresso}" stroke-width="5"/>
        <path d="M126 58c14 8 14 28 0 36" fill="none" stroke="${c.olive}" stroke-width="6" stroke-linecap="round"/>
      </g>`);
  },

  /* --------------------------------------------------------------------
     TABLE — booking / study spot
     -------------------------------------------------------------------- */
  table() {
    const c = ART.c;
    return ART._wrap(`
      <g filter="url(#artShadow)">
        <path d="M36 86h128v14H36z" fill="${c.caramel}" stroke="${c.espresso}" stroke-width="7"/>
        <path d="M44 100h14v62H44zM142 100h14v62h-14z" fill="${c.mocha}" stroke="${c.espresso}" stroke-width="6"/>
        <rect x="68" y="44" width="42" height="30" rx="5" fill="${c.paper}" stroke="${c.espresso}" stroke-width="6"/>
        <path d="M74 52h30M74 60h22" stroke="${c.sand}" stroke-width="5" stroke-linecap="round"/>
        <path d="M124 50c14 0 20 10 20 20s-8 20-20 20h-6V50z" fill="${c.olive}" stroke="${c.espresso}" stroke-width="6"/>
        <path d="M138 60c6 2 8 8 4 12" fill="none" stroke="${c.sage}" stroke-width="4" stroke-linecap="round"/>
        <circle cx="88" cy="100" r="9" fill="${c.terra}" stroke="${c.espresso}" stroke-width="5"/>
      </g>`);
  },

  /* --------------------------------------------------------------------
     STUDENT — campus special
     -------------------------------------------------------------------- */
  student() {
    const c = ART.c;
    return ART._wrap(`
      <g filter="url(#artShadow)">
        <circle cx="100" cy="62" r="30" fill="${c.butter}" stroke="${c.espresso}" stroke-width="7"/>
        <path d="M68 58c0-22 14-34 32-34s32 12 32 34z" fill="${c.espresso}"/>
        <path d="M62 160c0-30 17-48 38-48s38 18 38 48z" fill="${c.olive}" stroke="${c.espresso}" stroke-width="7" stroke-linejoin="round"/>
        <path d="M100 118v42" stroke="${c.espresso}" stroke-width="6"/>
        <path d="M78 132c-14 4-20 14-18 26" fill="none" stroke="${c.espresso}" stroke-width="7" stroke-linecap="round"/>
        <path d="M122 132c14 4 20 14 18 26" fill="none" stroke="${c.espresso}" stroke-width="7" stroke-linecap="round"/>
        <rect x="138" y="146" width="40" height="28" rx="5" fill="${c.caramel}" stroke="${c.espresso}" stroke-width="6"/>
        <path d="M138 152h40" stroke="${c.espresso}" stroke-width="5"/>
      </g>`);
  },

  /* --------------------------------------------------------------------
     STAR — rating / badge
     -------------------------------------------------------------------- */
  star() {
    const c = ART.c;
    return ART._wrap(`
      <g filter="url(#artShadow)">
        <path d="M100 26l24 50 55 8-40 38 10 55-49-26-49 26 10-55-40-38 55-8z" fill="${c.amber}" stroke="${c.espresso}" stroke-width="7" stroke-linejoin="round"/>
      </g>`);
  },

  /* --------------------------------------------------------------------
     BEAN-GRID — ambient pattern for empty states
     -------------------------------------------------------------------- */
  beanGrid() {
    const c = ART.c;
    return ART._wrap(`
      <g opacity=".85">
        <ellipse cx="70" cy="70" rx="34" ry="44" fill="${c.caramel}" stroke="${c.espresso}" stroke-width="6"/>
        <path d="M70 30c-14 14-16 44-6 66" fill="none" stroke="${c.espresso}" stroke-width="6" stroke-linecap="round"/>
        <ellipse cx="136" cy="126" rx="26" ry="34" fill="${c.amber}" stroke="${c.espresso}" stroke-width="6"/>
        <path d="M136 96c-10 10-12 34-4 50" fill="none" stroke="${c.espresso}" stroke-width="6" stroke-linecap="round"/>
        <ellipse cx="48" cy="146" rx="18" ry="24" fill="${c.olive}" stroke="${c.espresso}" stroke-width="6"/>
      </g>`);
  },

  /* --------------------------------------------------------------------
     Icons (small, stroke-based) — for buttons, lists, feature blocks
     -------------------------------------------------------------------- */
  icon(name, size = 22, stroke = "currentColor") {
    const paths = {
      cart:  `<circle cx="9" cy="20" r="2"/><circle cx="18" cy="20" r="2"/><path d="M2 3h3l2.7 12.4a2 2 0 0 0 2 1.6h8.6a2 2 0 0 0 2-1.6L22 7H6"/>`,
      plus:  `<path d="M12 5v14M5 12h14"/>`,
      minus: `<path d="M5 12h14"/>`,
      check: `<path d="M20 6L9 17l-5-5"/>`,
      x:     `<path d="M18 6L6 18M6 6l12 12"/>`,
      clock: `<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>`,
      pin:   `<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>`,
      phone: `<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.8a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.8 2z"/>`,
      mail:  `<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2.5 6.5l9.5 7 9.5-7"/>`,
      wa:    `<path d="M3 21l1.9-5A8.4 8.4 0 1 1 8 19.3L3 21z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5.6 0 1.1-.5 1.1-1.1v-.9l-2-.9-.9 1a5.4 5.4 0 0 1-1.8-1.8l1-.9-.9-2h-.9c-.6 0-1.1.5-1.1 1.1z"/>`,
      ig:    `<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" stroke="none"/>`,
      arrow: `<path d="M5 12h14M13 6l6 6-6 6"/>`,
      star:  `<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>`,
      leaf:  `<path d="M4 20c0-10 7-17 16-17 0 12-7 17-16 17z"/><path d="M6 18c5-6 9-9 14-12"/>`,
      fire:  `<path d="M12 22c4 0 7-2.7 7-6.5 0-4-3-5.5-4.5-9.5-2 2-3 4-3 4s-1-3-3-5c-.5 3-2 4.5-2 8C6.5 18 9 22 12 22z"/>`,
      gift:  `<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8M12 8v13"/><path d="M12 8S9 3 6.5 4.5 9 8 12 8zM12 8s3-5 5.5-3.5S15 8 12 8z"/>`,
      book:  `<path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5z"/><path d="M8 7h8M8 11h6"/>`,
      sun:   `<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/>`,
      chef:  `<path d="M6 21h12v-8H6z"/><path d="M6 13a5 5 0 1 1 1-9.9A5 5 0 0 1 17 3.1 5 5 0 0 1 18 13"/>`,
    };
    const p = paths[name] || paths.check;
    return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="${stroke}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">${p}</svg>`;
  },
};
