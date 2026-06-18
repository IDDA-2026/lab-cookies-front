"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";
import Field from "./Field";
import Button from "../components/Button";

export default function AuthForm() {
  const { user, fetchCurrentUser } = useAuth();
  const router = useRouter();

  const [mode, setMode] = useState("login");
  const [errors, setErrors] = useState({ confirm: "", form: "" });
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const confirmRef = useRef(null);

  const isLogin = mode === "login";
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api";

  // Redirect if user is already authenticated
  useEffect(() => {
    if (user) {
      router.push("/");
    }
  }, [user, router]);

  async function sendLoginRequest() {
    const formData = {
      email,
      password,
    };

    try {
      const response = await fetch(`${apiUrl}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
        credentials: "include",
      });

      if (!response.ok) {
        const jsonResponse = await response.json();
        throw new Error(jsonResponse.message || "Invalid email or password");
      }

      // Fetch user context using the secure cookie
      await fetchCurrentUser();
      setErrors((prev) => ({ ...prev, form: "" }));
    } catch (err) {
      console.error("Error:", err.message);
      setErrors((prev) => ({ ...prev, form: err.message }));
    }
  }

  async function handleLogin(e) {
    e.preventDefault();
    await sendLoginRequest();
  }

  async function sendSignupRequest() {
    const formData = {
      name,
      email,
      password,
    };

    try {
      const response = await fetch(`${apiUrl}/signup`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
        credentials: "include",
      });

      if (!response.ok) {
        const jsonResponse = await response.json();
        throw new Error(jsonResponse.message || "Signup failed");
      }

      // Fetch user context using the secure cookie
      await fetchCurrentUser();
      setErrors((prev) => ({ ...prev, form: "" }));
    } catch (err) {
      console.error("Error:", err.message);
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

    setErrors((prev) => ({ ...prev, confirm: "" }));
    await sendSignupRequest();
  }

  return (
    <div className="w-full max-w-md neon-border bg-panel/90 backdrop-blur-md rounded-lg p-8 shadow-[0_0_20px_rgba(0,240,255,0.15)] relative overflow-hidden transition-all duration-300">
      {/* Top running laser line effect */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent animate-pulse" />
      
      <Link
        href="/"
        className="block text-center text-primary neon-text font-bold tracking-[0.3em] mb-1 cursor-pointer hover:text-primary-strong transition-colors"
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
            className="text-xs text-red-400 tracking-widest mt-1 border-l-2 border-red-500 pl-2 py-0.5 bg-red-950/20"
          >
            {"// ERROR: "}
            {errors.form}
          </p>
        )}

        <Button type="submit" variant="primary" className="mt-2 w-full shadow-[0_0_10px_rgba(0,240,255,0.2)] hover:shadow-[0_0_15px_rgba(0,240,255,0.4)]">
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
            setErrors({ form: "" });
          }}
          className="text-primary hover:text-primary-strong underline underline-offset-4 cursor-pointer transition-colors"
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
