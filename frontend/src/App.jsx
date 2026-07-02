import React from "react";
import { Routes, Route } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Checkout from "./pages/Checkout";
import Profile from "./pages/Profile";
import Orders from "./pages/Orders";
import NotFound from "./pages/NotFound";

const SessionExpiredBanner = () => {
  const { sessionExpired, dismissSessionExpired } = useAuth();
  if (!sessionExpired) return null;
  return (
    <div style={{ background: "#fef2f2", borderBottom: "1px solid #fecaca", color: "#991b1b", padding: "10px 0", textAlign: "center", fontSize: "0.88rem" }}>
      Your session has expired. Please log in again.{" "}
      <button onClick={dismissSessionExpired} style={{ background: "none", border: "none", textDecoration: "underline", color: "#991b1b", fontWeight: 600 }}>
        Dismiss
      </button>
    </div>
  );
};

const AppShell = () => (
  <>
    <SessionExpiredBanner />
    <Navbar />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/products" element={<Products />} />
      <Route path="/products/:slug" element={<ProductDetails />} />
      <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
      <Route path="/wishlist" element={<ProtectedRoute><Wishlist /></ProtectedRoute>} />
      <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
      <Route path="/orders" element={<ProtectedRoute><Orders /></ProtectedRoute>} />
      <Route path="*" element={<NotFound />} />
    </Routes>
    <Footer />
  </>
);

const App = () => (
  <AuthProvider>
    <CartProvider>
      <WishlistProvider>
        <AppShell />
      </WishlistProvider>
    </CartProvider>
  </AuthProvider>
);

export default App;
