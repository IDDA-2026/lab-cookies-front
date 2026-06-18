"use client";

import { useAuth } from "../context/AuthContext";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Button from "../components/Button";

export default function DashboardPage() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/auth");
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="flex flex-col flex-1 items-center justify-center min-h-screen text-primary cyber-grid">
        <span className="animate-pulse tracking-widest font-mono text-xs">
          INITIALIZING CONNECTION TO THE MAINFRAME...
        </span>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="flex flex-col flex-1 text-foreground min-h-screen">
      {/* Navbar */}
      <header className="flex items-center justify-between px-6 sm:px-10 py-5 border-b border-panel-border">
        <span className="glitch neon-text text-primary text-xl font-bold tracking-[0.3em]">
          DEVFORGE // MAINFRAME
        </span>
        <div className="flex items-center gap-4">
          <span className="text-xs text-accent uppercase tracking-widest neon-text">
            &gt; SECURE_SESSION: {user.name}
          </span>
          <Button onClick={logout} variant="secondary" size="sm">
            logout
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-4xl mx-auto w-full px-6 py-12">
        <div className="neon-border bg-panel/85 backdrop-blur-md rounded-lg p-8 scanlines mb-8 shadow-[0_0_20px_rgba(0,240,255,0.15)] relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent" />
          
          <h1 className="text-2xl font-bold text-primary mb-4 uppercase tracking-[0.2em]">
            // ACCESS GRANTED // SECURE_GRID
          </h1>
          <div className="grid gap-4 text-sm font-mono border-t border-panel-border/50 pt-4">
            <div className="flex justify-between border-b border-panel-border/30 pb-2">
              <span className="text-muted">USER ID:</span>
              <span className="text-foreground">{user.id}</span>
            </div>
            <div className="flex justify-between border-b border-panel-border/30 pb-2">
              <span className="text-muted">CODENAME:</span>
              <span className="text-foreground">{user.name}</span>
            </div>
            <div className="flex justify-between border-b border-panel-border/30 pb-2">
              <span className="text-muted">GRID MAIL:</span>
              <span className="text-foreground">{user.email}</span>
            </div>
            <div className="flex justify-between border-b border-panel-border/30 pb-2">
              <span className="text-muted">ACCESS LEVEL:</span>
              <span className="text-accent">{user.role || "USER"}</span>
            </div>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div className="border border-panel-border p-6 rounded-md bg-panel/50 hover:border-primary transition-colors">
            <h2 className="text-primary font-bold uppercase tracking-wider mb-2">
              &gt; encrypted_messages
            </h2>
            <p className="text-xs text-muted leading-relaxed">
              No new transmissions. All channels are quiet.
            </p>
          </div>
          <div className="border border-panel-border p-6 rounded-md bg-panel/50 hover:border-primary transition-colors">
            <h2 className="text-primary font-bold uppercase tracking-wider mb-2">
              &gt; system_logs
            </h2>
            <p className="text-xs text-muted leading-relaxed">
              Connection established from grid-node. Security clearance Level 1.
            </p>
          </div>
        </div>

        <div className="mt-8 text-center">
          <Button href="/" variant="outline" size="sm">
            ← return to public grid
          </Button>
        </div>
      </main>
    </div>
  );
}
