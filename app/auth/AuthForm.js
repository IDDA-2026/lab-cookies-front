"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "../context/AuthContext";
import Field from "./Field";
import Button from "../components/Button";

export default function AuthForm() {
  const { login, signup } = useAuth();
  const router = useRouter();

  const [mode, setMode] = useState("login");
  const [errors, setErrors] = useState({ confirm: "", form: "" });
  const [submitting, setSubmitting] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const confirmRef = useRef(null);

  const isLogin = mode === "login";

  async function handleLogin(e) {
    e.preventDefault();
    setSubmitting(true);

    try {
      await login(email, password);
      setErrors((prev) => ({ ...prev, form: "" }));
      router.push("/");
    } catch (err) {
      setErrors((prev) => ({ ...prev, form: err.message }));
    } finally {
      setSubmitting(false);
    }
  }

  async function handleSignup(e) {
    e.preventDefault();

    if (password !== confirm) {
      setErrors((prev) => ({ ...prev, confirm: "Passwords do not match" }));
      confirmRef.current?.focus();
      return;
    }

    setErrors((prev) => ({ ...prev, confirm: "" }));
    setSubmitting(true);

    try {
      await signup(name, email, password);
      setErrors((prev) => ({ ...prev, form: "" }));
      router.push("/");
    } catch (err) {
      setErrors((prev) => ({ ...prev, form: err.message }));
    } finally {
      setSubmitting(false);
    }
  }

  function switchMode(nextMode) {
    setMode(nextMode);
    setErrors({ confirm: "", form: "" });
  }

  return (
    <div className="auth-panel w-full max-w-md neon-border bg-panel rounded-lg p-8 sm:p-10">
      <Link
        href="/"
        className="block text-center text-primary neon-text font-bold tracking-[0.3em] mb-1 cursor-pointer hover:text-primary-strong transition-colors"
      >
        DEVFORGE
      </Link>

      <p className="text-center text-xs text-muted tracking-widest mb-6">
        {"// access_terminal"}
      </p>

      <div
        className="flex rounded-sm border border-panel-border overflow-hidden mb-8"
        role="tablist"
        aria-label="Authentication mode"
      >
        <button
          type="button"
          role="tab"
          aria-selected={isLogin}
          onClick={() => switchMode("login")}
          className={`flex-1 py-2.5 text-xs uppercase tracking-widest font-bold transition-colors cursor-pointer ${
            isLogin
              ? "bg-primary/15 text-primary border-b-2 border-primary"
              : "text-muted hover:text-foreground hover:bg-panel-border/30"
          }`}
        >
          Log in
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={!isLogin}
          onClick={() => switchMode("signup")}
          className={`flex-1 py-2.5 text-xs uppercase tracking-widest font-bold transition-colors cursor-pointer ${
            !isLogin
              ? "bg-secondary/15 text-secondary border-b-2 border-secondary"
              : "text-muted hover:text-foreground hover:bg-panel-border/30"
          }`}
        >
          Register
        </button>
      </div>

      <form
        onSubmit={isLogin ? handleLogin : handleSignup}
        className="flex flex-col gap-5"
      >
        {!isLogin && (
          <Field
            id="name"
            label="handle"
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
          id="email"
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
            className="text-xs text-red-400 tracking-widest px-3 py-2 rounded-sm bg-red-950/40 border border-red-500/30"
          >
            {"// "}
            {errors.form}
          </p>
        )}

        <Button
          type="submit"
          variant={isLogin ? "primary" : "secondary"}
          className="mt-1 w-full"
          disabled={submitting}
        >
          {submitting
            ? "Connecting..."
            : isLogin
              ? "Jack in →"
              : "Create account →"}
        </Button>
      </form>

      <Link
        href="/"
        className="block text-center text-xs text-muted hover:text-primary mt-8 cursor-pointer transition-colors"
      >
        ← back to home
      </Link>
    </div>
  );
}
