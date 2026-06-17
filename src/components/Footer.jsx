// ============================================
// Footer — shared across all three pages.
//
// Pure presentational component: no state, no props. It just
// renders the same markup everywhere, so it lives on its own
// and gets dropped into the bottom of each page.
// ============================================

import "./Footer.css";

// Footer links kept as data (same pattern as NavBar) so the
// list is easy to edit and we render it with .map() instead of
// repeating <a> tags by hand.
const FOOTER_LINKS = ["Sustainability", "Wholesale", "Rituals", "Contact"];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        {/* Left: brand + copyright. The year is generated at
            runtime so it never goes stale — small touch, but it
            means you're not hardcoding "2024" forever. */}
        <div className="footer-brand">
          <h4 className="footer-name">Bento Tea</h4>
          <p className="footer-copy">
            © {new Date().getFullYear()} Bento Tea. Steeped with love.
          </p>
        </div>

        {/* Center: utility links. */}
        <nav className="footer-links" aria-label="Footer">
          {FOOTER_LINKS.map((label) => (
            <a key={label} href="#" className="footer-link">
              {label}
            </a>
          ))}
        </nav>

        {/* Right: socials. aria-labels because the icons are
            decorative glyphs with no text a screen reader can read. */}
        <div className="footer-social">
          <a href="#" aria-label="Instagram" className="footer-social-link">
            ⓘ
          </a>
          <a href="#" aria-label="Twitter" className="footer-social-link">
            ✦
          </a>
        </div>
      </div>
    </footer>
  );
}