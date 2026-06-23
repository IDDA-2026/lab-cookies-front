"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import Field from "./Field";
import Button from "../components/Button";
import { useRouter } from "next/navigation";
import { useAuth } from "./AuthProvider";

export default function AuthForm() {
  const [mode, setMode] = useState("login");
  const [errors, setErrors] = useState({ confirm: "", form: "" });
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const confirmRef = useRef(null);
  const isLogin = mode === "login";

  const router = useRouter();
  const auth = useAuth();

  async function sendLoginRequest() {
    try {
      await auth.login({ email, password });
      setErrors((prev) => ({ ...prev, form: "" }));
      router.push("/");
    } catch (err) {
      console.error("Error:", err.message);
      setErrors((prev) => ({ ...prev, form: err.message }));
    }
  }

  async function handleLogin(e) {
    e.preventDefault();
    // TODO: store the auth token, then redirect to "/".

    sendLoginRequest();

    // The values you need are already in state:
    console.log("login submit", { email, password });
  }

  async function sendSignupRequest() {
    const formData = {
      name,
      email,
      password,
    };

    try {
      await auth.signup({ name, email, password });
      setErrors((prev) => ({ ...prev, form: "" }));
      router.push("/");
    } catch (err) {
      console.error("Error:", err.message);
      setErrors((prev) => ({ ...prev, form: err.message }));
    }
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

    // make the post request
    sendSignupRequest();

    // The values you need are already in state:
    console.log("signup submit", { name, email, password, confirm });
  }

  return (
    <div className="w-full max-w-md neon-border bg-panel rounded-lg p-8">
      <Link
        href="/"
        className="block text-center text-primary neon-text font-bold tracking-[0.3em] mb-1 cursor-pointer"
      >
        DEVFORGE
      </Link>

      <p className="text-center text-xs text-muted tracking-widest mb-8">
        {"// access_terminal"}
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

        <Button type="submit" variant="primary" className="mt-2 w-full">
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
  );
}

