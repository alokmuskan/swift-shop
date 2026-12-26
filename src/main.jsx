
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { CartProvider } from "./hooks/useCart";
import { CompareProvider } from "./hooks/useCompare";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <CartProvider>
      <CompareProvider>
        <App />
      </CompareProvider>
    </CartProvider>
  </React.StrictMode>
);
