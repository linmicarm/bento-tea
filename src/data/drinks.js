// ============================================
// Mock data — all drinks live here.
// Swap this file for a real API later without
// touching any component.
// ============================================

export const MOODS = [
  { id: "all", label: "All Drinks" },
  { id: "latte", label: "Latte Rituals" },
  { id: "fruity", label: "Fruity Lemonades" },
  { id: "sparkling", label: "Sparkling Sips" },
  { id: "cloud", label: "Creamy Clouds" },
];

// caffeine: "none" | "low" | "med" | "high"
export const DRINKS = [
  {
    id: "sweet-potato-matcha",
    name: "Sweet Potato Matcha",
    mood: "latte",
    badge: "Latte",
    caffeine: "med",
    price: 7.5,
    blurb:
      "An earthy, velvety blend of purple sweet potato and premium matcha. A hug in a glass.",
    notes: ["Earthy", "Creamy", "Purple"],
    color: "#7b5ea7",
  },
  {
    id: "peach-blossom-lemonade",
    name: "Peach Blossom Lemonade",
    mood: "fruity",
    badge: "Fruity",
    caffeine: "none",
    price: 6.5,
    blurb:
      "Our signature house-made lemonade infused with fresh peach nectar and delicate cherry blossom syrup.",
    notes: ["Floral", "Tart", "Icy"],
    color: "#e8943f",
  },
  {
    id: "strawberry-cloud-sip",
    name: "Strawberry Cloud Sip",
    mood: "cloud",
    badge: "Cloud",
    caffeine: "low",
    price: 8.0,
    blurb:
      "Freshly muddled strawberries with jasmine green tea, topped with our signature salty-sweet cream cloud.",
    notes: ["Berry", "Fluffy", "Salty-Sweet"],
    color: "#e35d6a",
  },
  {
    id: "blueberry-moon-milk",
    name: "Blueberry Moon Milk",
    mood: "latte",
    badge: "Sleep",
    caffeine: "none",
    price: 7.0,
    blurb:
      "A caffeine-free warm embrace of butterfly pea flower, blueberry reduction, and calming ashwagandha.",
    notes: ["Calming", "Warm", "Herbal"],
    color: "#5b7bb5",
  },
  {
    id: "sparkling-lychee-zen",
    name: "Sparkling Lychee Zen",
    mood: "sparkling",
    badge: "Sparkling",
    caffeine: "low",
    price: 6.75,
    blurb:
      "White tea base carbonated to perfection with exotic lychee and a hint of garden mint.",
    notes: ["Bubbly", "Exotic", "Light"],
    color: "#cdb892",
  },
  {
    id: "velvet-spice-cloud",
    name: "Velvet Spice Cloud",
    mood: "cloud",
    badge: "Spiced",
    caffeine: "high",
    price: 7.25,
    blurb:
      "Our signature masala chai topped with a brown sugar foam cloud and toasted spices.",
    notes: ["Spicy", "Bold", "Warm"],
    color: "#a9683f",
  },
];

// Helper: filter + search in one place (pure function, easy to test)
export function filterDrinks(drinks, mood, query) {
  const q = query.trim().toLowerCase();
  return drinks.filter((d) => {
    const moodMatch = mood === "all" || d.mood === mood;
    const textMatch =
      q === "" ||
      d.name.toLowerCase().includes(q) ||
      d.notes.some((n) => n.toLowerCase().includes(q));
    return moodMatch && textMatch;
  });
}