// ============================================
// Fridge mock data — the user's "stocked" drinks.
//
// Separate from drinks.js because this is a different concept:
// drinks.js = the menu/catalog, fridge.js = what the user owns.
// Keeping them apart means the Fridge page can evolve (bottle
// counts, restock state) without touching the catalog.
// ============================================

// Each item tracks how many bottles are left out of a capacity,
// which drives the progress bar AND the low-stock warning.
export const FRIDGE_STOCK = [
  {
    id: "peach-lemonade",
    name: "Peach Lemonade",
    desc: "A zesty blend of white tea, ripe Georgia peaches, and a splash of organic lemon.",
    left: 1,
    capacity: 6,
    color: "#e8943f",
    image: "peach-lemonade-fridge",
    featured: true, // gets the big card treatment
  },
  { id: "rose-milk-tea", name: "Rose Milk Tea", desc: "Velvety Assam black tea with delicate rose and oat milk.", left: 4, capacity: 6, color: "#e35d6a", image: "rose-milk-tea" },
  { id: "honey-jasmine", name: "Honey Jasmine", desc: "Fragrant jasmine green tea sweetened with wildflower honey.", left: 8, capacity: 8, color: "#d9a441", image: "honey-jasmine" },
  { id: "earl-grey-cold-brew", name: "Earl Grey Cold Brew", desc: "24-hour steeped bergamot tea for a smooth morning boost.", left: 5, capacity: 6, color: "#a9683f", image: "earl-grey-cold-brew" },
  { id: "hibiscus-cooler", name: "Hibiscus Cooler", desc: "Tart hibiscus paired with calming lavender notes.", left: 1, capacity: 6, color: "#c2456b", image: "hibiscus-cooler" },
];

// Summary stats shown in the side panel.
export const FRIDGE_SUMMARY = {
  ready: 18,
  restock: 2,
  delivery: "Tomorrow",
};

// Recommended pairings — drinks the fridge is "missing".
export const PAIRINGS = [
  { name: "Litchi Oolong", note: "Fruity & Crisp", color: "#f7c5d4" },
  { name: "Smoky Lapsang Milk", note: "Bold & Creamy", color: "#f5d6c0" },
];

// A drink counts as low stock at 25% capacity or below. Defining
// the rule once (here) means every place that shows "low stock"
// agrees on what that means.
export function isLowStock(item) {
  return item.left / item.capacity <= 0.25;
}