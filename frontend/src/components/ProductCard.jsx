import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useWishlist } from "../context/WishlistContext";

const ProductCard = ({ product }) => {
  const { isAuthenticated } = useAuth();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const wishlisted = isAuthenticated && isWishlisted(product.id);

  const handleWishlist = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) return;
    await toggleWishlist(product.id);
  };

  return (
    <Link to={`/products/${product.slug}`} className="card" style={styles.card}>
      <div style={styles.imageWrap}>
        <img src={product.image_url} alt={product.name} style={styles.image} loading="lazy" />
        {isAuthenticated && (
          <button onClick={handleWishlist} style={styles.wishBtn} aria-label="Toggle wishlist">
            {wishlisted ? "♥" : "♡"}
          </button>
        )}
        {product.stock === 0 && <span style={styles.outOfStock}>Out of stock</span>}
      </div>
      <div style={styles.body}>
        <span style={styles.category}>{product.category.name}</span>
        <h3 style={styles.name}>{product.name}</h3>
        <span style={styles.price}>${Number(product.price).toFixed(2)}</span>
      </div>
    </Link>
  );
};

const styles = {
  card: { display: "flex", flexDirection: "column", overflow: "hidden", transition: "box-shadow 0.15s ease" },
  imageWrap: { position: "relative", aspectRatio: "1 / 1", overflow: "hidden", background: "#f0f0ee" },
  image: { width: "100%", height: "100%", objectFit: "cover" },
  wishBtn: {
    position: "absolute", top: 10, right: 10, background: "rgba(255,255,255,0.9)",
    border: "none", borderRadius: "50%", width: 34, height: 34, fontSize: "1.1rem",
  },
  outOfStock: {
    position: "absolute", bottom: 10, left: 10, background: "#1a1a1a", color: "#fff",
    fontSize: "0.7rem", fontWeight: 700, padding: "3px 8px", borderRadius: 4, textTransform: "uppercase",
  },
  body: { padding: 14, display: "flex", flexDirection: "column", gap: 4 },
  category: { fontSize: "0.72rem", color: "var(--color-text-muted)", textTransform: "uppercase", letterSpacing: "0.04em" },
  name: { fontSize: "0.95rem", fontWeight: 600, lineHeight: 1.3 },
  price: { fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--color-primary)", fontSize: "1.05rem" },
};

export default ProductCard;
