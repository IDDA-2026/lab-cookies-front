import Link from "next/link";
import ProtectedRoute from "../components/ProtectedRoute";
import SiteHeader from "../components/SiteHeader";
import Button from "../components/Button";

export const metadata = {
  title: "DevForge // my grid",
  description: "Your private DevForge dashboard.",
};

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <div className="flex flex-col flex-1 text-foreground">
        <SiteHeader />

        <main className="flex flex-1 items-center justify-center px-6 py-20">
          <section className="w-full max-w-lg neon-border bg-panel rounded-lg p-8 sm:p-10 text-center">
            <p className="text-secondary text-xs uppercase tracking-[0.4em] mb-4">
              {"// restricted_sector"}
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-primary neon-text mb-4">
              Welcome to your grid
            </h1>
            <p className="text-muted text-sm leading-relaxed mb-8">
              This page is only visible when you are logged in. Your session
              rides on an httpOnly cookie — no token in localStorage, no
              shortcuts.
            </p>
            <Button href="/" variant="primary" className="w-full sm:w-auto">
              ← Back to home
            </Button>
          </section>
        </main>

        <footer className="mt-auto px-6 sm:px-10 py-8 border-t border-primary/30 text-center text-xs text-muted">
          <Link
            href="/"
            className="text-primary neon-text tracking-[0.3em] hover:text-primary-strong transition-colors"
          >
            DEVFORGE
          </Link>{" "}
          {"// private channel encrypted."}
        </footer>
      </div>
    </ProtectedRoute>
  );
}
