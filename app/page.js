import Button from "./components/Button";

// ── Placeholder content (static — no fetching) ─────────────────────────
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
  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(0,240,255,0.14),transparent_22%),radial-gradient(circle_at_bottom_right,_rgba(255,43,214,0.14),transparent_26%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),transparent_35%),linear-gradient(90deg,rgba(0,240,255,0.02),transparent_35%)]" />

      <div className="relative flex min-h-screen flex-col">
        {/* ── Top nav ─────────────────────────────────────────────── */}
        <header className="relative z-10 flex items-center justify-between px-6 sm:px-10 py-6 border-b border-panel-border backdrop-blur-sm">
          <span className="glitch neon-text text-primary text-xl font-bold tracking-[0.3em]">
            DEVFORGE
          </span>
          <Button href="/auth" variant="outline" size="sm" className="border-primary/60 text-primary hover:border-primary hover:text-primary">
            &gt; access_terminal
          </Button>
        </header>

        {/* ── Hero ────────────────────────────────────────────────── */}
        <section className="relative z-10 scanlines px-6 sm:px-10 pt-16 pb-20 sm:pt-24 sm:pb-28 text-center border-b border-panel-border">
          <div className="mx-auto max-w-5xl rounded-[2rem] border border-panel-border bg-panel/80 p-10 shadow-[0_40px_140px_rgba(0,240,255,0.08)] backdrop-blur-xl">
            <p className="text-secondary text-xs uppercase tracking-[0.4em] mb-4">
              {"// dev grid online"}
            </p>
            <h1 className="text-5xl sm:text-6xl font-bold text-primary leading-tight tracking-[-0.03em]">
              Build in the dark.
              <br />
              Ship at the speed of light.
            </h1>
            <p className="mt-6 text-muted text-lg sm:text-xl max-w-3xl mx-auto">
              DevForge is the underground community for builders, breakers, and dreamers.
              Browse projects, trade snippets, and jack in with a cyberpunk-ready toolset.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
              <Button href="/auth" className="px-10 py-4 text-base">
                Log in →
              </Button>
              <Button href="/auth" variant="secondary" className="px-10 py-4 text-base">
                Join the grid
              </Button>
            </div>
          </div>
        </section>

        {/* ── Projects ────────────────────────────────────────────── */}
        <section className="relative z-10 px-6 sm:px-10 py-16">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10">
            <div>
              <h2 className="text-primary neon-text uppercase tracking-[0.3em] text-sm">
                ## trending_repos
              </h2>
              <p className="mt-2 text-muted max-w-2xl">
                Explore high-energy projects featured by the community. Each repo is battle tested and built to scale.
              </p>
            </div>
            <div className="hidden sm:block rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-xs uppercase tracking-[0.35em] text-primary">
              live updates every 12 seconds
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <article
                key={p.name}
                className="group overflow-hidden rounded-[1.5rem] border border-panel-border bg-panel/85 p-6 transition duration-300 hover:-translate-y-1 hover:border-primary/70 hover:bg-panel/95"
              >
                <h3 className="text-primary text-xl font-semibold">
                  {p.name}
                </h3>
                <p className="text-muted text-sm mt-3 min-h-[3rem]">
                  {p.blurb}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <TagChip key={t}>{t}</TagChip>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-5 text-xs text-muted">
                  <span>★ {p.stars.toLocaleString()}</span>
                  <span>⑂ {p.forks}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ── Snippets ────────────────────────────────────────────── */}
        <section className="relative z-10 px-6 sm:px-10 py-16 border-t border-panel-border">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10">
            <div>
              <h2 className="text-primary neon-text uppercase tracking-[0.3em] text-sm">
                ## snippet_vault
              </h2>
              <p className="mt-2 text-muted max-w-2xl">
                Keep the vault stocked with clean, sharp code patterns that help you ship faster.
              </p>
            </div>
            <div className="hidden sm:block rounded-full border border-secondary/20 bg-secondary/5 px-4 py-2 text-xs uppercase tracking-[0.35em] text-secondary">
              curated by the devforge team
            </div>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {snippets.map((s) => (
              <div
                key={s.title}
                className="overflow-hidden rounded-[1.5rem] border border-panel-border bg-panel/85 shadow-[0_20px_80px_rgba(0,0,0,0.15)] transition hover:-translate-y-1"
              >
                <div className="flex items-center gap-2 px-4 py-3 border-b border-panel-border bg-white/5">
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
        <section className="relative z-10 px-6 sm:px-10 py-16 border-t border-panel-border">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10">
            <div>
              <h2 className="text-primary neon-text uppercase tracking-[0.3em] text-sm">
                ## online_now
              </h2>
              <p className="mt-2 text-muted max-w-2xl">
                Live handles currently plugged into the Forge.
              </p>
            </div>
            <div className="hidden sm:block rounded-full border border-accent/20 bg-accent/5 px-4 py-2 text-xs uppercase tracking-[0.35em] text-accent">
              network status: green
            </div>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {members.map((m) => (
              <li
                key={m.handle}
                className="flex items-center gap-3 rounded-[1.5rem] border border-panel-border bg-panel/90 px-4 py-3 transition hover:border-primary/70"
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
        <footer className="relative z-10 mt-auto px-6 sm:px-10 py-8 border-t border-primary/30 text-center text-xs text-muted">
          <span className="text-primary neon-text tracking-[0.3em]">DEVFORGE</span>{" "}
          {"// © 2099 — all signals encrypted."}
        </footer>
      </div>
    </div>
  );
}
