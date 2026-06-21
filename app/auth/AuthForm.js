"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import Field from "./Field";
import Button from "../components/Button";
import { useAuth } from "../context/AuthContext";

export default function AuthForm() {
  const { setUser } = useAuth();
  const [mode, setMode] = useState("login");
  const [errors, setErrors] = useState({ confirm: "", form: "" });
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const confirmRef = useRef(null);

  const isLogin = mode === "login";

  async function performAuthAction(endpoint, formData) {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
      credentials: "include",
    });

    if (!response.ok) {
      const jsonResponse = await response.json();
      throw new Error(jsonResponse.message || "Authentication failed");
    }
    return await response.json();
  }

  async function handleLogin(e) {
    e.preventDefault();
    try {
      await performAuthAction("/auth/login", { email, password });
      
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/me`, {
        credentials: "include",
      });
      if (res.ok) {
        const userData = await res.json();
        setUser(userData);
      }
      setErrors((prev) => ({ ...prev, form: "" }));
    } catch (err) {
      setErrors((prev) => ({ ...prev, form: err.message }));
    }
  }

  async function handleSignup(e) {
    e.preventDefault();
    if (password !== confirm) {
      setErrors((prev) => ({ ...prev, confirm: "Passwords do not match" }));
      confirmRef.current?.focus();
      return;
    }
    
    try {
      await performAuthAction("/auth/signup", { name, email, password });

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/me`, {
        credentials: "include",
      });
      if (res.ok) {
        const userData = await res.json();
        setUser(userData);
      }
      setErrors((prev) => ({ ...prev, form: "", confirm: "" }));
      setMode("login");
    } catch (err) {
      setErrors((prev) => ({ ...prev, form: err.message }));
    }
  }

  return (
    <div className="w-full max-w-md neon-border bg-panel rounded-lg p-8">
      <Link href="/" className="block text-center text-primary neon-text font-bold tracking-[0.3em] mb-1">
        DEVFORGE
      </Link>
      <p className="text-center text-xs text-muted tracking-widest mb-8">{"// access_terminal"}</p>

      <form onSubmit={isLogin ? handleLogin : handleSignup} className="flex flex-col gap-4">
        {!isLogin && (
          <Field
            id="name"
            label="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="n3on_rider"
          />
        )}
        <Field
          label="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@grid.net"
        />
        <Field
          id="password"
          label="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
        />
        {!isLogin && (
          <Field
            id="confirm-password"
            label="confirm password"
            type="password"
            value={confirm}
            inputRef={confirmRef}
            onChange={(e) => setConfirm(e.target.value)}
            error={errors.confirm}
            placeholder="••••••••"
          />
        )}
        {errors.form && <p className="text-xs text-red-400 tracking-widest">{"// "} {errors.form}</p>}
        <Button type="submit" variant="primary" className="mt-2 w-full">
          {isLogin ? "Log in" : "Register"}
        </Button>
      </form>

      <p className="text-center text-xs text-muted mt-6">
        {isLogin ? "No account yet? " : "Already wired in? "}
        <button
          type="button"
          onClick={() => { setMode(isLogin ? "signup" : "login"); setErrors({ confirm: "", form: "" }); }}
          className="text-primary underline cursor-pointer"
        >
          {isLogin ? "Register" : "Log in"}
        </button>
      </p>
    </div>
  );
}