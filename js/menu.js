/* ==========================================================================
   MO CHARA CAFE — Menu Data
   --------------------------------------------------------------------
   ►►► EDIT PRICES AND NAMES HERE ◄◄◄
   One file, one place. Every page (menu.html, order.html, index.html)
   reads from MENU. No HTML editing needed.

   diet: "veg" | "nonveg" | "egg" | null
   ========================================================================== */

const MENU = [
  {
    id: "coffee",
    name: "Hot Coffee",
    icon: "cup",
    blurb: "Beans ground fresh in-house every morning",
    items: [
      { id: "c-esp",    name: "Espresso",          price: 90,  diet: "veg",  desc: "Single-origin shot, thick crema" },
      { id: "c-capp",   name: "Cappuccino",        price: 150, diet: "veg",  desc: "Espresso, steamed milk, cocoa dust" },
      { id: "c-latte",  name: "Cafe Latte",        price: 160, diet: "veg",  desc: "Silky microfoam, double shot" },
      { id: "c-mocha",  name: "Mocha",             price: 185, diet: "veg",  desc: "Dark chocolate, espresso, cream" },
      { id: "c-brew",   name: "Filter / Brew",     price: 110, diet: "veg",  desc: "Pour-over, light and bright" },
      { id: "c-tea",    name: "Masala Chai",       price: 80,  diet: "veg",  desc: "Ginger, cardamom, slow simmered" },
      { id: "c-cocoa",  name: "Hot Chocolate",     price: 160, diet: "veg",  desc: "70% dark cocoa, whipped cream" },
    ],
  },
  {
    id: "cold",
    name: "Cold & Iced",
    icon: "glass",
    blurb: "Blended fresh, poured tall over ice",
    items: [
      { id: "d-cold",   name: "Cold Coffee",       price: 180, diet: "veg",  desc: "Double shot, cold milk, ice" },
      { id: "d-iced",   name: "Iced Latte",        price: 170, diet: "veg",  desc: "Espresso over cold milk" },
      { id: "d-mocha",  name: "Iced Mocha",        price: 195, diet: "veg",  desc: "Chocolate, coffee, cream" },
      { id: "d-shake",  name: "Vanilla Milkshake", price: 190, diet: "veg",  desc: "Thick shake, vanilla bean" },
      { id: "d-berry",  name: "Berry Blast",       price: 200, diet: "veg",  desc: "Mixed berry, mint, soda" },
      { id: "d-lemon",  name: "Fresh Lime Soda",   price: 90,  diet: "veg",  desc: "Sweet or salted, hand-squeezed" },
      { id: "d-tea",    name: "Iced Tea",          price: 100, diet: "veg",  desc: "Lemon, mint or peach" },
    ],
  },
  {
    id: "bakery",
    name: "Bakery & Snacks",
    icon: "croissant",
    blurb: "Baked fresh in the morning — sold out by 6 PM",
    items: [
      { id: "b-samosa", name: "Veg Samosa (2 pcs)", price: 60,  diet: "veg",  desc: "Served with mint chutney" },
      { id: "b-muffin", name: "Blueberry Muffin",   price: 110, diet: "veg",  desc: "Baked, crumbly, real berries" },
      { id: "b-brown",  name: "Brownie",            price: 120, diet: "egg", desc: "Fudgy, dark chocolate" },
      { id: "b-croiss", name: "Butter Croissant",   price: 130, diet: "veg",  desc: "Flaky, all-butter, 4 layers" },
      { id: "b-cake",   name: "Blueberry Cheesecake",price:150, diet: "veg",  desc: "New York style, slice" },
      { id: "b-sand",   name: "Grilled Cheese",     price: 140, diet: "veg",  desc: "Three cheese, toasted" },
      { id: "b-cookie", name: "Butter Cookie",      price: 70,  diet: "veg",  desc: "Box of 4, sea salt" },
    ],
  },
  {
    id: "munch",
    name: "Munch",
    icon: "burger",
    blurb: "Full meals that survive a 4 PM study session",
    items: [
      { id: "m-burger", name: "Mo Chara Veg Burger", price: 150, diet: "veg",  desc: "House patty, cheese, our sauce" },
      { id: "m-pizza",  name: "Paneer Pizza 8\"",     price: 220, diet: "veg",  desc: "Loaded with paneer, corn, olives" },
      { id: "m-pasta",  name: "Creamy Penne Pasta",  price: 200, diet: "veg",  desc: "White sauce, parmesan, herbs" },
      { id: "m-wrap",   name: "Crispy Veg Wrap",      price: 140, diet: "veg",  desc: "Fries, veggies, chipotle" },
      { id: "m-sand",   name: "Club Sandwich",       price: 170, diet: "egg", desc: "Triple deck, grilled" },
      { id: "m-fries",  name: "Masala Fries",        price: 110, diet: "veg",  desc: "Loaded cheese & herbs" },
    ],
  },
  {
    id: "mains",
    name: "All-Day Mains",
    icon: "plate",
    blurb: "Served till close — good after 8 PM too",
    items: [
      { id: "a-pav",    name: "Butter Pav Bhaji",    price: 180, diet: "veg",  desc: "Buttery bhaji with pav" },
      { id: "a-maggi",  name: "Molten Maggi",        price: 130, diet: "veg",  desc: "Cheese-loaded, 5-minute classic" },
      { id: "a-paneer", name: "Paneer Butter Masala",price: 240, diet: "veg",  desc: "Gravy, cubes, butter, naan" },
      { id: "a-rajma",  name: "Punjabi Rajma Chawal", price: 160, diet: "veg",  desc: "Comfort bowl, full portion" },
      { id: "a-chick",  name: "Chilli Garlic Momos",  price: 140, diet: "nonveg", desc: "8 pcs, dipped in fiery sauce" },
      { id: "a-chicken",name: "Chicken Shawarma",    price: 190, diet: "nonveg", desc: "Rotisserie, garlic mayo" },
    ],
  },
  {
    id: "shakes",
    name: "Shakes & Coolers",
    icon: "shake",
    blurb: "Thick, cold, and properly blended",
    items: [
      { id: "s-choc",   name: "Chocolate Thick Shake", price: 190, diet: "veg",  desc: "Cocoa, vanilla ice cream" },
      { id: "s-straw",  name: "Strawberry Shake",     price: 195, diet: "veg",  desc: "Real fruit pulp, cream" },
      { id: "s-lassi",  name: "Salted Lassi",         price: 110, diet: "veg",  desc: "Chilled, whisked, salted" },
      { id: "s-soda",   name: "Mint Lime Cooler",     price: 120, diet: "veg",  desc: "Mint, lime, crushed ice" },
      { id: "s-coco",   name: "Coconut Water",        price: 80,  diet: "veg",  desc: "Chilled, hydrating" },
    ],
  },
];

/* --------------------------------------------------------------------------
   Lookup helpers
   -------------------------------------------------------------------------- */

/** All items flattened, each tagged with its category name + id. */
function allMenuItems() {
  const out = [];
  MENU.forEach((cat) => {
    cat.items.forEach((it) => {
      out.push({ ...it, category: cat.name, categoryId: cat.id });
    });
  });
  return out;
}

/** Find a single item by id across every category. */
function findMenuItem(id) {
  for (const cat of MENU) {
    const hit = cat.items.find((i) => i.id === id);
    if (hit) return { ...hit, category: cat.name, categoryId: cat.id };
  }
  return null;
}

/** Look up an item by its display name (used for seeded "specials"). */
function findMenuItemByName(name) {
  const low = String(name).toLowerCase();
  return allMenuItems().find((i) => i.name.toLowerCase() === low) || null;
}

/** Diet-dot label + class. */
function dietMeta(diet) {
  switch (diet) {
    case "veg":   return { cls: "",              label: "Vegetarian" };
    case "nonveg":return { cls: "diet--nonveg",  label: "Non-vegetarian" };
    case "egg":   return { cls: "diet--egg",    label: "Contains egg" };
    default:      return { cls: "",              label: "" };
  }
}
