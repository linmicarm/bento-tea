// ============================================
// Landing page ("/") — Image 2.
//
// The brand's front door. Mostly presentational: a hero, a row of
// curated drinks, a 3-step "ritual" section, and a pantry-essentials
// grid. The only interactive piece is the cart drawer (same pattern
// as the Menu page — this page owns the open/closed state).
//
// We reuse the first three DRINKS for the curated row rather than
// inventing new data, so there's one source of truth for products.
// ============================================

import { useState } from "react";
import { Link } from "react-router-dom";
import { DRINKS } from "../data/drinks.js";
import { img } from "../data/images.js";
import NavBar from "../components/NavBar.jsx";
import Footer from "../components/Footer.jsx";
import CartDrawer from "../components/CartDrawer.jsx";
import "./Landing.css";

// The three sipping-ritual steps. Kept as data because they ARE a
// real sequence (1 → 2 → 3), which is the one case where numbered
// markers genuinely encode meaning rather than just decorate.
const RITUAL = [
  {
    step: "01",
    title: "Cool and Calm",
    body: "Keep your Bento Tea chilled. The low temperature preserves the delicate aromatic oils of the leaf.",
  },
  {
    step: "02",
    title: "Gentle Shake",
    body: "For our lattes, a soft swirl integrates the natural ingredients without losing the texture.",
  },
  {
    step: "03",
    title: "Savor the Sip",
    body: "Allow the flavors to unfold on your palate. Be present with each refreshing note, wherever you are.",
  },
];

// Pantry essentials — laid out as an asymmetric "bento box" grid.
// `span` controls how much space each tile takes (the CSS grid
// reads these classes). The carrying case is the hero tile.
const PANTRY = [
  {
    name: "Insulated Carrying Case",
    desc: "Padded, linen-wrapped protection for your bottled tea.",
    tag: "Best Seller",
    tone: "sand",
    span: "big",       // large feature tile
    image: "pantry-case",
  },
  {
    name: "Glass Straw Set",
    desc: "Sustainable sipping for our bottled lattes.",
    tone: "peach",
    span: "wide",      // wide tile
    image: "pantry-straws",
  },
  { name: "Ice Molds", desc: "Sphere molds for a slow, even chill.", tone: "blush", span: "small" },
  { name: "Bottle Brush", desc: "Keep every bottle fresh between refills.", tone: "sage", span: "small" },
];

export default function Landing() {
  const [cartOpen, setCartOpen] = useState(false);

  // Take the first three drinks for the curated showcase row.
  const curated = DRINKS.slice(0, 3);

  return (
    <>
      <NavBar onCartClick={() => setCartOpen(true)} />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />

      <main>
        {/* ---- HERO --------------------------------------------- */}
        <section className="hero">
          {/* CSS-drawn sticker doodles (decorative, no emoji). */}
          <span className="hero-doodle doodle-star d-top" aria-hidden="true" />
          <span className="hero-doodle doodle-star d-small" aria-hidden="true" />
          <span className="hero-doodle doodle-blob d-bl" aria-hidden="true" />
          <span className="hero-doodle doodle-blob d-tr" aria-hidden="true" />
          <span className="hero-doodle doodle-ring" aria-hidden="true" />

          <div className="container hero-inner">
            <div className="hero-copy">
              <p className="eyebrow">Ready-to-sip rituals</p>
              {/* The two-tone headline: "Sip the" upright, then
                  "Sunshine" in italic display — the signature
                  typographic moment of the page. */}
              <h1 className="hero-title">
                Sip the
                <span className="hero-title-accent">Sunshine</span>
              </h1>
              <p className="hero-text">
                Cold-crafted and bottled for the moment. From creamy
                sweet potato matcha to crisp yuzu sparkling infusions,
                enjoy the art of tea wherever you go.
              </p>
              <div className="hero-actions">
                {/* "Shop Drinks" routes to the Menu page. Using <Link>
                    keeps it a client-side nav (no full reload). */}
                <Link to="/discover" className="btn btn-primary">
                  Shop Drinks
                </Link>
                <button className="btn btn-ghost">Our Process</button>
              </div>
            </div>

            {/* Hero visual: a real photo of bottled tea in a soft
                rounded frame that gently floats, with a glow halo
                behind it. Falls back to nothing if the image is
                missing (the frame's gradient shows through). */}
            <div className="hero-visual" aria-hidden="true">
              <div className="hero-photo">
                {img("hero-bottle") && (
                  <img src={img("hero-bottle").file} alt={img("hero-bottle").alt} />
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ---- CURATED DRINKS ----------------------------------- */}
        <section className="curated">
          <div className="container">
          <div className="curated-head">
            <div>
              <h2 className="section-title">Curated Drinks</h2>
              <p className="section-sub">
                Artisanal bottled tea, prepared with mindfulness and
                the finest botanicals.
              </p>
            </div>
            <Link to="/discover" className="curated-viewall">
              View All →
            </Link>
          </div>

          <div className="curated-row">
            {curated.map((drink) => (
              <Link
                to="/discover"
                key={drink.id}
                className="curated-item"
              >
                {/* Circular photo of the drink (falls back to a
                    color gradient if the image isn't downloaded). */}
                <div
                  className="curated-circle"
                  style={{
                    background: `radial-gradient(circle at 35% 30%, ${drink.color}cc, ${drink.color}66)`,
                  }}
                >
                  {img(drink.id) && (
                    <img src={img(drink.id).file} alt={img(drink.id).alt} loading="lazy" />
                  )}
                </div>
                <h3 className="curated-name">{drink.name}</h3>
                <p className="curated-blurb">{drink.blurb}</p>
              </Link>
            ))}
          </div>
          </div>
        </section>

        {/* ---- THE SIPPING RITUAL ------------------------------- */}
        <section className="ritual">
          <div className="container ritual-inner">
            <div className="ritual-visual" aria-hidden="true" />
            <div className="ritual-content">
              <p className="eyebrow">Mindfulness</p>
              <h2 className="section-title">The Sipping Ritual</h2>
              <ol className="ritual-steps">
                {RITUAL.map((r) => (
                  <li key={r.step} className="ritual-step">
                    <span className="ritual-num">{r.step}</span>
                    <div>
                      <h4 className="ritual-step-title">{r.title}</h4>
                      <p className="ritual-step-body">{r.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ---- PANTRY ESSENTIALS (bento grid) ------------------- */}
        <section className="pantry">
          <div className="container">
          <h2 className="section-title pantry-title">Pantry Essentials</h2>
          <div className="pantry-bento">
            {PANTRY.map((item) => (
              <div
                key={item.name}
                className={`pantry-card pantry-${item.tone} pantry-${item.span}`}
              >
                {/* Optional photo, shown for tiles that have one. */}
                {item.image && img(item.image) && (
                  <img
                    className="pantry-img"
                    src={img(item.image).file}
                    alt={img(item.image).alt}
                    loading="lazy"
                  />
                )}
                <div className="pantry-text">
                  {item.tag && <span className="pantry-tag">{item.tag}</span>}
                  <h3 className="pantry-name">{item.name}</h3>
                  <p className="pantry-desc">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}