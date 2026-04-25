import { CalendarDays, Ticket, Users, Wallet } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { useEvents, useTickets, useTransactions } from "@/lib/queries";

export default function Overview() {
  const { user } = useAuth();
  const ev = useEvents();
  const tk = useTickets();
  const tx = useTransactions();

  const myEvents = (ev.data || []).filter((e) => !user || user.role === "admin" || e.organizer_id === user.id);
  const totalRevenue = (tx.data || [])
    .filter((t) => t.status === "success")
    .reduce((s, t) => s + Number(t.amount), 0);

  return (
    <div className="space-y-8">
      {/* Hero promo */}
      <section className="relative overflow-hidden rounded-3xl gradient-hero p-8 text-white shadow-elevated">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10" />
        <div className="relative max-w-2xl">
          <span className="inline-flex rounded-full bg-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-widest">
            {user?.role === "admin" ? "Admin" : "Organizer"}
          </span>
          <h1 className="mt-4 text-3xl font-bold sm:text-4xl">Manage your events with ease.</h1>
          <p className="mt-2 text-white/80">Publish events, track sales, scan tickets at the door.</p>
        </div>
      </section>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat icon={CalendarDays} label="Events" value={String(myEvents.length)} grad="gradient-business" />
        <Stat icon={Ticket} label="Tickets sold" value={String((tk.data || []).length)} grad="gradient-entertainment" />
        <Stat icon={Wallet} label="Revenue" value={`Rp ${totalRevenue.toLocaleString("id-ID")}`} grad="gradient-sport" />
        <Stat icon={Users} label="Transactions" value={String((tx.data || []).length)} grad="gradient-exhibitions" />
      </div>
    </div>
  );
}

function Stat({
  icon: Icon, label, value, grad,
}: { icon: React.ComponentType<{ className?: string }>; label: string; value: string; grad: string }) {
  return (
    <div className={`relative overflow-hidden rounded-2xl p-5 text-white shadow-card ${grad}`}>
      <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-white/15" />
      <div className="relative">
        <Icon className="h-5 w-5 opacity-90" />
        <p className="mt-6 text-2xl font-bold">{value}</p>
        <p className="text-xs uppercase tracking-widest text-white/80">{label}</p>
      </div>
    </div>
  );
}