import AuthForm from "./AuthForm";

export const metadata = {
  title: "DevForge // access terminal",
  description: "Log in or sign up to DevForge.",
};

export default function AuthPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background cyber-grid px-4 py-16">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(0,240,255,0.12),transparent_22%),radial-gradient(circle_at_bottom_right,_rgba(255,43,214,0.12),transparent_25%)]" />
      <div className="relative flex min-h-screen items-center justify-center">
        <AuthForm />
      </div>
    </div>
  );
}
