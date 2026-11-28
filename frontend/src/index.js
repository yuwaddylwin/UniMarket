import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";

// Render's static redirect rules don't apply to the existing root index.html.
// Move legacy production visits to the same-origin proxy before mounting the app.
const legacyProductionHost = "unimarket-web.onrender.com";
const canonicalAppOrigin = (
  process.env.REACT_APP_CANONICAL_APP_URL?.trim() ||
  "https://unimarket-auth-proxy.onrender.com"
).replace(/\/+$/, "");

if (
  window.location.hostname === legacyProductionHost &&
  window.location.origin !== canonicalAppOrigin
) {
  window.location.replace(
    `${canonicalAppOrigin}${window.location.pathname}${window.location.search}${window.location.hash}`,
  );
} else {
  const root = ReactDOM.createRoot(document.getElementById("root"));
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  );
}
