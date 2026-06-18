"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const AuthContext = createContext(null);
const API_URL = process.env.NEXT_PUBLIC_API_URL;

class AuthError extends Error {
  constructor(message, status) {
    super(message);
    this.name = "AuthError";
    this.status = status;
  }
}

function getApiUrl(path) {
  if (!API_URL) {
    throw new Error("NEXT_PUBLIC_API_URL is not configured.");
  }

  return `${API_URL}${path}`;
}

async function readJson(response) {
  const text = await response.text();

  if (!text) {
    return null;
  }

  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

function pickUser(payload) {
  return payload?.user ?? payload?.currentUser ?? payload ?? null;
}

function isUnauthorized(error) {
  return error?.status === 401 || error?.status === 403;
}

async function authFetch(path, options = {}) {
  const response = await fetch(getApiUrl(path), {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const data = await readJson(response);

  if (!response.ok) {
    throw new AuthError(
      data?.message || data?.error || "Authentication failed.",
      response.status,
    );
  }

  return data;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const refreshUser = useCallback(async () => {
    let data;

    try {
      data = await authFetch("/api/me");
    } catch (err) {
      setUser(null);
      throw err;
    }

    const nextUser = pickUser(data);
    setUser(nextUser);
    return nextUser;
  }, []);

  useEffect(() => {
    let active = true;

    async function loadUser() {
      try {
        const data = await authFetch("/api/me");

        if (active) {
          setUser(pickUser(data));
        }
      } catch {
        if (active) {
          setUser(null);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadUser();

    return () => {
      active = false;
    };
  }, []);

  const login = useCallback(
    async ({ email, password }) => {
      await authFetch("/api/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });

      return refreshUser();
    },
    [refreshUser],
  );

  const signup = useCallback(
    async ({ name, email, password }) => {
      await authFetch("/api/signup", {
        method: "POST",
        body: JSON.stringify({ name, email, password }),
      });

      try {
        return await refreshUser();
      } catch (err) {
        if (!isUnauthorized(err)) {
          throw err;
        }
      }

      await authFetch("/api/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });

      return refreshUser();
    },
    [refreshUser],
  );

  const logout = useCallback(async () => {
    try {
      await authFetch("/api/logout", { method: "POST" });
    } finally {
      setUser(null);
    }
  }, []);

  const value = useMemo(
    () => ({ user, loading, login, signup, logout, refreshUser }),
    [user, loading, login, signup, logout, refreshUser],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider.");
  }

  return context;
}
