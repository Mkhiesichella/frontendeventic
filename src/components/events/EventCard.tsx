import { Link } from "react-router-dom";
import { CalendarDays, MapPin } from "lucide-react";
import type { EventItem, Category } from "@/lib/types";
import { categoryGradient, categoryKey } from "@/lib/categoryStyle";

function fmtDate(s?: string) {
  if (!s) return "";
  const d = new Date(s.replace(" ", "T"));
  if (isNaN(d.getTime())) return s;
  return d.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
}

export default function EventCard({
  event,
  categories,
}: {
  event: EventItem;
  categories?: Category[];
}) {
  const catName =
    event.category?.name ||
    categories?.find((c) => c.id === event.category_id)?.name ||
    "Event";
  const grad = categoryGradient[categoryKey(catName)];

  return (
    <Link
      to={`/events/${event.id}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl bg-card shadow-card ring-1 ring-border/60 transition hover:-translate-y-0.5 hover:shadow-elevated"
    >
      <div className={`relative h-40 ${grad}`}>
        <div className="absolute inset-0 bg-gradient-to-tr from-black/30 via-transparent to-white/10" />
        <span className="absolute left-4 top-4 rounded-full bg-white/20 px-3 py-1 text-xs font-medium uppercase tracking-wider text-white backdrop-blur">
          {catName}
        </span>
        <span className="absolute right-4 top-4 rounded-full bg-black/40 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest text-white">
          {event.status}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="line-clamp-2 text-base font-semibold leading-snug">
          {event.title}
        </h3>
        <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
          {event.description}
        </p>
        <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="h-3.5 w-3.5" /> {fmtDate(event.start_date)}
          </span>
          {event.city && (
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" /> {event.city}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}