"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "./AuthContext";
import Field from "./Field";
import Button from "../components/Button";

export default function AuthForm() {
  const router = useRouter();
  const { login, signup } = useAuth();
  const [mode, setMode] = useState("login");
  const [errors, setErrors] = useState({ confirm: "", form: "" });
  const [pending, setPending] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const confirmRef = useRef(null);

  const isLogin = mode === "login";

  async function handleLogin(e) {
    e.preventDefault();

    setPending(true);
    setErrors((prev) => ({ ...prev, form: "" }));

    try {
      await login({
        email,
        password,
      });
      router.push("/");
    } catch (err) {
      setErrors((prev) => ({ ...prev, form: err.message }));
    } finally {
      setPending(false);
    }
  }

  async function handleSignup(e) {
    e.preventDefault();

    if (password !== confirm) {
      setErrors((prev) => ({ ...prev, confirm: "Passwords do not match" }));
      confirmRef.current?.focus();
      return;
    }

    setPending(true);
    setErrors((prev) => ({ ...prev, confirm: "", form: "" }));

    try {
      await signup({
        name,
        email,
        password,
      });
      router.push("/");
    } catch (err) {
      setErrors((prev) => ({ ...prev, form: err.message }));
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="w-full max-w-[30rem] neon-border bg-panel/95 rounded-md p-6 sm:p-8 shadow-[0_24px_80px_rgba(0,0,0,0.45)]">
      <Link
        href="/"
        className="block text-center text-primary neon-text font-bold tracking-[0.22em] mb-1 cursor-pointer"
      >
        DEVFORGE
      </Link>

      <p className="text-center text-xs text-muted tracking-widest mb-8">
        {isLogin ? "// access terminal" : "// create signal"}
      </p>

      <form
        onSubmit={isLogin ? handleLogin : handleSignup}
        className="flex flex-col gap-4"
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
            className="text-xs text-red-400 tracking-widest"
          >
            {"// "}
            {errors.form}
          </p>
        )}

        <Button
          type="submit"
          variant="primary"
          className="mt-2 w-full min-h-11"
          disabled={pending}
        >
          {pending ? "Working..." : isLogin ? "Log in" : "Register"}
        </Button>
      </form>

      <p className="text-center text-xs text-muted mt-6">
        {isLogin ? "No account yet? " : "Already wired in? "}
        <button
          type="button"
          onClick={() => {
            setMode(isLogin ? "signup" : "login");
            setErrors({ confirm: "", form: "" });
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
        &lt;- back to home
      </Link>
    </div>
  );
}
