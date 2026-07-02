import React, { createContext, useState, useCallback, useContext, useEffect } from "react";
import api from "../api/axios";
import { useAuth } from "./AuthContext";

const WishlistContext = createContext(null);

export const WishlistProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchWishlist = useCallback(async () => {
    if (!isAuthenticated) {
      setItems([]);
      return;
    }
    setLoading(true);
    try {
      const res = await api.get("/wishlist");
      setItems(res.data);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    fetchWishlist();
  }, [fetchWishlist]);

  const isWishlisted = (productId) => items.some((i) => i.product.id === productId);

  const addToWishlist = async (productId) => {
    const res = await api.post("/wishlist", { product_id: productId });
    setItems((prev) => (prev.some((i) => i.id === res.data.id) ? prev : [...prev, res.data]));
  };

  const removeFromWishlist = async (itemId) => {
    await api.delete(`/wishlist/${itemId}`);
    setItems((prev) => prev.filter((i) => i.id !== itemId));
  };

  const toggleWishlist = async (productId) => {
    const existing = items.find((i) => i.product.id === productId);
    if (existing) {
      await removeFromWishlist(existing.id);
    } else {
      await addToWishlist(productId);
    }
  };

  return (
    <WishlistContext.Provider
      value={{ items, loading, isWishlisted, addToWishlist, removeFromWishlist, toggleWishlist, fetchWishlist }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);
