# 🍵 Bento Tea

A kawaii / sticker-book storefront for a fictional ready-to-sip tea brand —
three routed pages (landing, a filterable drink menu, and a "sip fridge"
dashboard) built with React + Vite.

**Live demo:** https://linmicarm.github.io/bento-tea/

## Screenshots

**Landing**

<img width="1895" height="946" alt="image" src="https://github.com/user-attachments/assets/c07b030d-2537-46db-83c1-8836b80aeb76" />

<img width="1897" height="938" alt="image" src="https://github.com/user-attachments/assets/9d2ae46c-e761-46a2-8ef2-6bf3152a80d1" />

<img width="1896" height="934" alt="image" src="https://github.com/user-attachments/assets/f8a663df-087c-4745-a973-9fb7d5ed771c" />

<img width="1898" height="938" alt="image" src="https://github.com/user-attachments/assets/6539d17e-9c58-472e-8f97-8273861980f6" />

**Menu**

<img width="670" height="939" alt="image" src="https://github.com/user-attachments/assets/25c833b7-5f9e-4daa-a726-509186a76781" />

**Sip Fridge**

<img width="814" height="942" alt="image" src="https://github.com/user-attachments/assets/a1406f0c-1899-4dd5-a818-a31f14b2b4f6" />

---

## Why I built this

I wanted a portfolio piece that demonstrated two things at once: that I can
build a real, stateful React app (routing, shared state, derived data), and
that I can take a *visual concept* and drive it all the way to a coherent,
opinionated interface — not a tutorial clone.

