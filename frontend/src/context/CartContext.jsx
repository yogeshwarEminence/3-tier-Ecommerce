import React, { createContext, useState, useCallback, useContext, useEffect } from "react";
import api from "../api/axios";
import { useAuth } from "./AuthContext";

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchCart = useCallback(async () => {
    if (!isAuthenticated) {
      setItems([]);
      return;
    }
    setLoading(true);
    try {
      const res = await api.get("/cart");
      setItems(res.data);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const addToCart = async (productId, quantity = 1) => {
    const res = await api.post("/cart", { product_id: productId, quantity });
    setItems((prev) => {
      const existing = prev.find((i) => i.id === res.data.id);
      if (existing) return prev.map((i) => (i.id === res.data.id ? res.data : i));
      return [...prev, res.data];
    });
    return res.data;
  };

  const updateQuantity = async (itemId, quantity) => {
    const res = await api.put(`/cart/${itemId}`, { quantity });
    setItems((prev) => prev.map((i) => (i.id === itemId ? res.data : i)));
  };

  const removeFromCart = async (itemId) => {
    await api.delete(`/cart/${itemId}`);
    setItems((prev) => prev.filter((i) => i.id !== itemId));
  };

  const clearCart = async () => {
    await api.delete("/cart");
    setItems([]);
  };

  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = items.reduce((sum, i) => sum + Number(i.product.price) * i.quantity, 0);

  return (
    <CartContext.Provider
      value={{ items, loading, itemCount, subtotal, fetchCart, addToCart, updateQuantity, removeFromCart, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
