import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { ENV_LABEL } from "../theme";

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const { itemCount } = useCart();
  const { items: wishlistItems } = useWishlist();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(query.trim() ? `/products?search=${encodeURIComponent(query.trim())}` : "/products");
    setMenuOpen(false);
  };

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <header style={styles.header}>
      <div className="container" style={styles.inner}>
        <div style={styles.left}>
          <Link to="/" style={styles.logo}>
            Urban<span style={{ color: "var(--color-accent)" }}>store</span>
          </Link>
          <span className="badge" style={styles.envBadge}>{ENV_LABEL}</span>
        </div>

        <form onSubmit={handleSearch} style={styles.searchForm}>
          <input
            type="text"
            placeholder="Search products..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={styles.searchInput}
            aria-label="Search products"
          />
          <button type="submit" className="btn btn-primary btn-sm">Search</button>
        </form>

        <nav style={styles.navLinks}>
          <Link to="/products" style={styles.navLink}>Shop</Link>
          <Link to="/wishlist" style={styles.navLink}>
            Wishlist{wishlistItems.length > 0 && <span style={styles.countPill}>{wishlistItems.length}</span>}
          </Link>
          <Link to="/cart" style={styles.navLink}>
            Cart{itemCount > 0 && <span style={styles.countPill}>{itemCount}</span>}
          </Link>

          {isAuthenticated ? (
            <div style={styles.userMenu}>
              <button onClick={() => setMenuOpen((o) => !o)} style={styles.userButton}>
                {user?.full_name?.split(" ")[0] || "Account"} ▾
              </button>
              {menuOpen && (
                <div style={styles.dropdown} onMouseLeave={() => setMenuOpen(false)}>
                  <Link to="/profile" style={styles.dropdownItem} onClick={() => setMenuOpen(false)}>Profile</Link>
                  <Link to="/orders" style={styles.dropdownItem} onClick={() => setMenuOpen(false)}>Order History</Link>
                  <button onClick={handleLogout} style={{ ...styles.dropdownItem, ...styles.logoutBtn }}>Logout</button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login" className="btn btn-primary btn-sm">Login</Link>
          )}
        </nav>
      </div>
    </header>
  );
};

const styles = {
  header: {
    position: "sticky",
    top: 0,
    zIndex: 50,
    background: "var(--color-surface)",
    borderBottom: "1px solid var(--color-border)",
  },
  inner: {
    display: "flex",
    alignItems: "center",
    gap: 24,
    height: 68,
    flexWrap: "wrap",
  },
  left: { display: "flex", alignItems: "center", gap: 10 },
  logo: {
    fontFamily: "var(--font-display)",
    fontSize: "1.35rem",
    fontWeight: 700,
    color: "var(--color-primary)",
  },
  envBadge: {
    background: "var(--color-primary)",
    color: "#fff",
  },
  searchForm: { display: "flex", gap: 8, flex: 1, maxWidth: 420 },
  searchInput: {
    flex: 1,
    padding: "9px 14px",
    borderRadius: "var(--radius-sm)",
    border: "1.5px solid var(--color-border)",
    fontSize: "0.9rem",
  },
  navLinks: { display: "flex", alignItems: "center", gap: 22, marginLeft: "auto" },
  navLink: { fontWeight: 600, fontSize: "0.92rem", position: "relative" },
  countPill: {
    marginLeft: 6,
    background: "var(--color-accent)",
    color: "#1a1a1a",
    fontSize: "0.7rem",
    fontWeight: 700,
    borderRadius: 999,
    padding: "1px 7px",
  },
  userMenu: { position: "relative" },
  userButton: {
    background: "none",
    border: "none",
    fontWeight: 600,
    fontSize: "0.92rem",
  },
  dropdown: {
    position: "absolute",
    right: 0,
    top: "calc(100% + 8px)",
    background: "#fff",
    border: "1px solid var(--color-border)",
    borderRadius: "var(--radius-sm)",
    boxShadow: "var(--shadow-md)",
    minWidth: 170,
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
  },
  dropdownItem: {
    padding: "10px 16px",
    fontSize: "0.88rem",
    textAlign: "left",
    background: "none",
    border: "none",
    borderBottom: "1px solid var(--color-border)",
  },
  logoutBtn: { color: "var(--color-danger)", fontWeight: 600 },
};

export default Navbar;
