"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";
import Button from "../components/Button";

export default function ProfilePage() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();

  // Bonus: Route protection — redirect to /auth if not logged in
  useEffect(() => {
    if (!loading && !user) {
      router.push("/auth");
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <p className="text-muted text-xs tracking-widest animate-pulse">// verifying session...</p>
      </div>
    );
  }

  if (!user) return null; // will redirect

  return (
    <div className="flex flex-1 items-center justify-center px-4 py-16">
      <div className="w-full max-w-md neon-border bg-panel rounded-lg p-8 relative overflow-hidden">
        <div className="scanlines absolute inset-0 pointer-events-none rounded-lg" />

        <p className="text-xs text-secondary tracking-widest mb-2">// identity_verified</p>
        <h1 className="text-2xl font-bold text-foreground mb-8">Operator profile</h1>

        <div className="flex flex-col gap-5">
          <div>
            <p className="text-[10px] uppercase tracking-widest text-muted mb-1">Handle</p>
            <p className="text-accent font-mono text-lg">@{user.name || user.handle || user.email?.split("@")[0]}</p>
          </div>

          <div className="border-t border-panel-border" />

          <div>
            <p className="text-[10px] uppercase tracking-widest text-muted mb-1">Email</p>
            <p className="text-secondary font-mono">{user.email}</p>
          </div>

          {user.id && (
            <>
              <div className="border-t border-panel-border" />
              <div>
                <p className="text-[10px] uppercase tracking-widest text-muted mb-1">Operator ID</p>
                <p className="text-muted font-mono text-sm">#{user.id}</p>
              </div>
            </>
          )}
        </div>

        <div className="flex items-center justify-between mt-8">
          <Button href="/" variant="outline" size="sm">
            ← HOME
          </Button>
          <button
            onClick={logout}
            className="text-xs text-red-400 hover:text-red-300 tracking-widest uppercase transition-colors cursor-pointer"
          >
            disconnect →
          </button>
        </div>

        <p className="text-right text-[10px] text-muted/50 mt-4 font-mono">
          session active via httpOnly cookie
        </p>
      </div>
    </div>
  );
}
