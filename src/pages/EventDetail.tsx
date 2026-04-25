import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, CalendarDays, MapPin, Tag, User } from "lucide-react";
import { useEvent, useCategories } from "@/lib/queries";
import { categoryGradient, categoryKey } from "@/lib/categoryStyle";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";

function fmt(s?: string) {
  if (!s) return "";
  const d = new Date(s.replace(" ", "T"));
  if (isNaN(d.getTime())) return s;
  return d.toLocaleString("id-ID", { dateStyle: "full", timeStyle: "short" });
}

export default function EventDetail() {
  const { id } = useParams();
  const ev = useEvent(id);
  const cats = useCategories();
  const { user } = useAuth();
  const nav = useNavigate();

  if (ev.isLoading) {
    return <div className="mx-auto max-w-5xl px-4 py-10"><div className="h-96 animate-pulse rounded-2xl bg-muted" /></div>;
  }
  if (!ev.data) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-16 text-center">
        <p className="text-lg font-semibold">Event not found</p>
        <Button asChild variant="outline" className="mt-4"><Link to="/events">Back to events</Link></Button>
      </div>
    );
  }
  const e = ev.data;
  const catName = e.category?.name || cats.data?.find((c) => c.id === e.category_id)?.name || "Event";
  const grad = categoryGradient[categoryKey(catName)];

  function buy() {
    if (!user) {
      nav("/login", { state: { from: `/checkout/${e.id}` } });
      return;
    }
    nav(`/checkout/${e.id}`);
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <Button asChild variant="ghost" size="sm" className="mb-4">
        <Link to="/events"><ArrowLeft className="mr-2 h-4 w-4" /> Back</Link>
      </Button>

      <div className={`relative h-64 overflow-hidden rounded-3xl ${grad} p-8 text-white shadow-elevated sm:h-80`}>
        <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/15" />
        <div className="absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-white/10" />
        <div className="relative flex h-full flex-col justify-end">
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-widest backdrop-blur">
            <Tag className="h-3.5 w-3.5" /> {catName}
          </span>
          <h1 className="mt-3 text-3xl font-bold sm:text-4xl">{e.title}</h1>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <h2 className="text-lg font-semibold">About this event</h2>
          <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
            {e.description || "No description provided."}
          </p>
        </div>
        <aside className="space-y-4">
          <div className="rounded-2xl bg-card p-5 shadow-card ring-1 ring-border/60">
            <Info icon={CalendarDays} label="Starts">{fmt(e.start_date)}</Info>
            <Info icon={CalendarDays} label="Ends">{fmt(e.end_date)}</Info>
            <Info icon={MapPin} label="City">{e.city || "—"}</Info>
            <Info icon={User} label="Organizer">#{e.organizer_id ?? "—"}</Info>
            <Info icon={Tag} label="Status">
              <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium capitalize">{e.status}</span>
            </Info>
          </div>
          <Button
            onClick={buy}
            disabled={e.status !== "published"}
            size="lg"
            className="w-full bg-lime text-lime-foreground hover:bg-lime/90"
          >
            {e.status === "published" ? "Buy Ticket" : "Tickets unavailable"}
          </Button>
        </aside>
      </div>
    </div>
  );
}

function Info({
  icon: Icon, label, children,
}: { icon: React.ComponentType<{ className?: string }>; label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3 border-b border-border/60 py-3 last:border-0 last:pb-0 first:pt-0">
      <Icon className="mt-0.5 h-4 w-4 text-muted-foreground" />
      <div className="flex-1">
        <p className="text-xs uppercase tracking-widest text-muted-foreground">{label}</p>
        <div className="mt-0.5 text-sm font-medium">{children}</div>
      </div>
    </div>
  );
}