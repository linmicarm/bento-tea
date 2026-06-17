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
    download: `${U}photo-1734750913381-055707c3510e${params}`,
    alt: "Layered matcha and purple sweet potato drink in a glass",
    credit: "Yue WU",
    creditUrl: "https://unsplash.com/@samuelwu",
    photoUrl: "https://unsplash.com/photos/a-glass-filled-with-liquid-sitting-on-top-of-a-table-1m7BTjelSLw",
  },
  "peach-blossom-lemonade": {
    file: "/images/peach-blossom-lemonade.jpg",
    // Unsplash+ premium photo — placed in public/images/ manually,
    // NOT fetched by download-images.sh (it's behind the paywall).
    download: null,
    alt: "Peach drink in a glass beside pink flowers",
    credit: "Olivie Strauss",
    creditUrl: "https://unsplash.com/@olivie_strauss",
    photoUrl: "https://unsplash.com/photos/a-glass-filled-with-a-drink-next-to-pink-flowers-iOBs17FVW-A",
    license: "Unsplash+",
  },
  "strawberry-cloud-sip": {
    file: "/images/strawberry-cloud-sip.jpg",
    download: `${U}photo-1629174113399-14e5709f5e8f${params}`,
    alt: "Strawberry milk drink with cream in a glass",
    credit: "Trinh Le Nguyen Ai",
    creditUrl: "https://unsplash.com/@sinoolee",
    photoUrl: "https://unsplash.com/photos/strawberry-and-white-milk-in-clear-drinking-glass-crX4jNcxgmE",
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
    download: `${U}photo-1519532059956-a63a37af5deb${params}`,
    alt: "Spiced chai latte in a glass on a wooden table",
    credit: "Ben Moreland",
    creditUrl: "https://unsplash.com/@relentlessjpg",
    photoUrl: "https://unsplash.com/photos/clear-drinking-glass-with-brown-liquid-on-brown-wooden-table-eSzClaMXNkk",
  },

  // ---- Hero ----
  "hero-bottle": {
    file: "/images/hero-bottle.jpg",
    download: `${U}photo-1534353473418-4cfa6c56fd38${params}`,
    alt: "Tall glass of golden iced tea on a table",
    credit: "Olivier Guillard",
    creditUrl: "https://unsplash.com/@olivier_twwli",
    photoUrl: "https://unsplash.com/photos/clear-drinking-glass-filled-with-yellow-liquid-on-brown-table-AjG1BkDH4Zs",
  },

  // ---- Fridge drinks ----
  "rose-milk-tea": {
    file: "/images/rose-milk-tea.jpg",
    download: `${U}photo-1693682749788-962dfe938e95${params}`,
    alt: "Close-up of a creamy spiced tea",
    credit: "mahyar motebassem",
    creditUrl: "https://unsplash.com/@mahyarmotebassem",
    photoUrl: "https://unsplash.com/photos/a-close-up-of-a-cup-of-coffee-2WOpAH-NouQ",
  },
  "honey-jasmine": {
    file: "/images/honey-jasmine.jpg",
    download: `${U}photo-1641997827504-268ad940f1e3${params}`,
    alt: "Glass teapot of golden jasmine tea beside a cup",
    credit: "Tang Don",
    creditUrl: "https://unsplash.com/@dontang",
    photoUrl: "https://unsplash.com/photos/a-glass-teapot-filled-with-yellow-liquid-next-to-a-cup-of-tea-XTd_fyfd16Y",
  },
  "peach-lemonade-fridge": {
    file: "/images/peach-lemonade-fridge.jpg",
    download: `${U}photo-1745834311095-037ece649a69${params}`,
    alt: "Colorful peach drink garnished with a flower",
    credit: "alexanderafan",
    creditUrl: "https://unsplash.com/@alexanderafan",
    photoUrl: "https://unsplash.com/photos/a-colorful-cocktail-garnished-with-a-flower-vfQ-TCKwlC4",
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
    download: `${U}photo-1515823064-d6e0c04616a7${params}`,
    alt: "White teacup filled with ceremonial matcha",
    credit: "Jason Leung",
    creditUrl: "https://unsplash.com/@ninjason",
    photoUrl: "https://unsplash.com/photos/white-ceramic-teacup-filled-of-matcha-tea-Z-hvocTfR_s",
  },

  // ---- Pantry essentials ----
  "pantry-case": {
    file: "/images/pantry-case.jpg",
    download: `${U}photo-1563118001-17dcf66b3d85${params}`,
    alt: "Takeaway drink cups",
    credit: "Anthony Espinosa",
    creditUrl: "https://unsplash.com/@thony_espi",
    photoUrl: "https://unsplash.com/photos/two-disposable-cups-with-yellow-liquids-qQg17BZw1zg",
  },
  "pantry-straws": {
    file: "/images/pantry-straws.jpg",
    download: `${U}photo-1554327075-31266866daa7${params}`,
    alt: "Reusable straws in a cup",
    credit: "david lalang",
    creditUrl: "https://unsplash.com/@davidmac",
    photoUrl: "https://unsplash.com/photos/brown-sticks-I05cutCDI_0",
  },
  "pairings-bottle": {
    file: "/images/pairings-bottle.jpg",
    // Add a bottled-tea photo at public/images/pairings-bottle.jpg.
    // Falls back to a peach gradient if the file is missing.
    download: `${U}photo-1779497698160-c6d53a3964ed${params}`,
    alt: "Bottled tea on a shelf",
    credit: "Aasing Gwok",
    creditUrl: "https://unsplash.com/@aasing_gwok",
    photoUrl: "https://unsplash.com/photos/rows-of-red-liquid-bottles-on-a-store-shelf-EygMdfX_z9c",
  },
};

// Helper: look up an image entry by key, with a safe fallback so a
// missing key never crashes a component (returns null -> caller can
// fall back to a gradient).
//
// We resolve `file` against Vite's BASE_URL here. The manifest stores
// root-relative paths like "/images/foo.jpg"; in dev BASE_URL is "/"
// (so it's unchanged), but in the GitHub Pages build BASE_URL is
// "/bento-tea/", so the path becomes "/bento-tea/images/foo.jpg".
// Without this, deployed images 404 because the leading "/" points at
// the domain root instead of the repo subpath.
export function img(key) {
  const entry = IMAGES[key];
  if (!entry) return null;
  const base = import.meta.env.BASE_URL.replace(/\/$/, ""); // strip trailing /
  return {
    ...entry,
    file: base + entry.file, // e.g. "/bento-tea" + "/images/foo.jpg"
  };
}