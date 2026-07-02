import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { ENV_LABEL } from "../theme";

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ full_name: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (form.password !== form.confirm) {
      setError("Passwords do not match.");
      return;
    }
    if (form.password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    setLoading(true);
    try {
      await register({ full_name: form.full_name, email: form.email, password: form.password });
      navigate("/products");
    } catch (err) {
      setError(err.response?.data?.detail || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.wrap}>
      <div className="card" style={styles.card}>
        <span className="badge" style={styles.envBadge}>{ENV_LABEL} Environment</span>
        <h1 style={styles.title}>Create your account</h1>
        <p style={styles.subtitle}>Join Urbanstore and start shopping.</p>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Full name</label>
            <input type="text" name="full_name" required className="form-input" value={form.full_name} onChange={handleChange} placeholder="Jane Doe" />
          </div>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input type="email" name="email" required className="form-input" value={form.email} onChange={handleChange} placeholder="you@example.com" />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input type="password" name="password" required className="form-input" value={form.password} onChange={handleChange} placeholder="At least 8 characters" />
          </div>
          <div className="form-group">
            <label className="form-label">Confirm password</label>
            <input type="password" name="confirm" required className="form-input" value={form.confirm} onChange={handleChange} placeholder="Re-enter password" />
          </div>
          <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
            {loading ? "Creating account..." : "Create account"}
          </button>
        </form>

        <p style={styles.footer}>
          Already have an account? <Link to="/login" style={{ color: "var(--color-primary)", fontWeight: 600 }}>Log in</Link>
        </p>
      </div>
    </div>
  );
};

const styles = {
  wrap: { minHeight: "80vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 },
  card: { width: "100%", maxWidth: 440, padding: 36 },
  envBadge: { background: "var(--color-primary-light)", color: "var(--color-primary-dark)", marginBottom: 16 },
  title: { fontSize: "1.7rem", marginBottom: 6 },
  subtitle: { color: "var(--color-text-muted)", marginBottom: 24, fontSize: "0.92rem" },
  footer: { marginTop: 20, textAlign: "center", fontSize: "0.88rem" },
};

export default Register;
