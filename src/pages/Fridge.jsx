// ============================================
// Fridge dashboard ("/pantry") — Image 3.
//
// The most dashboard-like page. Renders the user's stocked drinks
// with progress bars and low-stock warnings driven by data. The
// featured drink gets a hero card; the rest fill a stock grid.
// Logic (the low-stock rule) lives in data/fridge.js so the UI
// just asks "is this low?" rather than re-deriving the threshold.
// ============================================

import { useState } from "react";
import {
  FRIDGE_STOCK,
  FRIDGE_SUMMARY,
  PAIRINGS,
  isLowStock,
} from "../data/fridge.js";
import { img } from "../data/images.js";
import NavBar from "../components/NavBar.jsx";
import Footer from "../components/Footer.jsx";
import CartDrawer from "../components/CartDrawer.jsx";
import "./Fridge.css";

// Small reusable progress bar. Takes left/capacity, computes a
// percentage, and colors itself red when stock is low. Defined
// in-file because it's only used here.
function StockBar({ left, capacity, low }) {
  const pct = Math.round((left / capacity) * 100);
  return (
    <div className="stockbar">
      <div className="stockbar-track">
        <div
          className={low ? "stockbar-fill low" : "stockbar-fill"}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export default function Fridge() {
  const [cartOpen, setCartOpen] = useState(false);

  // Split the featured drink out from the rest. find() grabs the
  // one flagged featured; filter() keeps everything else for the grid.
  const featured = FRIDGE_STOCK.find((d) => d.featured);
  const rest = FRIDGE_STOCK.filter((d) => !d.featured);

  return (
    <>
      <NavBar onCartClick={() => setCartOpen(true)} />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />

      <main className="fridge container">
        {/* ---- TOP ROW: feature card + summary panel ----------- */}
        <section className="fridge-top">
          {/* Featured drink — the "ready to sip" hero card. */}
          <div className="fridge-feature">
            <span className="fridge-feature-tag">Fridge Favorite</span>
            <h1 className="fridge-feature-title">Matcha Latte Morning</h1>
            <p className="fridge-feature-text">
              Chilled and ready to sip. Your fridge currently holds 2
              fresh bottles of our signature ceremonial matcha blend.
            </p>
            <button className="btn btn-primary">Grab from Fridge</button>
            <p className="fridge-feature-ready">✿ 2 Bottles Ready</p>
            {/* decorative circular photo of the featured matcha */}
            <div className="fridge-feature-circle" aria-hidden="true">
              {img("matcha-feature") && (
                <img src={img("matcha-feature").file} alt="" />
              )}
            </div>
          </div>

          {/* Summary stats panel. Each row reads from FRIDGE_SUMMARY. */}
          <aside className="fridge-summary">
            <h2 className="fridge-summary-title">Fridge Summary</h2>
            <dl className="fridge-summary-list">
              <div className="fridge-summary-row">
                <dt>Ready Drinks</dt>
                <dd>{FRIDGE_SUMMARY.ready}</dd>
              </div>
              <div className="fridge-summary-row">
                <dt>Restock Needed</dt>
                <dd className="warn">{FRIDGE_SUMMARY.restock}</dd>
              </div>
              <div className="fridge-summary-row">
                <dt>Delivery Due</dt>
                <dd>{FRIDGE_SUMMARY.delivery}</dd>
              </div>
            </dl>
            <button className="btn btn-ghost fridge-summary-btn">
              Manage Auto-Refill
            </button>
          </aside>
        </section>

        {/* ---- STOCK SECTION ----------------------------------- */}
        <section className="fridge-stock">
          <header className="fridge-stock-head">
            <h2 className="section-title">Your Sip Fridge</h2>
            <p className="section-sub">
              Cold-brewed and bottled for your convenience.
            </p>
          </header>

          <div className="fridge-grid">
            {/* The featured stock item gets a wide card with its
                progress bar and a refill action. */}
            {featured && (
              <div className="fridge-big-card">
                <div className="fridge-big-head">
                  <div
                    className="fridge-big-circle"
                    style={{ background: featured.color }}
                    aria-hidden="true"
                  >
                    {img(featured.image) && (
                      <img src={img(featured.image).file} alt={img(featured.image).alt} />
                    )}
                  </div>
                  {isLowStock(featured) && (
                    <span className="fridge-low-badge">⚠ Low Stock</span>
                  )}
                </div>
                <h3 className="fridge-big-name">{featured.name}</h3>
                <p className="fridge-big-desc">{featured.desc}</p>
                <div className="fridge-big-meta">
                  <span>Bottles Left</span>
                  <span>
                    {featured.left} / {featured.capacity}
                  </span>
                </div>
                <StockBar
                  left={featured.left}
                  capacity={featured.capacity}
                  low={isLowStock(featured)}
                />
                <button className="fridge-refill">⟳ Refill Now</button>
              </div>
            )}

            {/* The remaining drinks as compact stock cards. */}
            {rest.map((item) => {
              const low = isLowStock(item);
              return (
                <div key={item.id} className="fridge-card">
                  <div
                    className="fridge-card-swatch"
                    style={{ background: item.color }}
                    aria-hidden="true"
                  >
                    {img(item.image) && (
                      <img src={img(item.image).file} alt={img(item.image).alt} loading="lazy" />
                    )}
                  </div>
                  <div className="fridge-card-body">
                    <h4 className="fridge-card-name">{item.name}</h4>
                    <p className="fridge-card-desc">{item.desc}</p>
                    <span
                      className={low ? "fridge-card-stock low" : "fridge-card-stock"}
                    >
                      {item.left} {item.left === 1 ? "Bottle" : "Bottles"} Ready
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ---- PAIRINGS ---------------------------------------- */}
        <section className="fridge-pairings">
          <div className="fridge-pairings-copy">
            <h2 className="section-title">Perfect Pairings</h2>
            <p className="section-sub">
              Your fridge is missing some essential floral notes. Based
              on your current stock, we recommend adding these prepared
              drinks to your next subscription box.
            </p>
            <div className="fridge-pairings-list">
              {PAIRINGS.map((p) => (
                <div key={p.name} className="fridge-pairing">
                  <span
                    className="fridge-pairing-dot"
                    style={{ background: p.color }}
                    aria-hidden="true"
                  />
                  <div>
                    <span className="fridge-pairing-name">{p.name}</span>
                    <span className="fridge-pairing-note">{p.note}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="fridge-pairings-visual" aria-hidden="true">
            <div className="fridge-pairings-bottle">
              {img("pairings-bottle") && (
                <img src={img("pairings-bottle").file} alt={img("pairings-bottle").alt} />
              )}
            </div>
            <span className="fridge-pairings-new">New Arrival</span>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}