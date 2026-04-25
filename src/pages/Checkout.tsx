import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { useEvent, useCreateTransaction, useCreateTicket } from "@/lib/queries";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/lib/auth";
import { toast } from "sonner";
import { ApiError } from "@/lib/api";

const PRICE = 150000;

export default function Checkout() {
  const { eventId } = useParams();
  const ev = useEvent(eventId);
  const { user } = useAuth();
  const nav = useNavigate();
  const tx = useCreateTransaction();
  const tk = useCreateTicket();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (user) {
      setName(user.name);
      setEmail(user.email);
    }
  }, [user]);

  async function pay(e: React.FormEvent) {
    e.preventDefault();
    if (!user || !ev.data) return;
    const ref = `REF-${Date.now()}-${Math.floor(Math.random() * 9999)}`;
    try {
      const t = await tx.mutateAsync({
        user_id: user.id,
        customer_number: `CUST-${user.id}`,
        amount: PRICE,
        reference_number: ref,
        notes: `Ticket for ${ev.data.title}`,
        status: "success",
      });
      await tk.mutateAsync({
        attendee_name: name,
        attendee_email: email,
        qr_code: `EVT-${ev.data.id}-TXN-${t.id}-${ref}`,
        checkin_status: false,
        price: PRICE,
        transaction_id: t.id,
        event_id: ev.data.id,
      });
      toast.success("Payment successful — ticket issued!");
      nav("/my-tickets", { replace: true });
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Checkout failed");
    }
  }

  if (!ev.data) {
    return <div className="mx-auto max-w-3xl px-4 py-10"><div className="h-64 animate-pulse rounded-2xl bg-muted" /></div>;
  }

  const busy = tx.isPending || tk.isPending;

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <Button asChild variant="ghost" size="sm" className="mb-4">
        <Link to={`/events/${ev.data.id}`}><ArrowLeft className="mr-2 h-4 w-4" /> Back</Link>
      </Button>
      <h1 className="text-3xl font-bold tracking-tight">Checkout</h1>
      <p className="mt-1 text-sm text-muted-foreground">Complete your booking for {ev.data.title}.</p>

      <div className="mt-6 grid gap-6 lg:grid-cols-5">
        <form onSubmit={pay} className="space-y-5 rounded-2xl bg-card p-6 shadow-card ring-1 ring-border/60 lg:col-span-3">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">Attendee details</h2>
          <div className="space-y-1.5">
            <Label htmlFor="aname">Full name</Label>
            <Input id="aname" required value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="aemail">Email</Label>
            <Input id="aemail" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <Button type="submit" disabled={busy} size="lg" className="w-full bg-lime text-lime-foreground hover:bg-lime/90">
            {busy ? "Processing..." : `Pay Rp ${PRICE.toLocaleString("id-ID")}`}
          </Button>
          <p className="flex items-center gap-2 text-xs text-muted-foreground">
            <ShieldCheck className="h-3.5 w-3.5" /> Simulated payment — no real charge.
          </p>
        </form>

        <aside className="rounded-2xl bg-primary p-6 text-primary-foreground shadow-elevated lg:col-span-2">
          <p className="text-xs uppercase tracking-widest text-lime">Order summary</p>
          <p className="mt-2 text-lg font-semibold">{ev.data.title}</p>
          <p className="text-sm text-primary-foreground/70">{ev.data.city}</p>
          <div className="mt-6 space-y-2 border-t border-white/10 pt-4 text-sm">
            <Row label="Ticket × 1" value={`Rp ${PRICE.toLocaleString("id-ID")}`} />
            <Row label="Service fee" value="Rp 0" />
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4">
            <span className="text-sm uppercase tracking-widest text-primary-foreground/70">Total</span>
            <span className="text-2xl font-bold text-lime">Rp {PRICE.toLocaleString("id-ID")}</span>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-primary-foreground/70">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}