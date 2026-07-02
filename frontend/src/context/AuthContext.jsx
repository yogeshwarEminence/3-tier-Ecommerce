import React, { createContext, useState, useEffect, useCallback, useContext } from "react";
import api, {
  setAccessToken,
  getAccessToken,
  setRefreshToken,
  getRefreshToken,
  registerAuthExpiredHandler,
} from "../api/axios";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sessionExpired, setSessionExpired] = useState(false);

  const clearSession = useCallback(() => {
    setAccessToken(null);
    setRefreshToken(null);
    setUser(null);
  }, []);

  const fetchProfile = useCallback(async () => {
    try {
      const res = await api.get("/users/me");
      setUser(res.data);
    } catch (err) {
      clearSession();
    } finally {
      setLoading(false);
    }
  }, [clearSession]);

  useEffect(() => {
    registerAuthExpiredHandler(() => {
      clearSession();
      setSessionExpired(true);
    });

    if (getAccessToken() && getRefreshToken()) {
      fetchProfile();
    } else {
      setLoading(false);
    }
  }, [fetchProfile, clearSession]);

  const login = async (email, password) => {
    const res = await api.post("/auth/login", { email, password });
    setAccessToken(res.data.access_token);
    setRefreshToken(res.data.refresh_token);
    setUser(res.data.user);
    setSessionExpired(false);
    return res.data.user;
  };

  const register = async (payload) => {
    const res = await api.post("/auth/register", payload);
    setAccessToken(res.data.access_token);
    setRefreshToken(res.data.refresh_token);
    setUser(res.data.user);
    setSessionExpired(false);
    return res.data.user;
  };

  const logout = async () => {
    const refreshToken = getRefreshToken();
    try {
      if (refreshToken) {
        await api.post("/auth/logout", { refresh_token: refreshToken });
      }
    } catch (err) {
      // token already invalid server-side — ignore
    }
    clearSession();
  };

  const updateUser = (updated) => setUser(updated);

  const dismissSessionExpired = () => setSessionExpired(false);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        updateUser,
        sessionExpired,
        dismissSessionExpired,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
