"use client";

import { createContext, useContext, useState } from "react";
import { useRouter } from "next/navigation";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(false);
    const router = useRouter();
    const BASE = process.env.NEXT_PUBLIC_API_URL;

    async function fetchCurrentUser() {
        const res = await fetch(`${BASE}/me`, {
            credentials: "include",
        });
        if (res.ok) {
            const data = await res.json();
            setUser(data.user);
        }
    }

    async function login(email, password) {
        setLoading(true);
        const res = await fetch(`${BASE}/login`, {
            method: "POST",
            credentials: "include",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
        });
        if (!res.ok) {
            const data = await res.json();
            setLoading(false);
            throw new Error(data.message);
        }
        await fetchCurrentUser();
        setLoading(false);
        router.push("/");
    }

    async function signup(name, email, password) {
        setLoading(true);
        const res = await fetch(`${BASE}/signup`, {
            method: "POST",
            credentials: "include",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, password }),
        });
        if (!res.ok) {
            const data = await res.json();
            setLoading(false);
            throw new Error(data.message);
        }
        await fetchCurrentUser();
        setLoading(false);
        router.push("/");
    }

    async function logout() {
        await fetch(`${BASE}/logout`, {
            method: "POST",
            credentials: "include",
        });
        setUser(null);
        router.push("/auth");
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