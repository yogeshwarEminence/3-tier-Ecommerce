import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import LoadingSpinner from "../components/LoadingSpinner";

const Cart = () => {
  const { items, loading, subtotal, updateQuantity, removeFromCart } = useCart();
  const navigate = useNavigate();

  if (loading) return <LoadingSpinner fullPage />;

  if (items.length === 0) {
    return (
      <div className="container" style={{ padding: "80px 0", textAlign: "center" }}>
        <h2>Your cart is empty</h2>
        <p style={{ color: "var(--color-text-muted)", margin: "12px 0 24px" }}>Browse our catalog and add something you like.</p>
        <Link to="/products" className="btn btn-primary">Start shopping</Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: 32, paddingBottom: 60 }}>
      <h1 style={{ marginBottom: 24 }}>Your cart</h1>
      <div style={styles.grid}>
        <div style={styles.list}>
          {items.map((item) => (
            <div key={item.id} className="card" style={styles.row}>
              <img src={item.product.image_url} alt={item.product.name} style={styles.thumb} />
              <div style={{ flex: 1 }}>
                <Link to={`/products/${item.product.slug}`} style={{ fontWeight: 600 }}>{item.product.name}</Link>
                <p style={{ color: "var(--color-text-muted)", fontSize: "0.85rem" }}>${Number(item.product.price).toFixed(2)} each</p>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 8 }}>
                  <select
                    className="form-select" style={{ maxWidth: 80 }}
                    value={item.quantity}
                    onChange={(e) => updateQuantity(item.id, Number(e.target.value))}
                  >
                    {Array.from({ length: Math.min(item.product.stock, 10) || 1 }, (_, i) => i + 1).map((n) => (
                      <option key={n} value={n}>{n}</option>
                    ))}
                  </select>
                  <button className="btn btn-danger btn-sm" onClick={() => removeFromCart(item.id)}>Remove</button>
                </div>
              </div>
              <span style={{ fontWeight: 700, fontFamily: "var(--font-display)" }}>
                ${(Number(item.product.price) * item.quantity).toFixed(2)}
              </span>
            </div>
          ))}
        </div>

        <div className="card" style={styles.summary}>
          <h3 style={{ marginBottom: 16 }}>Order summary</h3>
          <div style={styles.summaryRow}><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
          <div style={styles.summaryRow}><span>Shipping</span><span>Free</span></div>
          <div style={{ ...styles.summaryRow, fontWeight: 700, fontSize: "1.1rem", borderTop: "1px solid var(--color-border)", paddingTop: 12, marginTop: 8 }}>
            <span>Total</span><span>${subtotal.toFixed(2)}</span>
          </div>
          <button className="btn btn-primary btn-block" style={{ marginTop: 16 }} onClick={() => navigate("/checkout")}>
            Proceed to checkout
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  grid: { display: "grid", gridTemplateColumns: "2fr 1fr", gap: 28, alignItems: "start" },
  list: { display: "flex", flexDirection: "column", gap: 14 },
  row: { display: "flex", gap: 16, padding: 16, alignItems: "center" },
  thumb: { width: 84, height: 84, objectFit: "cover", borderRadius: "var(--radius-sm)" },
  summary: { padding: 24, position: "sticky", top: 90 },
  summaryRow: { display: "flex", justifyContent: "space-between", padding: "6px 0", fontSize: "0.92rem" },
};

export default Cart;
