"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { authFetch } from "./api";

const AuthContext = createContext(null);

function getUserFromResponse(data) {
  return data?.user ?? data;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  async function refreshUser() {
    const data = await authFetch("/me", {
      method: "GET",
      headers: {},
    });
    const nextUser = getUserFromResponse(data);

    setUser(nextUser);
    return nextUser;
  }

  async function login({ email, password }) {
    await authFetch("/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });

    return refreshUser();
  }

  async function signup({ name, email, password }) {
    await authFetch("/signup", {
      method: "POST",
      body: JSON.stringify({ name, email, password }),
    });

    return refreshUser();
  }

  async function logout() {
    try {
      await authFetch("/logout", {
        method: "POST",
      });
    } finally {
      setUser(null);
    }
  }

  useEffect(() => {
    let ignore = false;

    async function loadCurrentUser() {
      try {
        const data = await authFetch("/me", {
          method: "GET",
          headers: {},
        });

        if (!ignore) {
          setUser(getUserFromResponse(data));
        }
      } catch {
        if (!ignore) {
          setUser(null);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadCurrentUser();

    return () => {
      ignore = true;
    };
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, loading, login, signup, logout, refreshUser }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
