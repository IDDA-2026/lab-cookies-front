"use client";

import Button from "./Button";
import { useAuth } from "../context/AuthContext";

export default function HomeHeader() {
  const { user } = useAuth();

  return (
    <header className="flex items-center justify-between px-6 sm:px-10 py-5 border-b border-panel-border">
      <span className="glitch neon-text text-primary text-xl font-bold tracking-[0.3em]">
        DEVFORGE
      </span>

      {user ? (
        <div className="flex items-center gap-3">
          <span className="text-xs sm:text-sm text-muted">
            logged_in_as{" "}
            <span className="text-primary neon-text">
              {user.name || user.email}
            </span>
          </span>
        </div>
      ) : (
        <Button href="/auth" variant="outline" size="sm">
          &gt; access_terminal
        </Button>
      )}
    </header>
  );
}