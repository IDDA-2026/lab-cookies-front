"use client";

import { useState } from "react";
import Link from "next/link";
import Field from "./Field";
import Button from "../components/Button";
import { useAuth } from "../context/AuthContext";

export default function AuthForm() {
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [formError, setFormError] = useState("");
  const [confirmError, setConfirmError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const { login, signup } = useAuth();
  const isLogin = mode === "login";

  async function handleSubmit(e) {
    e.preventDefault();
    setFormError("");
    setConfirmError("");

    if (!isLogin && password !== confirm) {
      setConfirmError("Passwords do not match");
      return;
    }

    setSubmitting(true);
    try {
      if (isLogin) {
        await login(email, password);
      } else {
        await signup(name, email, password);
      }
      // router.push("/") is handled inside context
    } catch (err) {
      setFormError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  function switchMode() {
    setMode(isLogin ? "signup" : "login");
    setFormError("");
    setConfirmError("");
  }

  return (
    <div className="w-full max-w-md neon-border bg-panel rounded-lg p-8 relative overflow-hidden">
      {/* Scanlines overlay on the card */}
      <div className="scanlines absolute inset-0 pointer-events-none rounded-lg" />

      {/* Brand */}
      <Link
        href="/"
        className="block text-center text-primary neon-text font-bold tracking-[0.3em] mb-1 glitch"
      >
        DEVFORGE
      </Link>
      <p className="text-center text-xs text-muted tracking-widest mb-8">
        {isLogin ? "// access_terminal" : "// new_operator_init"}
      </p>

      {/* Mode toggle tabs */}
      <div className="flex mb-6 border border-panel-border rounded-sm overflow-hidden">
        {["login", "signup"].map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => { setMode(m); setFormError(""); setConfirmError(""); }}
            className={`flex-1 py-2 text-xs uppercase tracking-widest font-bold transition-colors cursor-pointer
              ${mode === m
                ? "bg-primary text-background"
                : "text-muted hover:text-primary"
              }`}
          >
            {m === "login" ? "> login" : "> register"}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {!isLogin && (
          <Field
            id="name"
            label="handle / name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="n3on_rider"
            disabled={submitting}
          />
        )}

        <Field
          id="email"
          label="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@grid.net"
          disabled={submitting}
        />

        <Field
          id="password"
          label="password"
          type="password"
          value={password}
          onChange={(e) => { setPassword(e.target.value); setConfirmError(""); }}
          placeholder="••••••••"
          disabled={submitting}
        />

        {!isLogin && (
          <Field
            id="confirm-password"
            label="confirm password"
            type="password"
            value={confirm}
            onChange={(e) => { setConfirm(e.target.value); setConfirmError(""); }}
            placeholder="••••••••"
            error={confirmError}
            disabled={submitting}
          />
        )}

        {/* Form-level error */}
        {formError && (
          <p role="alert" aria-live="polite" className="text-xs text-red-400 tracking-widest border border-red-500/30 bg-red-500/10 px-3 py-2 rounded-sm">
            {"// error: "}{formError}
          </p>
        )}

        <Button
          type="submit"
          variant="primary"
          className="mt-2 w-full relative"
          disabled={submitting}
        >
          {submitting ? (
            <span className="flex items-center gap-2">
              <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
              </svg>
              {isLogin ? "authenticating..." : "registering..."}
            </span>
          ) : (
            isLogin ? "> connect" : "> initialize"
          )}
        </Button>
      </form>

      <p className="text-center text-xs text-muted mt-6">
        {isLogin ? "No account yet? " : "Already wired in? "}
        <button
          type="button"
          onClick={switchMode}
          className="text-primary hover:text-primary-strong underline underline-offset-4 cursor-pointer"
        >
          {isLogin ? "Register" : "Log in"}
        </button>
      </p>

      <Link
        href="/"
        className="block text-center text-xs text-muted hover:text-primary mt-4 cursor-pointer transition-colors"
      >
        ← back to home
      </Link>
    </div>
  );
}
