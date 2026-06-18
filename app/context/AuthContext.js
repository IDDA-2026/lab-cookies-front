"use client";

import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

const API = process.env.NEXT_PUBLIC_API_URL;

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // On mount, check if there's already a valid session cookie
  useEffect(() => {
    async function checkSession() {
      try {
        const res = await fetch(`${API}/auth/me`, {
          credentials: "include",
        });
        if (res.ok) {
          const data = await res.json();
          setUser(data.user ?? data);
        }
      } catch {
        // no session — that's fine
      } finally {
        setLoading(false);
      }
    }
    checkSession();
  }, []);

  async function fetchCurrentUser() {
    const res = await fetch(`${API}/auth/me`, {
      credentials: "include",
    });
    if (!res.ok) throw new Error("Could not fetch current user");
    const data = await res.json();
    const currentUser = data.user ?? data;
    setUser(currentUser);
    return currentUser;
  }

  async function login(email, password) {
    const res = await fetch(`${API}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) {
      const json = await res.json();
      throw new Error(json.message || "Login failed");
    }
    return fetchCurrentUser();
  }

  async function signup(name, email, password) {
    const res = await fetch(`${API}/auth/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ name, email, password }),
    });
    if (!res.ok) {
      const json = await res.json();
      throw new Error(json.message || "Signup failed");
    }
    return fetchCurrentUser();
  }

  async function logout() {
    try {
      await fetch(`${API}/auth/logout`, {
        method: "POST",
        credentials: "include",
      });
    } catch {
      // best-effort
    }
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}