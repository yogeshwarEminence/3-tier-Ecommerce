import React from "react";
import { Link } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import LoadingSpinner from "../components/LoadingSpinner";

const Wishlist = () => {
  const { items, loading, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  if (loading) return <LoadingSpinner fullPage />;

  if (items.length === 0) {
    return (
      <div className="container" style={{ padding: "80px 0", textAlign: "center" }}>
        <h2>Your wishlist is empty</h2>
        <p style={{ color: "var(--color-text-muted)", margin: "12px 0 24px" }}>Save products you love to find them later.</p>
        <Link to="/products" className="btn btn-primary">Browse products</Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: 32, paddingBottom: 60 }}>
      <h1 style={{ marginBottom: 24 }}>Your wishlist</h1>
      <div style={styles.grid}>
        {items.map((item) => (
          <div key={item.id} className="card" style={styles.card}>
            <img src={item.product.image_url} alt={item.product.name} style={styles.image} />
            <div style={{ padding: 14 }}>
              <Link to={`/products/${item.product.slug}`} style={{ fontWeight: 600 }}>{item.product.name}</Link>
              <p style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--color-primary)", margin: "6px 0 12px" }}>
                ${Number(item.product.price).toFixed(2)}
              </p>
              <div style={{ display: "flex", gap: 8 }}>
                <button className="btn btn-primary btn-sm" style={{ flex: 1 }} disabled={item.product.stock === 0} onClick={() => addToCart(item.product.id, 1)}>
                  Add to cart
                </button>
                <button className="btn btn-danger btn-sm" onClick={() => removeFromWishlist(item.id)}>Remove</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 20 },
  card: { overflow: "hidden" },
  image: { width: "100%", aspectRatio: "1 / 1", objectFit: "cover" },
};

export default Wishlist;
