import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";

import { CartProvider } from "./context/CartContext.jsx";
import Landing from "./pages/Landing.jsx";
import Menu from "./pages/Menu.jsx";
import Fridge from "./pages/Fridge.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <CartProvider>
      {/* basename matches the Vite `base` so routes resolve under
          the /bento-tea/ GitHub Pages subpath. import.meta.env.BASE_URL
          is "/bento-tea/" in the build and "/" in dev, so this works
          in both without changes. */}
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/discover" element={<Menu />} />
          <Route path="/pantry" element={<Fridge />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  </StrictMode>
);