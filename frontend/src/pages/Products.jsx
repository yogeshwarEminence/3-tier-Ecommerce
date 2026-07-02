import React, { useEffect, useState, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../api/axios";
import ProductCard from "../components/ProductCard";
import Pagination from "../components/Pagination";
import LoadingSpinner from "../components/LoadingSpinner";

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [data, setData] = useState({ items: [], total: 0, page: 1, total_pages: 1 });
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const search = searchParams.get("search") || "";
  const category = searchParams.get("category") || "";
  const sort = searchParams.get("sort") || "newest";
  const page = Number(searchParams.get("page")) || 1;

  useEffect(() => {
    api.get("/categories").then((res) => setCategories(res.data)).catch(() => {});
  }, []);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.get("/products", {
        params: { search: search || undefined, category: category || undefined, sort, page, page_size: 12 },
      });
      setData(res.data);
    } catch (err) {
      setError("Could not load products. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [search, category, sort, page]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value); else next.delete(key);
    if (key !== "page") next.delete("page");
    setSearchParams(next);
  };

  return (
    <div className="container" style={{ paddingTop: 32, paddingBottom: 60 }}>
      <div style={styles.header}>
        <div>
          <h1 style={{ fontSize: "1.8rem" }}>Shop</h1>
          <p style={{ color: "var(--color-text-muted)" }}>{data.total} product{data.total !== 1 ? "s" : ""} found{search ? ` for "${search}"` : ""}</p>
        </div>
        <select className="form-select" style={{ maxWidth: 220 }} value={sort} onChange={(e) => updateParam("sort", e.target.value)}>
          <option value="newest">Newest</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="name_asc">Name: A to Z</option>
        </select>
      </div>

      <div style={styles.chips}>
        <button className={`btn btn-sm ${!category ? "btn-primary" : "btn-outline"}`} onClick={() => updateParam("category", "")}>All</button>
        {categories.map((c) => (
          <button key={c.id} className={`btn btn-sm ${category === c.slug ? "btn-primary" : "btn-outline"}`} onClick={() => updateParam("category", c.slug)}>
            {c.name}
          </button>
        ))}
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {loading ? (
        <LoadingSpinner fullPage />
      ) : data.items.length === 0 ? (
        <div style={{ textAlign: "center", padding: "60px 0", color: "var(--color-text-muted)" }}>
          No products match your search. Try a different keyword or filter.
        </div>
      ) : (
        <>
          <div style={styles.grid}>
            {data.items.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
          <Pagination page={data.page} totalPages={data.total_pages} onPageChange={(p) => updateParam("page", p)} />
        </>
      )}
    </div>
  );
};

const styles = {
  header: { display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 16, marginBottom: 20 },
  chips: { display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 28 },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 20 },
};

export default Products;
