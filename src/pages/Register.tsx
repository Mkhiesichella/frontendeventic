import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth, type Role } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { ApiError } from "@/lib/api";
import { AuthAside } from "./Login";

export default function Register() {
  const { register } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone_number: "",
    role: "user" as Role,
  });
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      const u = await register(form);
      toast.success(`Account created — welcome, ${u.name || u.email}`);
      nav(u.role === "user" ? "/" : "/dashboard", { replace: true });
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Register gagal");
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
          <h1 className="text-3xl font-bold tracking-tight">Create your account</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Free forever for attendees. Become an organizer to publish events.
          </p>
          <form onSubmit={onSubmit} className="mt-8 space-y-4">
            <Field id="name" label="Full name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} required />
            <Field id="email" label="Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} required />
            <Field id="phone" label="Phone number" value={form.phone_number} onChange={(v) => setForm({ ...form, phone_number: v })} />
            <Field id="password" label="Password" type="password" value={form.password} onChange={(v) => setForm({ ...form, password: v })} required />
            <div className="space-y-1.5">
              <Label>Account type</Label>
              <Select value={form.role} onValueChange={(v) => setForm({ ...form, role: v as Role })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="user">Attendee</SelectItem>
                  <SelectItem value="organizer">Organizer</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button type="submit" disabled={busy} className="w-full bg-lime text-lime-foreground hover:bg-lime/90" size="lg">
              {busy ? "Creating..." : "Create account"}
            </Button>
          </form>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link to="/login" className="font-semibold text-foreground underline-offset-4 hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
      <AuthAside />
    </div>
  );
}

function Field({
  id, label, value, onChange, type = "text", required,
}: {
  id: string; label: string; value: string; onChange: (v: string) => void; type?: string; required?: boolean;
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} type={type} required={required} value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}