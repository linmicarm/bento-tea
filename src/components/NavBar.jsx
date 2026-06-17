// ============================================
// NavBar — shared header across all three pages.
//
// Uses React Router's <NavLink> instead of <Link> because
// NavLink automatically knows when its route is active, so we
// can style the current page's link (the maroon underline in
// the design) without tracking "which page am I on?" ourselves.
// ============================================

import { NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import "./NavBar.css";

// The links are data, not hardcoded markup. Keeping them in an
// array means adding a page later is a one-line change, and we
// can .map() over them instead of copy-pasting <NavLink>s.
const LINKS = [
  { to: "/", label: "Drinks", end: true }, // `end` = only active on exact "/"
  { to: "/discover", label: "Discover" },
  { to: "/pantry", label: "Pantry" },
];

export default function NavBar({ onCartClick }) {
  // Pull the live item count out of cart context. Because this
  // comes from shared state, the badge updates on every page
  // the instant something is added — no prop-drilling needed.
  const { count } = useCart();

  return (
    <header className="nav">
      <div className="container nav-inner">
        {/* Brand mark. Links home. The little cup glyph keeps it
            playful without needing an image asset. */}
        <NavLink to="/" className="nav-brand" end>
          <span className="nav-brand-mark" aria-hidden="true">☕</span>
          Bento Tea
        </NavLink>

        {/* Primary navigation. aria-label names this <nav> for
            screen readers since there can be more than one nav. */}
        <nav className="nav-links" aria-label="Primary">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              // NavLink hands us an { isActive } flag. We use it to
              // conditionally add the "active" class — that's what
              // draws the underline under the current page.
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Cart button. The badge only renders when count > 0
            (short-circuit &&) so an empty cart shows no number. */}
        <div className="nav-actions">
          <button
            className="nav-icon-btn"
            onClick={onCartClick}
            aria-label={`Open cart, ${count} items`}
          >
            🛍️
            {count > 0 && <span className="nav-cart-badge">{count}</span>}
          </button>
          <button className="nav-icon-btn" aria-label="Account">
            👤
          </button>
        </div>
      </div>
    </header>
  );
}