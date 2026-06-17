// ============================================
// DrinkCard — the reusable drink card.
//
// This is the most-reused component in the app: it appears in
// the Menu grid AND on the Fridge page. Because it takes the
// drink as a prop and reads the cart from context, the SAME
// component works anywhere without changes — that's the whole
// point of a "presentational + one action" component.
// ============================================

import { useCart } from "../context/CartContext.jsx";
import { img } from "../data/images.js";
import "./DrinkCard.css";

// Maps each caffeine level to how we display it: a label plus a
// lightning-bolt count. Keeping this as a lookup object (instead
// of an if/else chain inside the JSX) keeps the render clean and
// makes adding a new level a one-line change.
const CAFFEINE = {
  none: { label: "None", bolts: 0 },
  low: { label: "Low", bolts: 1 },
  med: { label: "Med", bolts: 2 },
  high: { label: "High", bolts: 3 },
};

export default function DrinkCard({ drink }) {
  // We only need the `add` action here, so we destructure just
  // that one thing out of the cart context rather than grabbing
  // the whole object.
  const { add } = useCart();

  // Look up this drink's caffeine display info. The `|| CAFFEINE.none`
  // is a safety net: if a drink ever has a bad caffeine value, we
  // fall back to "None" instead of crashing.
  const caf = CAFFEINE[drink.caffeine] || CAFFEINE.none;

  return (
    <article className="card">
      {/* Image area. We use a real photo if one exists for this
          drink (looked up by id), and fall back to the drink's
          color gradient if the file is missing — so a not-yet-
          downloaded image degrades gracefully instead of showing
          a broken-image icon. The gradient sits underneath as the
          background, and the <img> covers it when it loads. */}
      <div
        className="card-media"
        style={{
          background: `linear-gradient(160deg, ${drink.color}33, ${drink.color}aa)`,
        }}
      >
        {img(drink.id) && (
          <img
            className="card-img"
            src={img(drink.id).file}
            alt={img(drink.id).alt}
            loading="lazy"
            /* Optional per-image focal point. If an image entry sets
               a `position` (e.g. "center top"), use it to control
               which part stays visible when cropped; otherwise the
               CSS default (center) applies. */
            style={img(drink.id).position ? { objectPosition: img(drink.id).position } : undefined}
          />
        )}
        {/* The category badge (Latte / Fruity / etc.) pinned top-left. */}
        <span className="card-badge">{drink.badge}</span>
      </div>

      <div className="card-body">
        {/* Title row: name on the left, caffeine indicator on the right. */}
        <div className="card-head">
          <h3 className="card-name">{drink.name}</h3>
          <span className="card-caffeine" title={`Caffeine: ${caf.label}`}>
            {/* Render one ⚡ per bolt. Array(n).fill() makes an
                n-length array we can map over to repeat the icon. */}
            {caf.bolts === 0
              ? "○"
              : Array(caf.bolts).fill("⚡").join("")}{" "}
            <span className="card-caffeine-label">{caf.label}</span>
          </span>
        </div>

        {/* Short description. */}
        <p className="card-blurb">{drink.blurb}</p>

        {/* Flavor-note tags. Each note becomes a little pill. */}
        <div className="card-notes">
          {drink.notes.map((note) => (
            <span key={note} className="card-note">
              {note}
            </span>
          ))}
        </div>

        {/* Order button. Clicking calls add(drink), which updates
            shared cart state — so the nav badge and cart drawer
            both react instantly. toFixed(2) formats the price to
            two decimal places (7.5 -> "7.50"). */}
        <button className="card-order" onClick={() => add(drink)}>
          Order Now • ${drink.price.toFixed(2)}
        </button>
      </div>
    </article>
  );
}