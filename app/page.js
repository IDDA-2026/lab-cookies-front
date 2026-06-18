"use client";

import { useEffect, useState } from "react";

const projects = [
  {
    name: "neon-orm",
    blurb: "Type-safe ORM that compiles straight to the metal.",
    tags: ["rust", "db"],
    stars: 2841,
    forks: 193,
  },
  {
    name: "ghostkit",
    blurb: "Zero-config component library for dark-mode UIs.",
    tags: ["react", "ui"],
    stars: 5120,
    forks: 412,
  },
  {
    name: "synapse-cli",
    blurb: "AI pair-programmer that lives in your terminal.",
    tags: ["ai", "cli"],
    stars: 8930,
    forks: 766,
  },
  {
    name: "voidpack",
    blurb: "Bundler built on the void — instant cold starts.",
    tags: ["tooling", "wasm"],
    stars: 1502,
    forks: 88,
  },
  {
    name: "chrome-veins",
    blurb: "Animated SVG engine for cyberpunk dashboards.",
    tags: ["svg", "anim"],
    stars: 977,
    forks: 54,
  },
  {
    name: "deadlock",
    blurb: "Distributed lock manager with zero deadlocks. Really.",
    tags: ["go", "infra"],
    stars: 3344,
    forks: 220,
  },
];

const snippets = [
  {
    title: "debounce.js",
    code: `const debounce = (fn, ms) => {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), ms);
  };
};`,
  },
  {
    title: "neon.css",
    code: `.glow {
  color: #00f0ff;
  text-shadow: 0 0 8px #00f0ff,
               0 0 24px #00f0ff;
}`,
  },
  {
    title: "pipe.py",
    code: `from functools import reduce

def pipe(*fns):
    return lambda x: reduce(
        lambda acc, f: f(acc), fns, x
    )`,
  },
];

const members = [
  { handle: "n3on_rider", role: "core" },
  { handle: "byte_witch", role: "maintainer" },
  { handle: "0xGH0ST", role: "contributor" },
  { handle: "mainframe_mei", role: "core" },
  { handle: "void.runner", role: "contributor" },
  { handle: "synth_kid", role: "maintainer" },
];

