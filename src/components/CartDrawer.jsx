// ============================================
// CartDrawer — slide-out cart panel.
//
// Opened from the nav's bag icon. Reads everything it needs from
// cart context (items, total, and the mutation actions), so it
// stays in sync no matter which page you're on. The drawer's
// open/closed state is owned by whatever page renders it, passed
// in via the `open` + `onClose` props (lifting state up).
// ============================================

import { useCart } from "../context/CartContext.jsx";
import "./CartDrawer.css";

export default function CartDrawer({ open, onClose }) {
  // Grab the cart data and every action the drawer's buttons need.
  const { items, total, add, decrement, remove, clear } = useCart();

  return (
    // We always render the drawer, but toggle an "open" class to
    // slide it in/out via CSS transform. This animates smoothly,
    // whereas conditionally mounting/unmounting it would just snap.
    <>
      {/* Dim backdrop. Only visible when open. Clicking it closes
          the drawer — a standard, expected interaction. */}
      <div
        className={open ? "drawer-backdrop open" : "drawer-backdrop"}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* The panel itself. role="dialog" + aria-label tell screen
          readers this is a modal cart. */}
      <aside
        className={open ? "drawer open" : "drawer"}
        role="dialog"
        aria-label="Shopping cart"
        aria-hidden={!open}
      >
        <div className="drawer-head">
          <h3 className="drawer-title">Your Order</h3>
          <button
            className="drawer-close"
            onClick={onClose}
            aria-label="Close cart"
          >
            ✕
          </button>
        </div>

        {/* Empty state. An empty cart isn't an error — it's an
            invitation, so we give it a friendly line rather than
            a blank panel. */}
        {items.length === 0 ? (
          <div className="drawer-empty">
            <p className="drawer-empty-emoji" aria-hidden="true">🍵</p>
            <p>Your cart is waiting.</p>
            <p className="drawer-empty-sub">
              Add a drink to begin your ritual.
            </p>
          </div>
        ) : (
          <>
            {/* The list of items currently in the cart. */}
            <ul className="drawer-list">
              {items.map((item) => (
                <li key={item.id} className="drawer-item">
                  {/* tiny color chip echoing the drink's gradient */}
                  <span
                    className="drawer-item-chip"
                    style={{ background: item.color }}
                    aria-hidden="true"
                  />
                  <div className="drawer-item-info">
                    <span className="drawer-item-name">{item.name}</span>
                    <span className="drawer-item-price">
                      ${item.price.toFixed(2)}
                    </span>
                  </div>

                  {/* Quantity stepper. decrement() auto-removes the
                      item when qty hits 0 (handled in the reducer),
                      so the minus button doubles as a remove. */}
                  <div className="drawer-stepper">
                    <button
                      onClick={() => decrement(item.id)}
                      aria-label={`Remove one ${item.name}`}
                    >
                      −
                    </button>
                    <span className="drawer-qty">{item.qty}</span>
                    <button
                      onClick={() => add(item)}
                      aria-label={`Add one ${item.name}`}
                    >
                      +
                    </button>
                  </div>

                  <button
                    className="drawer-item-remove"
                    onClick={() => remove(item.id)}
                    aria-label={`Remove ${item.name} from cart`}
                  >
                    ✕
                  </button>
                </li>
              ))}
            </ul>

            {/* Footer: live total + actions. The total recalculates
                automatically because it's derived from cart state. */}
            <div className="drawer-foot">
              <div className="drawer-total">
                <span>Total</span>
                <span className="drawer-total-amount">
                  ${total.toFixed(2)}
                </span>
              </div>
              <button className="drawer-checkout">Checkout</button>
              <button className="drawer-clear" onClick={clear}>
                Clear cart
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}