"use client";

import { useRouter } from "next/navigation";
import { useAuth } from "../auth/AuthContext";
import Button from "./Button";

function getHandle(user) {
  return user?.handle || user?.name || user?.username || user?.email || "user";
}

export default function HomeHeader() {
  const router = useRouter();
  const { user, loading, logout } = useAuth();

  async function handleLogout() {
    await logout();
    router.push("/auth");
  }

  return (
    <header className="flex flex-col gap-4 px-5 py-5 border-b border-panel-border bg-background/80 backdrop-blur sm:flex-row sm:items-center sm:justify-between sm:px-10">
      <span className="glitch neon-text text-primary text-xl font-bold tracking-[0.24em]">
        DEVFORGE
      </span>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        {user && (
          <p className="text-xs uppercase tracking-widest text-muted">
            signed in as{" "}
            <span className="text-accent">@{getHandle(user)}</span>
          </p>
        )}

        {loading ? (
          <span className="text-xs uppercase tracking-widest text-muted">
            checking session
          </span>
        ) : user ? (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleLogout}
          >
            Log out
          </Button>
        ) : (
          <Button href="/auth" variant="outline" size="sm">
            Access terminal
          </Button>
        )}
      </div>
    </header>
  );
}
