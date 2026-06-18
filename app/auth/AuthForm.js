"use client";

import { useState, useRef } from "react";
import { useAuth } from "../context/AuthContext";
import { useRouter } from "next/navigation";

import Link from "next/link";
import Field from "./Field";
import Button from "../components/Button";

export default function AuthForm() {
  const router = useRouter();
  const { login, getMe } = useAuth();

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
      await login(email, password);
      setErrors((prev) => ({ ...prev, form: "" }));
      router.push("/");
    } catch (err) {
      setErrors((prev) => ({ ...prev, form: err.message }));
    }
    console.log("login submit", { email, password });
  }

  // signup will call backend directly then call getMe() to populate context

  async function readApiError(response) {
    const payload = await response.json().catch(() => null);
    return payload?.message || payload?.error || payload?.detail || null;
  }

  async function handleSignup(e) {
    e.preventDefault();
    // TODO: validate the fields (e.g. password === confirm),
    // call your signup API, then log the user in / redirect to "/".

    if (password !== confirm) {
      setErrors((prev) => ({ ...prev, confirm: "Passwords do not match" }));
      confirmRef.current?.focus();
      return;
    }

    setErrors((prev) => ({ ...prev, confirm: "" }));


    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/signup`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            password,
          }),
        }
      );

      if (!response.ok) {
        const errorMessage = (await readApiError(response)) || "Signup failed";
        throw new Error(errorMessage);
      }

      // Sign in after signup to populate user context immediately
      await login(email, password);

      setErrors((prev) => ({ ...prev, form: "" }));
      router.push("/");
    } catch (err) {
      setErrors((prev) => ({ ...prev, form: err.message || "Signup failed" }));
    }

    // The values you need are already in state:
    console.log("signup submit", { name, email, password, confirm });
  }

  return (
    <div className="w-full max-w-xl overflow-hidden rounded-[2rem] border border-panel-border bg-panel/95 shadow-[0_30px_120px_rgba(0,240,255,0.12)] ring-1 ring-white/5 backdrop-blur-xl">
      <div className="border-b border-panel-border px-8 py-8 sm:px-10 sm:py-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.42em] text-secondary/70 mb-2">
              access terminal
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold text-primary leading-tight">
              {isLogin ? "Welcome back" : "Create your handle"}
            </h1>
            <p className="mt-3 text-sm text-muted max-w-2xl">
              {isLogin
                ? "Sign in to continue to DevForge and access your projects."
                : "Register a new account and join the underground network."
              }
            </p>
          </div>
          <Link
            href="/"
            className="self-start rounded-full border border-primary/30 bg-primary/5 px-4 py-2 text-xs uppercase tracking-[0.35em] text-primary transition hover:border-primary hover:bg-primary/10"
          >
            Back home
          </Link>
        </div>
      </div>

      <div className="px-8 py-8 sm:px-10 sm:py-10">
        <div className="mb-8 flex items-center justify-center gap-3 rounded-full border border-panel-border bg-white/5 p-1">
          <button
            type="button"
            onClick={() => setMode("login")}
            className={
              `rounded-full px-5 py-2 text-sm font-semibold transition ${
                isLogin ? "bg-primary text-background shadow-[0_0_20px_rgba(0,240,255,0.18)]" : "text-muted hover:text-primary"
              }`
            }
          >
            Log in
          </button>
          <button
            type="button"
            onClick={() => setMode("signup")}
            className={
              `rounded-full px-5 py-2 text-sm font-semibold transition ${
                !isLogin ? "bg-secondary text-background shadow-[0_0_20px_rgba(255,43,214,0.18)]" : "text-muted hover:text-secondary"
              }`
            }
          >
            Sign up
          </button>
        </div>

        <form
          onSubmit={isLogin ? handleLogin : handleSignup}
          className="grid gap-5"
        >
        {!isLogin && (
          <Field
            id="name"
            label="name"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setErrors((prev) => ({ ...prev, confirm: "" }));
            }}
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
          onChange={(e) => {
            setPassword(e.target.value);
            setErrors((prev) => ({ ...prev, confirm: "" }));
          }}
          placeholder="••••••••"
        />

        {!isLogin && (
          <Field
            id="confirm-password"
            label="confirm password"
            type="password"
            value={confirm}
            inputRef={confirmRef}
            onChange={(e) => {
              setConfirm(e.target.value);
              setErrors((prev) => ({ ...prev, confirm: "" }));
            }}
            error={errors.confirm}
            placeholder="••••••••"
          />
        )}

        {errors.form && (
          <p
            role="alert"
            aria-live="polite"
            className="rounded-md border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-200 tracking-widest"
          >
            {errors.form}
          </p>
        )}

        <Button type="submit" variant="primary" className="w-full py-3 text-base">
          {isLogin ? "Log in" : "Register"}
        </Button>
      </form>

      <p className="text-center text-xs text-muted mt-6">
        {isLogin ? "No account yet? " : "Already wired in? "}
        <button
          type="button"
          onClick={() => {
            setMode(isLogin ? "signup" : "login");
            setErrors({ confirm: "" });
          }}
          className="text-primary hover:text-primary-strong underline underline-offset-4 cursor-pointer"
        >
          {isLogin ? "Register" : "Log in"}
        </button>
      </p>

      <Link
        href="/"
        className="block text-center text-xs text-muted hover:text-primary mt-4 cursor-pointer"
      >
        ← back to home
      </Link>
    </div>
  </div>
  );
}
