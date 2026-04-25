import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { ApiError } from "@/lib/api";

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const loc = useLocation() as { state?: { from?: string } };
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      const u = await login(email, password);
      toast.success(`Welcome back, ${u.name || u.email}`);
      const dest = loc.state?.from || (u.role === "user" ? "/" : "/dashboard");
      nav(dest, { replace: true });
    } catch (err) {
      const msg = err instanceof ApiError ? err.message : "Login gagal";
      toast.error(msg);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="grid min-h-screen bg-background lg:grid-cols-2">
      <div className="flex flex-col justify-center px-6 py-10 sm:px-12 lg:px-16">
        <Link to="/" className="mb-10 inline-flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-lime text-lime-foreground font-black">
            E
          </span>
          <span className="text-lg font-bold tracking-tight">Eventic</span>
        </Link>
        <div className="mx-auto w-full max-w-sm">
          <h1 className="text-3xl font-bold tracking-tight">Welcome back</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Sign in to your account to manage tickets & events.
          </p>
          <form onSubmit={onSubmit} className="mt-8 space-y-5">
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <Button
              type="submit"
              disabled={busy}
              className="w-full bg-lime text-lime-foreground hover:bg-lime/90"
              size="lg"
            >
              {busy ? "Signing in..." : "Sign in"}
            </Button>
          </form>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Don't have an account?{" "}
            <Link to="/register" className="font-semibold text-foreground underline-offset-4 hover:underline">
              Sign up
            </Link>
          </p>
          <p className="mt-10 text-center text-xs text-muted-foreground">
            © {new Date().getFullYear()} Eventic.{" "}
            <Link to="/" className="underline">Privacy Policy</Link>
          </p>
        </div>
      </div>
      <AuthAside />
    </div>
  );
}

export function AuthAside() {
  return (
    <div className="relative hidden overflow-hidden gradient-hero p-10 lg:block">
      <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10" />
      <div className="absolute -bottom-32 -left-10 h-80 w-80 rounded-full bg-white/5" />
      <div className="relative flex h-full flex-col justify-center text-white">
        <h2 className="max-w-md text-4xl font-bold leading-tight">
          Start turning moments into memories.
        </h2>
        <p className="mt-4 max-w-md text-white/80">
          Join thousands of organizers and attendees using Eventic to power unforgettable
          experiences — from intimate seminars to stadium-scale concerts.
        </p>
        <div className="mt-10 grid grid-cols-2 gap-4">
          <Stat label="Events live" value="2,400+" />
          <Stat label="Tickets issued" value="180k" />
          <Stat label="Categories" value="5" />
          <Stat label="Cities" value="60+" />
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur">
      <p className="text-2xl font-bold">{value}</p>
      <p className="text-xs uppercase tracking-widest text-white/70">{label}</p>
    </div>
  );
}