"use client";

import { useRouter } from "next/navigation";
import { useAuth } from "../auth/AuthProvider";
import Button from "./Button";

function getHandle(user) {
  return user?.handle ?? user?.name ?? user?.email ?? "online";
}

export default function AuthNav() {
  const router = useRouter();
  const { user, loading, logout } = useAuth();

  async function handleLogout() {
    await logout();
    router.push("/auth");
  }

  if (loading) {
    return (
      <span className="text-xs uppercase tracking-widest text-muted">
        checking_signal
      </span>
    );
  }

  if (!user) {
    return (
      <Button href="/auth" variant="outline" size="sm">
        &gt; access_terminal
      </Button>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <span className="hidden sm:inline text-xs uppercase tracking-widest text-muted">
        @{getHandle(user)}
      </span>
      <Button type="button" variant="outline" size="sm" onClick={handleLogout}>
        Log out
      </Button>
    </div>
  );
}
