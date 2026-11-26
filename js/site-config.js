/* ==========================================================================
   MO CHARA CAFE — Site Configuration
   --------------------------------------------------------------------
   ►►► EDIT ONLY THIS FILE FOR CONTACT / PAYMENT DETAILS ◄◄◄
   Everything else on the site reads from SITE — no HTML editing needed.
   ========================================================================== */

const SITE = {
  // ── Real business details (updated) ──────────────────────────────────────
  whatsapp: "919258839211",
  phone: "+91 9258839211",
  instagram: "@prabhat.kr42",
  upiId: "2117prabhat@okaxis",
  upiPayeeName: "Mo Chara Cafe",
  hours: "8:00 AM – 11:00 PM",
  hoursWeekend: "8:00 AM – 12:00 AM",
  address: "UPES, Bidholi, Dehradun, Uttarakhand 248001",
  addressShort: "UPES Campus, Bidholi",

  // ── NOT usually edited ────────────────────────────────────────────────────
  brand: "MO CHARA CAFE",
  tagline: "Freshly Brewed Happiness",
  since: "2024",

  email: "hello@mocharacafe.in",

  // Delivery rules — see order.html for the customer-facing explanation
  delivery: {
    minOrder: 149,
    freeAbove: 199,
    campusRadiusKm: 3,
    maxRadiusKm: 8,
    campusFee: 29,        // under ₹199, within campus radius
    perKmFee: 15,         // beyond campus radius
    campusFeeLabel: "₹29 campus delivery",
  },

  // Social links
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=UPES+Bidholi+Dehradun",
};

/* --------------------------------------------------------------------------
   Derived helpers — used across pages
   -------------------------------------------------------------------------- */
const SITE_UTILS = {
  /** Clean, digits-only WhatsApp id (no +, spaces, dashes). */
  whatsappNumber() {
    return String(SITE.whatsapp).replace(/[^\d]/g, "");
  },

  /** Pre-filled WhatsApp link. */
  whatsappLink(message = "") {
    const num = SITE_UTILS.whatsappNumber();
    const text = message ? `?text=${encodeURIComponent(message)}` : "";
    return `https://wa.me/${num}${text}`;
  },

  /** Instagram profile URL from a handle. */
  instagramUrl() {
    const handle = String(SITE.instagram).replace(/^@/, "").trim();
    return `https://instagram.com/${handle}`;
  },

  /** Tel: link from the display phone number. */
  phoneLink() {
    return `tel:${String(SITE.phone).replace(/[^\d+]/g, "")}`;
  },

  /**
   * UPI deep-link. Opens GPay / PhonePe / Paytm / BHIM on any phone.
   * amount = number in rupees (may be 0 for a "pay later" link).
   */
  upiLink(amount = 0, note = "Mo Chara Cafe order") {
    const params = new URLSearchParams({
      pa: SITE.upiId,
      pn: SITE.upiPayeeName,
      am: String(amount || 0),
      cu: "INR",
      tn: note,
    });
    return `upi://pay?${params.toString()}`;
  },

  /**
   * Delivery charge for a given subtotal and distance in km.
   * Rules (locked in by the cafe):
   *   subtotal < ₹149          → null (below minimum order, not allowed)
   *   subtotal ₹149–₹199       → ₹29 (campus flat)
   *   subtotal ≥ ₹199          → FREE if within campus radius,
   *                               else ₹15 per km beyond the radius
   */
  deliveryFee(subtotal, distanceKm = 0) {
    const d = SITE.delivery;
    if (subtotal < d.minOrder) return null;
    if (subtotal >= d.freeAbove) {
      if (distanceKm <= d.campusRadiusKm) return 0;
      const beyond = Math.min(distanceKm, d.maxRadiusKm) - d.campusRadiusKm;
      return Math.round(beyond * d.perKmFee);
    }
    return d.campusFee;
  },

  /** Human-readable delivery-fee line for the UI. */
  deliveryLabel(subtotal, distanceKm = 0) {
    const d = SITE.delivery;
    const fee = SITE_UTILS.deliveryFee(subtotal, distanceKm);
    if (fee === null) return `Minimum order ₹${d.minOrder}`;
    if (fee === 0) return "FREE delivery";
    if (distanceKm <= d.campusRadiusKm) return `₹${fee} delivery`;
    return `₹${fee} delivery (${distanceKm} km)`;
  },

  /** Format a rupee amount, e.g. 249 → "₹249". */
  money(n) {
    return `₹${Math.round(Number(n) || 0).toLocaleString("en-IN")}`;
  },
};
