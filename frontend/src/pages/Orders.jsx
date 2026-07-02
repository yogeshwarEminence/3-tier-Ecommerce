import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import api from "../api/axios";
import LoadingSpinner from "../components/LoadingSpinner";

const statusColors = {
  pending: "#b45309", processing: "#1d4ed8", shipped: "#7c3aed", delivered: "#16a34a", cancelled: "#dc2626",
};

const Orders = () => {
  const location = useLocation();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/orders")
      .then((res) => setOrders(res.data))
      .catch(() => setError("Could not load your orders."))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner fullPage />;

  return (
    <div className="container" style={{ paddingTop: 32, paddingBottom: 60, maxWidth: 900 }}>
      <h1 style={{ marginBottom: 8 }}>Order history</h1>
      {location.state?.justPlaced && (
        <div className="alert alert-success">Order {location.state.justPlaced} placed successfully!</div>
      )}
      {error && <div className="alert alert-error">{error}</div>}

      {orders.length === 0 ? (
        <div style={{ textAlign: "center", padding: "60px 0" }}>
          <p style={{ color: "var(--color-text-muted)", marginBottom: 16 }}>You haven't placed any orders yet.</p>
          <Link to="/products" className="btn btn-primary">Start shopping</Link>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 20 }}>
          {orders.map((order) => (
            <div key={order.id} className="card" style={{ padding: 20 }}>
              <div style={styles.header}>
                <div>
                  <strong>{order.order_number}</strong>
                  <p style={{ fontSize: "0.82rem", color: "var(--color-text-muted)" }}>
                    {new Date(order.created_at).toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" })}
                  </p>
                </div>
                <span className="badge" style={{ background: statusColors[order.status] || "#666", color: "#fff" }}>
                  {order.status}
                </span>
              </div>
              <div style={{ borderTop: "1px solid var(--color-border)", margin: "12px 0" }} />
              {order.items.map((item) => (
                <div key={item.id} style={{ display: "flex", gap: 12, alignItems: "center", padding: "6px 0" }}>
                  <img src={item.product_image} alt={item.product_name} style={styles.thumb} />
                  <span style={{ flex: 1, fontSize: "0.9rem" }}>{item.product_name} × {item.quantity}</span>
                  <span style={{ fontSize: "0.9rem", fontWeight: 600 }}>${(Number(item.unit_price) * item.quantity).toFixed(2)}</span>
                </div>
              ))}
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12, fontWeight: 700 }}>
                <span>Total</span><span>${Number(order.total_amount).toFixed(2)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  header: { display: "flex", justifyContent: "space-between", alignItems: "flex-start" },
  thumb: { width: 44, height: 44, objectFit: "cover", borderRadius: 6 },
};

export default Orders;
