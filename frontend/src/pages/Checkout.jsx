import React, { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

const Checkout = () => {
  const { user } = useAuth();
  const { items, subtotal, clearCart, fetchCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    shipping_full_name: user?.full_name || "",
    shipping_address: user?.address || "",
    shipping_phone: user?.phone || "",
    payment_method: "card",
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (items.length === 0) return <Navigate to="/cart" replace />;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await api.post("/orders/checkout", form);
      await fetchCart();
      navigate("/orders", { state: { justPlaced: res.data.order_number } });
    } catch (err) {
      setError(err.response?.data?.detail || "Checkout failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container" style={{ paddingTop: 32, paddingBottom: 60, maxWidth: 900 }}>
      <h1 style={{ marginBottom: 24 }}>Checkout</h1>
      <div style={styles.grid}>
        <form onSubmit={handleSubmit} className="card" style={{ padding: 24 }}>
          <h3 style={{ marginBottom: 16 }}>Shipping details</h3>
          {error && <div className="alert alert-error">{error}</div>}
          <div className="form-group">
            <label className="form-label">Full name</label>
            <input className="form-input" name="shipping_full_name" required value={form.shipping_full_name} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label">Shipping address</label>
            <textarea className="form-textarea" name="shipping_address" rows={3} required value={form.shipping_address} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label">Phone number</label>
            <input className="form-input" name="shipping_phone" required value={form.shipping_phone} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label">Payment method</label>
            <select className="form-select" name="payment_method" value={form.payment_method} onChange={handleChange}>
              <option value="card">Credit / Debit Card</option>
              <option value="paypal">PayPal</option>
              <option value="cod">Cash on Delivery</option>
            </select>
          </div>
          <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
            {submitting ? "Placing order..." : `Place order — $${subtotal.toFixed(2)}`}
          </button>
        </form>

        <div className="card" style={{ padding: 24, alignSelf: "start" }}>
          <h3 style={{ marginBottom: 16 }}>Items ({items.length})</h3>
          {items.map((item) => (
            <div key={item.id} style={{ display: "flex", justifyContent: "space-between", fontSize: "0.88rem", padding: "6px 0" }}>
              <span>{item.product.name} × {item.quantity}</span>
              <span>${(Number(item.product.price) * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          <div style={{ borderTop: "1px solid var(--color-border)", marginTop: 10, paddingTop: 10, display: "flex", justifyContent: "space-between", fontWeight: 700 }}>
            <span>Total</span><span>${subtotal.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  grid: { display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: 24, alignItems: "start" },
};

export default Checkout;
