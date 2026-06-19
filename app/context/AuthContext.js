"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";

const AuthContext = createContext(null);

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // true on mount while we check session
  const [error, setError] = useState(null);
  const router = useRouter();

  // On mount: ask the backend "who am I?" to restore session from httpOnly cookie
  useEffect(() => {
    async function restoreSession() {
      try {
        const res = await fetch(`${API_URL}/me`, {
          credentials: "include",
        });
        if (res.ok) {
          const data = await res.json();
          setUser(data);
        }
      } catch {
        // No active session — that's fine
      } finally {
        setLoading(false);
      }
    }
    restoreSession();
  }, []);

  async function fetchCurrentUser() {
    const res = await fetch(`${API_URL}/me`, {
      credentials: "include",
    });
    if (!res.ok) throw new Error("Could not verify identity.");
    return res.json();
  }

  async function login(email, password) {
    setError(null);
    const res = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ email, password }),
    });

    if (!res.ok) {
      const json = await res.json().catch(() => ({}));
      throw new Error(json.message || "Login failed.");
    }

    // Cookie is now set — ask backend who we are
    const me = await fetchCurrentUser();
    setUser(me);
    router.push("/");
  }

  async function signup(name, email, password) {
    setError(null);
    const res = await fetch(`${API_URL}/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ name, email, password }),
    });

    if (!res.ok) {
      const json = await res.json().catch(() => ({}));
      throw new Error(json.message || "Signup failed.");
    }

    // Cookie is set — fetch real user
    const me = await fetchCurrentUser();
    setUser(me);
    router.push("/");
  }

  // Bonus: logout clears the server-side cookie then resets context
  async function logout() {
    try {
      await fetch(`${API_URL}/logout`, {
        method: "POST",
        credentials: "include",
      });
    } catch {
      // If backend is down, still clear local state
    }
    setUser(null);
    router.push("/auth");
  }

  return (
    <AuthContext.Provider value={{ user, loading, error, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
