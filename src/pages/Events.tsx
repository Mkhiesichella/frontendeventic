import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import EventCard from "@/components/events/EventCard";
import { useCategories, useEvents } from "@/lib/queries";

export default function Events() {
  const [params, setParams] = useSearchParams();
  const activeCat = params.get("category") || "";
  const [q, setQ] = useState("");
  const cats = useCategories();
  const events = useEvents();

  const filtered = useMemo(() => {
    let list = events.data || [];
    if (activeCat) {
      const cId = cats.data?.find((c) => c.name.toLowerCase() === activeCat.toLowerCase())?.id;
      list = list.filter((e) => (e.category?.name || "").toLowerCase() === activeCat.toLowerCase() || e.category_id === cId);
    }
    if (q.trim()) {
      const s = q.toLowerCase();
      list = list.filter(
        (e) =>
          e.title.toLowerCase().includes(s) ||
          (e.city || "").toLowerCase().includes(s) ||
          (e.description || "").toLowerCase().includes(s)
      );
    }
    return list;
  }, [events.data, cats.data, activeCat, q]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">All events</h1>
          <p className="text-sm text-muted-foreground">
            {filtered.length} event{filtered.length === 1 ? "" : "s"}{activeCat ? ` in ${activeCat}` : ""}
          </p>
        </div>
        <div className="relative w-full max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search events, cities..."
            className="pl-9"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        <Chip active={!activeCat} onClick={() => setParams({})}>All</Chip>
        {(cats.data || []).map((c) => (
          <Chip
            key={c.id}
            active={activeCat.toLowerCase() === c.name.toLowerCase()}
            onClick={() => setParams({ category: c.name })}
          >
            {c.name}
          </Chip>
        ))}
      </div>

      {events.isLoading ? (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-72 animate-pulse rounded-2xl bg-muted" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="mt-12 grid place-items-center rounded-2xl border border-dashed border-border bg-card p-16 text-center">
          <p className="text-sm font-medium">No events match your filter.</p>
          <p className="mt-1 text-xs text-muted-foreground">Try clearing search or pick another category.</p>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((e) => (
            <EventCard key={e.id} event={e} categories={cats.data} />
          ))}
        </div>
      )}
    </div>
  );
}

function Chip({
  active, onClick, children,
}: { active?: boolean; onClick?: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
        active
          ? "bg-primary text-primary-foreground"
          : "bg-card text-foreground/70 ring-1 ring-border hover:bg-muted"
      }`}
    >
      {children}
    </button>
  );
}