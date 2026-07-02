import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import ProductCard from "../components/ProductCard";
import { ENV_LABEL } from "../theme";

const Home = () => {
  const [featured, setFeatured] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    api.get("/products", { params: { page_size: 8, sort: "newest" } }).then((res) => setFeatured(res.data.items));
    api.get("/categories").then((res) => setCategories(res.data));
  }, []);

  return (
    <div>
      <section style={styles.hero}>
        <div className="container" style={styles.heroInner}>
          <span className="badge" style={styles.envBadge}>{ENV_LABEL}</span>
          <h1 style={styles.heroTitle}>Everyday goods,<br />thoughtfully curated.</h1>
          <p style={styles.heroSubtitle}>Electronics, fashion, home essentials and more — all in one place.</p>
          <Link to="/products" className="btn btn-accent" style={{ padding: "14px 28px", fontSize: "1rem" }}>
            Shop the collection
          </Link>
        </div>
      </section>

      <section className="container" style={{ padding: "48px 24px" }}>
        <h2 style={{ marginBottom: 20 }}>Shop by category</h2>
        <div style={styles.catGrid}>
          {categories.map((c) => (
            <Link key={c.id} to={`/products?category=${c.slug}`} className="card" style={styles.catCard}>
              <span style={{ fontWeight: 700, fontFamily: "var(--font-display)" }}>{c.name}</span>
              <p style={{ fontSize: "0.82rem", color: "var(--color-text-muted)", marginTop: 4 }}>{c.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="container" style={{ padding: "24px 24px 60px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <h2>New arrivals</h2>
          <Link to="/products" style={{ color: "var(--color-primary)", fontWeight: 600, fontSize: "0.9rem" }}>View all →</Link>
        </div>
        <div style={styles.grid}>
          {featured.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </div>
  );
};

const styles = {
  hero: { background: "linear-gradient(135deg, var(--color-primary), var(--color-primary-dark))", color: "#fff" },
  heroInner: { padding: "90px 24px", maxWidth: 640 },
  envBadge: { background: "rgba(255,255,255,0.2)", color: "#fff", marginBottom: 16 },
  heroTitle: { fontSize: "2.6rem", lineHeight: 1.15, color: "#fff", marginBottom: 16 },
  heroSubtitle: { fontSize: "1.05rem", opacity: 0.9, marginBottom: 28 },
  catGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 },
  catCard: { padding: 20 },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 20 },
};

export default Home;
