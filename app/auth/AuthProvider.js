"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const apiBase = process.env.NEXT_PUBLIC_API_URL || "";

  useEffect(() => {
    let mounted = true;

    async function whoAmI() {
      try {
        const res = await fetch(`${apiBase}/auth/whoami`, {
          credentials: "include",
        });

        if (!mounted) return;

        if (res.ok) {
          const json = await res.json();
          setUser(json.user || json);
        } else {
          setUser(null);
        }
      } catch (err) {
        setUser(null);
      } finally {
        if (mounted) setLoading(false);
      }
    }

    whoAmI();

    return () => {
      mounted = false;
    };
  }, [apiBase]);

  async function login({ email, password }) {
    const res = await fetch(`${apiBase}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
      credentials: "include",
    });

    if (!res.ok) {
      const json = await res.json();
      throw new Error(json.message || "Login failed");
    }

    // fetch whoami to populate user
    const who = await fetch(`${apiBase}/auth/whoami`, { credentials: "include" });
    if (!who.ok) throw new Error("Failed to fetch user after login");
    const json = await who.json();
    setUser(json.user || json);
    return json;
  }

  async function signup({ name, email, password }) {
    const res = await fetch(`${apiBase}/auth/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
      credentials: "include",
    });

    if (!res.ok) {
      const json = await res.json();
      throw new Error(json.message || "Signup failed");
    }

    const who = await fetch(`${apiBase}/auth/whoami`, { credentials: "include" });
    if (!who.ok) throw new Error("Failed to fetch user after signup");
    const json = await who.json();
    setUser(json.user || json);
    return json;
  }

  async function logout() {
    try {
      await fetch(`${apiBase}/auth/logout`, {
        method: "POST",
        credentials: "include",
      });
    } catch (err) {
      // ignore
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
  return useContext(AuthContext);
}

export default AuthProvider;
