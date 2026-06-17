# 🍵 Bento Tea

A magical-girl tea shop storefront — three routed pages (landing, drink
menu with live filter/search, and a "sip fridge" dashboard) built with
React + Vite. Soft, pastel, sparkly "soft-girl engineer" aesthetic.

## Run locally

```bash
npm install
bash download-images.sh   # pulls stock photos into public/images (once)
npm run dev
```

If `download-images.sh` reports any failures, open the `photoUrl` for
that image in `src/data/images.js`, download it from Unsplash, and save
it to `public/images/<name>.jpg`. The site works without images too —
each image falls back to a soft color gradient.

## Tech

- React 18 + Vite
- React Router (3 pages)
- Cart state via Context + useReducer
- Pure helper functions in `src/data/` (filtering, low-stock rule)
- All styling in plain CSS with a token system in `src/index.css`

## Project structure

```
src/
  main.jsx                 router + CartProvider
  index.css                design tokens (colors, fonts, glow, sparkle)
  context/CartContext.jsx  shared cart state
  data/
    drinks.js              menu catalog + filterDrinks()
    fridge.js              fridge stock + isLowStock()
    images.js              photo manifest + credits
  components/  NavBar · Footer · DrinkCard · CartDrawer
  pages/       Landing · Menu · Fridge
```

## Photo credits

All photos from [Unsplash](https://unsplash.com), free to use under the
Unsplash License. Attribution not required, but gratefully given:

| Image                   | Photographer                                                |
| ----------------------- | ----------------------------------------------------------- |
| Sweet Potato Matcha     | [Jason Leung](https://unsplash.com/@ninjason)               |
| Peach Blossom Lemonade  | [Olivie Strauss](https://unsplash.com/@olivie_strauss)      |
| Strawberry Cloud Sip    | [Kofi Buckley](https://unsplash.com/@kofibuckley)           |
| Blueberry Moon Milk     | [Phix Nguyen](https://unsplash.com/@phix)                   |
| Sparkling Lychee Zen    | [Anirudha Rasane](https://unsplash.com/@anirudha_rasane)    |
| Velvet Spice Cloud      | [Mae Mu](https://unsplash.com/@picoftasty)                  |
| Hero bottle             | [Toa Heftiba](https://unsplash.com/@heftiba)                |
| Rose Milk Tea           | [Olivie Strauss](https://unsplash.com/@olivie_strauss)      |
| Honey Jasmine           | [Daniel Stiel](https://unsplash.com/@danielstiel)           |
| Peach Lemonade (fridge) | [Jarritos Mexican Soda](https://unsplash.com/@jarritos)     |
| Earl Grey Cold Brew     | [The Matter of Food](https://unsplash.com/@thematteroffood) |
| Hibiscus Cooler         | [Eiliv Aceron](https://unsplash.com/@shootdelicious)        |
| Matcha (fridge feature) | [Jason Leung](https://unsplash.com/@ninjason)               |
| Insulated Carrying Case | [Sarah Dorweiler](https://unsplash.com/@sarahdorweiler)     |
| Glass Straw Set         | [david lalang](https://unsplash.com/@davidmac)              |
