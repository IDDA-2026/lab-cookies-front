"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Field from "./Field"; 
import Button from "../components/Button"; // Projenizdəki yola uyğun tənzimləyin
import { useAuth } from "../context/AuthContext";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api";

export default function AuthForm() {
  const router = useRouter();
  const { setUser } = useAuth();
  const [mode, setMode] = useState("login");
  const [errors, setErrors] = useState({ confirm: "", form: "" });
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const confirmRef = useRef(null);

  const isLogin = mode === "login";

  async function handleLogin(e) {
    e.preventDefault();
    try {
      const response = await fetch(`${API_BASE_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        const jsonResponse = await response.json();
        throw new Error(jsonResponse.message || "Giriş məlumatları yanlışdır");
      }

      const meResponse = await fetch(`${API_BASE_URL}/me`, { credentials: "include" });
      if (meResponse.ok) {
        const userData = await meResponse.json();
        setUser(userData); 
      }

      setErrors((prev) => ({ ...prev, form: "" }));
      router.push("/posts");
      router.refresh();
    } catch (err) {
      setErrors((prev) => ({ ...prev, form: err.message }));
    }
  }

  async function handleSignup(e) {
    e.preventDefault();
    if (password !== confirm) {
      setErrors((prev) => ({ ...prev, confirm: "Şifrələr eyni deyil!" }));
      confirmRef.current?.focus();
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      if (!response.ok) {
        const jsonResponse = await response.json();
        throw new Error(jsonResponse.message || "Qeydiyyat zamanı xəta oldu");
      }

      setErrors({ confirm: "", form: "" });
      setMode("login");
    } catch (err) {
      setErrors((prev) => ({ ...prev, form: err.message }));
    }
  }

  return (
    <div className="w-full max-w-md neon-border bg-panel rounded-lg p-8">
      <Link href="/" className="block text-center text-primary neon-text font-bold tracking-[0.3em] mb-1 cursor-pointer">
        DEVFORGE
      </Link>
      <p className="text-center text-xs text-muted tracking-widest mb-8">{"// access_terminal"}</p>

      <form onSubmit={isLogin ? handleLogin : handleSignup} className="flex flex-col gap-4">
        {!isLogin && (
          <Field
            id="name" label="name" type="text" value={name}
            onChange={(e) => { setName(e.target.value); setErrors((prev) => ({ ...prev, confirm: "" })); }}
            placeholder="n3on_rider"
          />
        )}

        <Field label="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@grid.net" />
        
        <Field
          id="password" label="password" type="password" value={password}
          onChange={(e) => { setPassword(e.target.value); setErrors((prev) => ({ ...prev, confirm: "" })); }}
          placeholder="••••••••"
        />

        {!isLogin && (
          <Field
            id="confirm-password" label="confirm password" type="password" value={confirm} inputRef={confirmRef}
            onChange={(e) => { setConfirm(e.target.value); setErrors((prev) => ({ ...prev, confirm: "" })); }}
            error={errors.confirm} placeholder="••••••••"
          />
        )}

        {errors.form && <p role="alert" className="text-xs text-red-400 tracking-widest">{"// "}{errors.form}</p>}

        <Button type="submit" variant="primary" className="mt-2 w-full">{isLogin ? "Log in" : "Register"}</Button>
      </form>

      <p className="text-center text-xs text-muted mt-6">
        {isLogin ? "No account yet? " : "Already wired in? "}
        <button type="button" onClick={() => { setMode(isLogin ? "signup" : "login"); setErrors({ confirm: "" }); }} className="text-primary hover:text-primary-strong underline underline-offset-4 cursor-pointer">
          {isLogin ? "Register" : "Log in"}
        </button>
      </p>
    </div>
  );
}