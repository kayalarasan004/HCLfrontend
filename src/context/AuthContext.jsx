import { createContext, useEffect, useState } from "react";

const AuthContext = createContext(null);

const AUTH_STORAGE_KEY = "food-order-auth";
const TOKEN_STORAGE_KEY = "food-order-token";

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState(null);

  useEffect(() => {
    const storedAuth = localStorage.getItem(AUTH_STORAGE_KEY);
    if (storedAuth) {
      setAuth(JSON.parse(storedAuth));
    }
  }, []);

  const login = (payload) => {
    const authPayload = {
      userId: payload.userId,
      name: payload.name,
      email: payload.email,
      role: payload.role
    };

    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(authPayload));
    localStorage.setItem(TOKEN_STORAGE_KEY, payload.token);
    setAuth(authPayload);
  };

  const logout = () => {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    localStorage.removeItem("food-order-cart");
    setAuth(null);
  };

  const value = {
    auth,
    isAuthenticated: Boolean(auth),
    login,
    logout
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthContext;
