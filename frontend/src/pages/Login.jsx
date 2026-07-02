import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { ENV_LABEL } from "../theme";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(form.email, form.password);
      navigate(location.state?.from || "/products");
    } catch (err) {
      setError(err.response?.data?.detail || "Login failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.wrap}>
      <div className="card" style={styles.card}>
        <span className="badge" style={styles.envBadge}>{ENV_LABEL} Environment</span>
        <h1 style={styles.title}>Welcome back</h1>
        <p style={styles.subtitle}>Log in to continue to Urbanstore.</p>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              type="email" name="email" required className="form-input"
              value={form.email} onChange={handleChange} placeholder="you@example.com"
            />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password" name="password" required className="form-input"
              value={form.password} onChange={handleChange} placeholder="••••••••"
            />
          </div>
          <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
            {loading ? "Signing in..." : "Log in"}
          </button>
        </form>

        <p style={styles.footer}>
          Don't have an account? <Link to="/register" style={{ color: "var(--color-primary)", fontWeight: 600 }}>Create one</Link>
        </p>
      </div>
    </div>
  );
};

const styles = {
  wrap: { minHeight: "80vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 },
  card: { width: "100%", maxWidth: 420, padding: 36 },
  envBadge: { background: "var(--color-primary-light)", color: "var(--color-primary-dark)", marginBottom: 16 },
  title: { fontSize: "1.7rem", marginBottom: 6 },
  subtitle: { color: "var(--color-text-muted)", marginBottom: 24, fontSize: "0.92rem" },
  footer: { marginTop: 20, textAlign: "center", fontSize: "0.88rem" },
};

export default Login;
