import React, { createContext, useContext, useState, useEffect } from "react";
import { USERS } from "../mock/data";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // Default to first user (Admin) safely or null
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("smartclinic_user");
    if (savedUser) {
      try {
        return JSON.parse(savedUser);
      } catch (e) {
        console.error("Failed to parse saved user", e);
      }
    }
    return USERS?.[0] || { id: "usr-1", name: "System Admin", email: "admin@smartclinic.com", role: "admin" };
  });

  const login = (email, password) => {
    const foundUser = USERS?.find((u) => u.email === email) || {
      id: "usr-1",
      name: email.split("@")[0],
      email: email,
      role: "admin",
    };
    setUser(foundUser);
    localStorage.setItem("smartclinic_user", JSON.stringify(foundUser));
    return foundUser;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("smartclinic_user");
  };

  return (
    <AuthContext.Provider value={{ user, setUser, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}