The starting point was an experiment. I designed the original screens in
**Google Stitch** (Google's AI design tool) to see how far an AI-generated
layout could take me, then treated those exports as a spec to implement and,
ultimately, to redesign. A lot of this project was the gap between "a design
that looks finished in a mockup" and "a design that actually holds together
as a built, responsive, interactive site" — closing that gap was the point.

The brand identity ("magical-girl tea shop" → full kawaii sticker-book) is
deliberately distinctive. Generic pastel SaaS templates are easy to produce
and forgettable; I wanted something with a clear, committed aesthetic that a
reviewer would remember.

---

## Tech stack & decisions

| Area | Choice | Why |
|------|--------|-----|
| Framework | React 18 + Vite | Fast dev server, instant HMR, zero-config; Vite's build is what I'll deploy. |
| Routing | React Router (3 routes) | Real multi-page feel with client-side nav; no full reloads between pages. |
| State | Context + `useReducer` (cart) | Cart is needed on every page, so it lives in context, not prop-drilled. A reducer (not `useState`) keeps the add/remove/decrement rules in one place. |
| Styling | Plain CSS + a token system | No UI library on purpose — I wanted to own the visual language. Every color, border, and shadow derives from CSS custom properties in `index.css`, so a full restyle is a token change, not a find-and-replace. |
| Data | Local JS modules + pure helpers | `drinks.js` / `fridge.js` hold the data; filtering and the low-stock rule are pure functions, separated from components so they're trivially testable. |
| Images | Local files + a manifest | Photos live in `public/images/`; `images.js` is a single source of truth for paths, alt text, and credits. A graceful gradient fallback means a missing file never breaks the layout. |

### Design rationale

- **Token-driven styling.** The entire look is controlled by a handful of
  variables — `--outline`, `--bd`, `--pop` (the offset shadow), and the color
  palette. The sticker-book aesthetic (thick outlines + hard offset shadows +
  candy pastels) is applied consistently because every component reads from the
  same tokens. This is also what made multiple ground-up restyles cheap.
- **Derived state, not duplicated state.** The filtered drink list on the menu
  is *computed every render* from the active filter + search query, never stored
  in its own `useState`. Storing it would invite stale-state bugs; deriving it
  is the React-idiomatic move.
- **Reusable presentational components.** `DrinkCard` is rendered on both the
  menu and (in spirit) the fridge. It takes data in as a prop and fires one
  action (add to cart) — it doesn't know which page it's on, which is exactly
  why it's reusable.
- **Graceful degradation for images.** Each image slot falls back to a branded
  gradient if the file is missing, so the site is always presentable even
  mid-setup or if a download fails.

---

## Run locally

```bash
npm install
bash download-images.sh   # pulls stock photos into public/images/ (run once)
npm run dev
```

`download-images.sh` verifies each download and reports failures by name. If
one fails, open its `photoUrl` in `src/data/images.js`, download it manually
from Unsplash, and save it to `public/images/<name>.jpg`. (`peach-blossom-
lemonade` is an Unsplash+ photo placed manually and intentionally skipped by
the script.)

---

## Project structure

```
src/
  main.jsx                 router + CartProvider
  index.css                design tokens (colors, outlines, shadows) + base styles
  context/CartContext.jsx  shared cart state (reducer)
  data/
    drinks.js              menu catalog + filterDrinks()  ← pure
    fridge.js              fridge stock + isLowStock()    ← pure
    images.js              photo manifest (paths, alt, credits)
  components/  NavBar · Footer · DrinkCard · CartDrawer   (.jsx + .css each)
  pages/       Landing · Menu · Fridge                    (.jsx + .css each)
public/
  images/                  stock photos (populated by download-images.sh)
```

---

## Problems I ran into (and how I solved them)

- **The whole site rendered dark on first build.** The OS dark-mode preference
  was bleeding through because nothing forced a color scheme. Fix:
  `:root { color-scheme: light; }`. Lesson: browsers apply system theming to
  form controls and defaults unless you explicitly opt out.
- **Colored section backgrounds were clipped to a narrow column.** I'd put the
  `container` (max-width) class directly on the `<section>`, so the background
  only spanned the centered content. Fix: move `container` to an *inner* wrapper
  so the section background goes full-bleed while content stays centered.
- **Restyle churn broke CSS that referenced deleted tokens.** When I overhauled
  the design system, several component stylesheets still pointed at old custom
  properties (`--shadow-card`, `--pink-soft`) that no longer existed, silently
  falling back to nothing. Lesson: when renaming design tokens, grep the whole
  `src/` tree for the old names before assuming it's done.
- **Stock-image sourcing was the biggest time sink.** Guessed/constructed
  Unsplash photo IDs 404'd constantly. The reliable method turned out to be
  fetching each photo's page and pulling the real CDN id and photographer from
  the page metadata. I also learned to detect **Unsplash+** (premium) photos —
  they're paywalled, can't be auto-downloaded, and need separate handling.
- **A "show more of the image" request that looked like a no-op.** Increasing
  the card image height barely changed flat-color test placeholders, which made
  it look broken. The change was real; the *test fixtures* were hiding it.
  Lesson: test with representative content, not solid rectangles.
- **`object-fit: cover` cropping subjects badly.** Cover always zoom-fills, so
  off-center drinks got chopped. Added an optional per-image `position` field
  (`object-position`) so individual photos can set their focal point.
- **Images worked locally but vanished on the deployed site.** This was the
  trickiest bug of the project. The image paths in the manifest were written
  root-relative (`/images/foo.jpg`), which is correct locally where the app is
  served from `/`. But GitHub Pages serves the site from a subpath
  (`/bento-tea/`), so the browser requested `linmicarm.github.io/images/...`
  instead of `.../bento-tea/images/...` — one level too high — and every image
  404'd. The other Vite assets (JS/CSS) were fine because the `base` config
  rewrites *those* automatically; it doesn't touch string paths I hardcode in
  data. Fix: resolve each image path against `import.meta.env.BASE_URL` in the
  `img()` helper, so it's `/` in dev and `/bento-tea/` in the build — one change
  instead of editing 16 paths. Lesson: on a subpath deploy, any asset URL you
  build by hand (not through `import`) needs the base prefix, and "works locally"
  guarantees nothing about a subpath host.

---

## What I learned

- Putting business rules (filtering, low-stock threshold) in **pure functions
  separate from components** makes them readable, reusable, and testable — and
  keeps components focused on rendering.
- A **design-token system pays for itself** the moment the design changes. I
  restyled this app from scratch more than once; because everything derived
  from variables, each overhaul was hours, not days.
- **Deriving state beats storing it.** Every bug I *didn't* have around the
  filter/search came from never duplicating the filtered list into state.
- **An AI-generated mockup is a starting point, not a finish line.** Google
  Stitch gave me a fast first layout, but the real work — responsiveness,
  interaction, visual cohesion, accessibility — was all on the implementation
  side. The mockup couldn't tell me where the whitespace would feel dead or
  where a section would read as generic.
- Small correctness touches (pluralizing "1 Bottle" vs "2 Bottles", a live
  copyright year, empty-cart states) are what separate "looks done" from
  "feels done."

---

## Optimizations / what I'd do next time

- **Decide the design system before building components.** I rebuilt component
  CSS several times chasing the aesthetic. Locking tokens and a couple of
  reference components first would have saved the churn.
- **Use CSS Modules (or a scoping strategy) from day one.** Plain global CSS
  with name-prefixing works but relies on discipline; modules make collisions
  impossible and would read as more deliberate in review.
- **Replace emoji decorations with SVG.** The doodles/icons are emoji for
  speed; hand-drawn SVGs would be sharper and on-brand.
- **Add tests for the pure helpers.** `filterDrinks` and `isLowStock` are ideal
  unit-test targets and I left them untested.
- **Lazy-load routes** (`React.lazy` + `Suspense`) to trim the initial bundle.
- **Wire real data.** The cart, fridge, and menu are mock-data driven; the next
  step is a real API and persistence.
- **Deployment note:** this uses `BrowserRouter`, which 404s on direct loads of
  sub-routes on static hosts like GitHub Pages. Resolve with `HashRouter` or a
  `404.html` redirect before deploying.

---

## Photo credits

All photos from [Unsplash](https://unsplash.com), free to use under the
Unsplash License (attribution not required, but given). One photo is licensed
under Unsplash+ as noted.

| Image | Photographer |
|-------|--------------|
| Sweet Potato Matcha | [Yue WU](https://unsplash.com/@samuelwu) |
| Peach Blossom Lemonade | [Olivie Strauss](https://unsplash.com/@olivie_strauss) (Unsplash+) |
| Strawberry Cloud Sip | [Trinh Le Nguyen Ai](https://unsplash.com/@sinoolee) |
| Blueberry Moon Milk | [Phix Nguyen](https://unsplash.com/@phix) |
| Sparkling Lychee Zen | [Anirudha Rasane](https://unsplash.com/@anirudha_rasane) |
| Velvet Spice Cloud | [Ben Moreland](https://unsplash.com/@relentlessjpg) |
| Hero bottle | [Olivier Guillard](https://unsplash.com/@olivier_twwli) |
| Rose Milk Tea | [mahyar motebassem](https://unsplash.com/@mahyarmotebassem) |
| Honey Jasmine | [Tang Don](https://unsplash.com/@dontang) |
| Peach Lemonade (fridge) | [alexanderafan](https://unsplash.com/@alexanderafan) |
| Earl Grey Cold Brew | [The Matter of Food](https://unsplash.com/@thematteroffood) |
| Hibiscus Cooler | [Eiliv Aceron](https://unsplash.com/@shootdelicious) |
| Matcha (fridge feature) | [Jason Leung](https://unsplash.com/@ninjason) |
| Insulated Carrying Case | [Anthony Espinosa](https://unsplash.com/@thony_espi) |
| Pairings bottle | [Aasing Gwok](https://unsplash.com/@aasing_gwok) |
| Glass Straw Set | [david lalang](https://unsplash.com/@davidmac) |
