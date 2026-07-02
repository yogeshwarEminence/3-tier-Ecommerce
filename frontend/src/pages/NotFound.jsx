import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="container" style={{ padding: "100px 24px", textAlign: "center" }}>
    <h1 style={{ fontSize: "3rem", marginBottom: 8 }}>404</h1>
    <p style={{ color: "var(--color-text-muted)", marginBottom: 24 }}>We couldn't find the page you were looking for.</p>
    <Link to="/" className="btn btn-primary">Back to home</Link>
  </div>
);

export default NotFound;
