// ============================================
// Image manifest — all stock photos in one place.
//
// Every photo is sourced from Unsplash (free to use under the
// Unsplash License). Attribution isn't legally required by that
// license, but we credit each photographer here and in README.md
// because it's good practice and professional.
//
// HOW THIS WORKS:
//   - `file` is the local path (served from /public, so it resolves
//     to "/images/<name>" at runtime — works in dev and after build).
//   - `download` is the Unsplash CDN URL the setup script pulls from.
//   - `credit` / `creditUrl` / `photoUrl` power the README credits.
//
// To populate the actual image files, run:  bash download-images.sh
// (You run it once locally — it needs internet, which the build
//  sandbox didn't have.)
// ============================================

const U = "https://images.unsplash.com/";

// Each entry: the photo id slug + crop params for a consistent look.
// q=80 = quality, w=800 = width, fit=crop keeps aspect predictable.
const params = "?q=80&w=800&auto=format&fit=crop";

export const IMAGES = {
  // ---- Menu / curated drinks ----
  "sweet-potato-matcha": {
    file: "/images/sweet-potato-matcha.jpg",
    download: `${U}photo-1536256263959-770b48d82b0a${params}`,
    alt: "Layered matcha and purple sweet potato latte in a glass",
    credit: "Jason Leung",
    creditUrl: "https://unsplash.com/@ninjason",
    photoUrl: "https://unsplash.com/photos/matcha-latte-rW_EmeV7dEU",
  },
  "peach-blossom-lemonade": {
    file: "/images/peach-blossom-lemonade.jpg",
    download: `${U}photo-1497534547324-0ebb3f052e88${params}`,
    alt: "Glass of peach lemonade garnished with peach slices",
    credit: "Olivie Strauss",
    creditUrl: "https://unsplash.com/@olivie_strauss",
    photoUrl: "https://unsplash.com/photos/a-glass-of-peach-juice-surrounded-by-peaches-n3BDQAm2-IU",
  },
  "strawberry-cloud-sip": {
    file: "/images/strawberry-cloud-sip.jpg",
    download: `${U}photo-1638176066666-ffb2f013c7dd${params}`,
    alt: "Pink strawberry milk drink topped with cream",
    credit: "Kofi Buckley",
    creditUrl: "https://unsplash.com/@kofibuckley",
    photoUrl: "https://unsplash.com/photos/a-pink-drink-in-a-mason-jar-on-a-white-background-RWjAFiWFj58",
  },
  "blueberry-moon-milk": {
    file: "/images/blueberry-moon-milk.jpg",
    download: `${U}photo-1628997399483-58421ffcc875${params}`,
    alt: "Blue butterfly-pea moon milk being poured into a glass",
    credit: "Phix Nguyen",
    creditUrl: "https://unsplash.com/@phix",
    photoUrl: "https://unsplash.com/photos/white-ceramic-teapot-pouring-water-on-clear-glass-fHBDVRudzbQ",
  },
  "sparkling-lychee-zen": {
    file: "/images/sparkling-lychee-zen.jpg",
    download: `${U}photo-1629201951991-97db4f24c61c${params}`,
    alt: "Fresh strawberries in a woven basket",
    credit: "Anirudha Rasane",
    creditUrl: "https://unsplash.com/@anirudha_rasane",
    photoUrl: "https://unsplash.com/photos/strawberries-on-brown-woven-basket-t0evqPJBFFE",
  },
  "velvet-spice-cloud": {
    file: "/images/velvet-spice-cloud.jpg",
    download: `${U}photo-1578374173705-969cbe6f2d6b${params}`,
    alt: "Spiced masala chai latte with foam and cinnamon",
    credit: "Mae Mu",
    creditUrl: "https://unsplash.com/@picoftasty",
    photoUrl: "https://unsplash.com/s/photos/chai-latte",
  },

  // ---- Hero ----
  "hero-bottle": {
    file: "/images/hero-bottle.jpg",
    download: `${U}photo-1556679343-c7306c1976bc${params}`,
    alt: "Bottled cold-brew tea catching warm sunlight",
    credit: "Toa Heftiba",
    creditUrl: "https://unsplash.com/@heftiba",
    photoUrl: "https://unsplash.com/s/photos/bottled-tea",
  },

  // ---- Fridge drinks ----
  "rose-milk-tea": {
    file: "/images/rose-milk-tea.jpg",
    download: `${U}photo-1561336313-0bd5e0b27ec8${params}`,
    alt: "Rose milk tea in a glass on a red background",
    credit: "Olivie Strauss",
    creditUrl: "https://unsplash.com/@olivie_strauss",
    photoUrl: "https://unsplash.com/s/photos/strawberry-milk",
  },
  "honey-jasmine": {
    file: "/images/honey-jasmine.jpg",
    download: `${U}photo-1597481499750-3e6b22637e12${params}`,
    alt: "Golden honey jasmine iced tea bottle",
    credit: "Daniel Stiel",
    creditUrl: "https://unsplash.com/@danielstiel",
    photoUrl: "https://unsplash.com/s/photos/iced-tea",
  },
  "peach-lemonade-fridge": {
    file: "/images/peach-lemonade-fridge.jpg",
    download: `${U}photo-1437418747212-8d9709afab22${params}`,
    alt: "Peach lemonade bottle backlit warm",
    credit: "Jarritos Mexican Soda",
    creditUrl: "https://unsplash.com/@jarritos",
    photoUrl: "https://unsplash.com/photos/great-value-peach-bottle-beside-clear-drinking-glass-d6B0tuuVVWI",
  },
  "earl-grey-cold-brew": {
    file: "/images/earl-grey-cold-brew.jpg",
    download: `${U}photo-1499638673689-79a0b5115d87${params}`,
    alt: "Earl grey cold brew in a tall glass",
    credit: "The Matter of Food",
    creditUrl: "https://unsplash.com/@thematteroffood",
    photoUrl: "https://unsplash.com/photos/clear-drinking-glass-with-lemon-juice-coZ-TTV-zw4",
  },
  "hibiscus-cooler": {
    file: "/images/hibiscus-cooler.jpg",
    download: `${U}photo-1654922704274-cd34f165c5e7${params}`,
    alt: "Glass of red hibiscus iced tea",
    credit: "Eiliv Aceron",
    creditUrl: "https://unsplash.com/@shootdelicious",
    photoUrl: "https://unsplash.com/photos/a-glass-with-a-drink-in-it-kOoMCheZesE",
  },
  "matcha-feature": {
    file: "/images/matcha-feature.jpg",
    download: `${U}photo-1515823662972-da6a2e4d3002${params}`,
    alt: "Overhead of a ceremonial matcha latte",
    credit: "Jason Leung",
    creditUrl: "https://unsplash.com/@ninjason",
    photoUrl: "https://unsplash.com/photos/matcha-latte-rW_EmeV7dEU",
  },

  // ---- Pantry essentials ----
  "pantry-case": {
    file: "/images/pantry-case.jpg",
    download: `${U}photo-1591197172062-c718f82aba20${params}`,
    alt: "Linen-wrapped insulated carrying case",
    credit: "Sarah Dorweiler",
    creditUrl: "https://unsplash.com/@sarahdorweiler",
    photoUrl: "https://unsplash.com/s/photos/linen-bag",
  },
  "pantry-straws": {
    file: "/images/pantry-straws.jpg",
    download: `${U}photo-1554327075-31266866daa7${params}`,
    alt: "Reusable straws in a cup",
    credit: "david lalang",
    creditUrl: "https://unsplash.com/@davidmac",
    photoUrl: "https://unsplash.com/photos/brown-sticks-I05cutCDI_0",
  },
};

// Helper: look up an image entry by key, with a safe fallback so a
// missing key never crashes a component (returns null -> caller can
// fall back to a gradient).
export function img(key) {
  return IMAGES[key] || null;
}