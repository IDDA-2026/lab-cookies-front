"use client";

import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";
import Button from "./Button";

export default function SiteHeader() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();

  async function handleLogout() {
    await logout();
    router.push("/auth");
  }

  return (
    <header className="flex items-center justify-between px-6 sm:px-10 py-5 border-b border-panel-border bg-panel/40 backdrop-blur-sm">
      <span className="glitch neon-text text-primary text-xl font-bold tracking-[0.3em]">
        DEVFORGE
      </span>

      <div className="flex items-center gap-3 sm:gap-4">
        {!loading && user && (
          <>
            <span className="hidden sm:inline text-xs text-muted tracking-widest">
              {"// "}
              <span className="text-accent">@{user.name}</span>
            </span>
            <Button href="/dashboard" variant="outline" size="sm">
              &gt; my_grid
            </Button>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              Log out
            </Button>
          </>
        )}

        {!loading && !user && (
          <Button href="/auth" variant="outline" size="sm">
            &gt; access_terminal
          </Button>
        )}
      </div>
    </header>
  );
}
