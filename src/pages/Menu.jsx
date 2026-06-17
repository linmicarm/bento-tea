// ============================================
// Menu page ("/discover") — Image 1.
//
// The most interactive page. It owns three pieces of local state:
//   1. which mood filter is active
//   2. the search query
//   3. whether the cart drawer is open
// It combines the filter + search through the pure filterDrinks()
// helper from data/drinks.js, then renders the results as a grid
// of <DrinkCard>s. Filtering logic lives in the data file (easy to
// test); this component just wires state to UI.
// ============================================

import { useState } from "react";
import { DRINKS, MOODS, filterDrinks } from "../data/drinks.js";
import NavBar from "../components/NavBar.jsx";
import Footer from "../components/Footer.jsx";
import DrinkCard from "../components/DrinkCard.jsx";
import CartDrawer from "../components/CartDrawer.jsx";
import "./Menu.css";

export default function Menu() {
  // --- Local UI state -------------------------------------------
  const [mood, setMood] = useState("all");      // active filter pill
  const [query, setQuery] = useState("");        // search box text
  const [cartOpen, setCartOpen] = useState(false); // drawer open?

  // Derive the visible list every render by running the current
  // filter + query through our pure helper. We DON'T store this in
  // state — it's computed from other state, so keeping it in state
  // would risk it going stale. "Derive, don't duplicate."
  const visible = filterDrinks(DRINKS, mood, query);

  return (
    <>
      {/* NavBar gets the handler that opens the drawer. The bag
          icon in the nav calls this. */}
      <NavBar onCartClick={() => setCartOpen(true)} />

      {/* CartDrawer is controlled by this page's state. */}
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />

      <main className="menu">
        <div className="container">
          {/* Page header */}
          <header className="menu-header">
            <h1 className="menu-title">Discover Your Perfect Sip</h1>
            <p className="menu-sub">
              Explore our curated collection of artisanal prepared
              drinks, each crafted for its unique profile and
              ritualistic charm. Ready to enjoy.
            </p>
          </header>

          {/* Controls row: search + mood filter pills */}
          <div className="menu-controls">
            {/* Search. Controlled input: its value IS the state, and
                onChange updates state on every keystroke, which
                re-runs filterDrinks and re-renders the grid live. */}
            <div className="menu-search">
              <span className="menu-search-icon" aria-hidden="true">⌕</span>
              <input
                type="text"
                placeholder="Search drinks or flavors…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search drinks"
              />
            </div>

            {/* Mood filter. Each pill sets the active mood. We compare
                m.id === mood to decide which pill gets the active style. */}
            <div className="menu-filters" role="group" aria-label="Filter by mood">
              {MOODS.map((m) => (
                <button
                  key={m.id}
                  className={m.id === mood ? "menu-pill active" : "menu-pill"}
                  onClick={() => setMood(m.id)}
                  aria-pressed={m.id === mood}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {/* Results. If nothing matches, show a helpful empty state
              instead of a blank grid. Otherwise map drinks to cards. */}
          {visible.length === 0 ? (
            <div className="menu-empty">
              <p className="menu-empty-emoji" aria-hidden="true">🔍</p>
              <p>No sips match that search.</p>
              <button
                className="btn btn-ghost"
                onClick={() => {
                  setQuery("");
                  setMood("all");
                }}
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="menu-grid">
              {visible.map((drink) => (
                <DrinkCard key={drink.id} drink={drink} />
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}