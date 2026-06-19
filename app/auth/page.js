import AuthForm from "./AuthForm";

export const metadata = {
  title: "DevForge // access terminal",
  description: "Log in or sign up to DevForge.",
};

export default function AuthPage() {
  return (
    <div className="flex flex-1 items-center justify-center px-4 py-16 cyber-grid scanlines">
      {/* Radial glow behind the card */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(0,240,255,0.07) 0%, transparent 70%)",
        }}
      />
      <AuthForm />
    </div>
  );
}