function TagChip({ children }) {
  return (
    <span className="text-[10px] uppercase tracking-widest text-secondary border border-secondary/50 px-2 py-0.5 rounded-sm">
      {children}
    </span>
  );
}

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showTerminal, setShowTerminal] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    setMounted(true);
    const session = localStorage.getItem("isLoggedIn");
    if (session === "true") {
      setIsLoggedIn(true);
      const storedEmail = localStorage.getItem("operatorEmail");
      if (storedEmail) setEmail(storedEmail);
    }
  }, []);

  const handleOpenTerminal = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setShowTerminal(true);
  };

  const handleCloseTerminal = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setShowTerminal(false);
    setError("");
  };

  const handleSubmitLogin = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("SYSTEM ERROR: REQUESTED FIELDS VACANT");
      return;
    }
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("operatorEmail", email);
    setIsLoggedIn(true);
    setShowTerminal(false);
    setError("");
  };

  const handleLogout = (e) => {
    e.preventDefault();
    e.stopPropagation();
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("operatorEmail");
    setIsLoggedIn(false);
    setEmail("");
    setPassword("");
  };

  return (
    <div className="flex flex-col flex-1 text-foreground relative z-10">
      {/* ── Credential Overlay Terminal ──────────────────────── */}
      {showTerminal && (
        <div 
          style={{ backgroundColor: "rgba(5, 5, 5, 0.95)" }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
        >
          <form 
            onSubmit={handleSubmitLogin} 
            style={{ borderColor: "#0400D5", boxShadow: "0 0 25px #0400D5" }}
            className="bg-[#0c0c0c] border-2 p-8 w-full max-w-[360px] flex flex-col gap-5 font-mono relative"
          >
            <button
              type="button"
              onClick={handleCloseTerminal}
              className="absolute top-3 right-4 text-muted hover:text-primary transition-colors text-sm cursor-pointer"
            >
              [X]
            </button>

            <div className="text-center mb-2">
              <h2 className="text-primary font-bold tracking-[0.2em] text-xl">DEVFORGE_v4.1</h2>
              <span className="text-[10px] text-zinc-600 block mt-1">SECURE CONNECTION PROTOCOL</span>
            </div>

            {error && (
              <div className="border border-red-500 text-red-500 p-2 text-xs bg-red-500/10 font-mono">
                {error}
              </div>
            )}

            <div className="flex flex-col gap-1.5">
              <label className="text-primary text-[11px] font-bold tracking-wider">IDENTIFIER</label>
              <input
                type="email"
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-[#111] border border-zinc-800 p-3 text-white text-sm font-mono outline-none focus:border-primary transition-colors rounded-none"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-primary text-[11px] font-bold tracking-wider">CREDENTIAL</label>
              <input
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-[#111] border border-zinc-800 p-3 text-white text-sm font-mono outline-none focus:border-primary transition-colors rounded-none"
              />
            </div>

            <button
              type="submit"
              className="bg-primary text-background p-3.5 font-bold uppercase tracking-widest text-xs mt-2 hover:opacity-90 transition-opacity cursor-pointer shadow-[0_0_10px_rgba(4,0,213,0.4)]"
            >
              INITIALIZE_LOGIN
            </button>
          </form>
        </div>
      )}

      {/* ── Top nav ─────────────────────────────────────────────── */}
      <header className="flex items-center justify-between px-6 sm:px-10 py-5 border-b border-panel-border relative z-30">
        <span className="glitch neon-text text-primary text-xl font-bold tracking-[0.3em]">
          DEVFORGE
        </span>
        {isLoggedIn ? (
          <div className="flex items-center gap-4">
            <span className="text-xs font-mono text-accent">@{email.split("@")[0] || "operator_active"}</span>
            <button
              type="button"
              onClick={handleLogout}
              style={{ pointerEvents: "auto" }}
              className="relative z-40 text-xs uppercase tracking-wider text-secondary border border-secondary/80 px-3 py-1.5 rounded-sm bg-transparent hover:bg-secondary/10 transition-colors cursor-pointer block"
            >
              disconnect
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={handleOpenTerminal}
            style={{ pointerEvents: "auto" }}
            className="relative z-40 text-xs uppercase tracking-wider text-primary border border-primary/80 px-3 py-1.5 rounded-sm bg-transparent hover:bg-primary/10 transition-colors cursor-pointer block"
          >
            &gt; access_terminal
          </button>
        )}
      </header>

      {/* ── Hero ────────────────────────────────────────────────── */}
      <section className="scanlines px-6 sm:px-10 py-20 sm:py-28 text-center border-b border-panel-border relative z-20">
        <p className="text-secondary text-xs uppercase tracking-[0.4em] mb-4">
          {"// dev grid online"}
        </p>
        <h1 className="text-4xl sm:text-6xl font-bold text-primary max-w-3xl mx-auto leading-tight">
          Build in the dark.
          <br />
          Ship at the speed of light.
        </h1>
        <p className="mt-6 text-muted max-w-xl mx-auto">
          DevForge is the underground community for builders, breakers, and
          dreamers. Browse projects, trade snippets, and jack in.
        </p>
        {!isLoggedIn && (
          <button
            type="button"
            onClick={handleOpenTerminal}
            style={{ pointerEvents: "auto" }}
            className="relative z-40 mt-10 px-6 py-3 bg-primary text-background font-bold uppercase tracking-widest text-sm rounded-sm shadow-[0_0_15px_rgba(4,0,213,0.5)] hover:opacity-90 transition-opacity cursor-pointer inline-block"
          >
            Log in →
          </button>
        )}
      </section>

      {/* ── Projects ────────────────────────────────────────────── */}
      <section className="px-6 sm:px-10 py-16 relative z-10">
        <h2 className="text-primary neon-text uppercase tracking-[0.3em] text-sm mb-8">
          ## trending_repos
        </h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <article
              key={p.name}
              className="bg-panel border border-panel-border rounded-md p-5 hover:border-primary transition-colors group"
            >
              <h3 className="text-primary font-bold">
                {p.name}
              </h3>
              <p className="text-muted text-sm mt-2 min-h-[2.5rem]">
                {p.blurb}
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                {p.tags.map((t) => (
                  <TagChip key={t}>{t}</TagChip>
                ))}
              </div>
              <div className="flex gap-5 mt-4 text-xs text-muted">
                <span>★ {mounted ? p.stars.toLocaleString() : p.stars}</span>
                <span>⑂ {p.forks}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── Snippets ────────────────────────────────────────────── */}
      <section className="px-6 sm:px-10 py-16 border-t border-panel-border relative z-10">
        <h2 className="text-primary neon-text uppercase tracking-[0.3em] text-sm mb-8">
          ## snippet_vault
        </h2>
        <div className="grid gap-5 lg:grid-cols-3">
          {snippets.map((s) => (
            <div
              key={s.title}
              className="bg-panel border border-panel-border rounded-md overflow-hidden"
            >
              <div className="flex items-center gap-2 px-4 py-2 border-b border-panel-border">
                <span className="w-2 h-2 rounded-full bg-secondary" />
                <span className="w-2 h-2 rounded-full bg-primary" />
                <span className="w-2 h-2 rounded-full bg-accent" />
                <span className="ml-2 text-xs text-muted">
                  {s.title}
                </span>
              </div>
              <pre className="p-4 text-xs text-accent/90 overflow-x-auto">
                <code>{s.code}</code>
              </pre>
            </div>
          ))}
        </div>
      </section>

      {/* ── Online members ──────────────────────────────────────── */}
      <section className="px-6 sm:px-10 py-16 border-t border-panel-border relative z-10">
        <h2 className="text-primary neon-text uppercase tracking-[0.3em] text-sm mb-8">
          ## online_now
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {members.map((m) => (
            <li
              key={m.handle}
              className="flex items-center gap-3 bg-panel border border-panel-border rounded-md px-4 py-3"
            >
              <span className="pulse-dot w-2.5 h-2.5 rounded-full bg-accent" />
              <span className="text-primary">@{m.handle}</span>
              <span className="ml-auto text-[10px] uppercase tracking-widest text-muted">
                {m.role}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* ── Footer ──────────────────────────────────────────────── */}
      <footer className="mt-auto px-6 sm:px-10 py-8 border-t border-primary/30 text-center text-xs text-muted relative z-10">
        <span className="text-primary neon-text tracking-[0.3em]">DEVFORGE</span>{" "}
        {"// © 2099 — all signals encrypted."}
      </footer>
    </div>
  );
}