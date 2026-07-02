import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import LoadingSpinner from "../components/LoadingSpinner";

const ProductDetails = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError("");
    api.get(`/products/${slug}`)
      .then((res) => setProduct(res.data))
      .catch(() => setError("This product could not be found."))
      .finally(() => setLoading(false));
  }, [slug]);

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      navigate("/login", { state: { from: `/products/${slug}` } });
      return;
    }
    setAdding(true);
    setMessage("");
    try {
      await addToCart(product.id, quantity);
      setMessage("Added to your cart.");
    } catch (err) {
      setMessage(err.response?.data?.detail || "Could not add to cart.");
    } finally {
      setAdding(false);
    }
  };

  if (loading) return <LoadingSpinner fullPage />;
  if (error) return <div className="container" style={{ padding: "60px 0", textAlign: "center" }}>{error}</div>;

  const wishlisted = isAuthenticated && isWishlisted(product.id);

  return (
    <div className="container" style={{ paddingTop: 32, paddingBottom: 60 }}>
      <Link to="/products" style={{ fontSize: "0.88rem", color: "var(--color-text-muted)" }}>← Back to shop</Link>
      <div style={styles.grid}>
        <div className="card" style={styles.imageWrap}>
          <img src={product.image_url} alt={product.name} style={styles.image} />
        </div>
        <div>
          <span style={{ fontSize: "0.8rem", color: "var(--color-text-muted)", textTransform: "uppercase" }}>{product.category.name}</span>
          <h1 style={{ fontSize: "1.9rem", margin: "6px 0" }}>{product.name}</h1>
          <p style={{ fontFamily: "var(--font-display)", fontSize: "1.6rem", fontWeight: 700, color: "var(--color-primary)" }}>
            ${Number(product.price).toFixed(2)}
          </p>
          <p style={{ color: "var(--color-text-muted)", lineHeight: 1.6, margin: "16px 0" }}>{product.description}</p>
          <p style={{ fontSize: "0.88rem", marginBottom: 20 }}>
            {product.stock > 0 ? (
              <span style={{ color: "var(--color-success)" }}>In stock ({product.stock} available)</span>
            ) : (
              <span style={{ color: "var(--color-danger)" }}>Out of stock</span>
            )}
          </p>

          {message && <div className="alert alert-info">{message}</div>}

          <div style={styles.actions}>
            <select className="form-select" style={{ maxWidth: 90 }} value={quantity} onChange={(e) => setQuantity(Number(e.target.value))} disabled={product.stock === 0}>
              {Array.from({ length: Math.min(product.stock, 10) || 1 }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
            <button className="btn btn-primary" onClick={handleAddToCart} disabled={product.stock === 0 || adding}>
              {adding ? "Adding..." : "Add to cart"}
            </button>
            {isAuthenticated && (
              <button className="btn btn-outline" onClick={() => toggleWishlist(product.id)}>
                {wishlisted ? "♥ Wishlisted" : "♡ Add to wishlist"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  grid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, marginTop: 20 },
  imageWrap: { aspectRatio: "1 / 1", overflow: "hidden" },
  image: { width: "100%", height: "100%", objectFit: "cover" },
  actions: { display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" },
};

export default ProductDetails;
