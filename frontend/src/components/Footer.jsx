import React from "react";
import { ENV_LABEL } from "../theme";

const Footer = () => (
  <footer style={{ borderTop: "1px solid var(--color-border)", marginTop: 60, padding: "32px 0", background: "var(--color-surface)" }}>
    <div className="container" style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
      <span style={{ fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
        © {new Date().getFullYear()} Urbanstore. All rights reserved.
      </span>
      <span style={{ fontSize: "0.85rem", color: "var(--color-text-muted)" }}>{ENV_LABEL} Build</span>
    </div>
  </footer>
);

export default Footer;
