import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Ticket } from "lucide-react";
import { Button } from "@/components/ui/button";
import EventCard from "@/components/events/EventCard";
import CategoryCard from "@/components/events/CategoryCard";
import { useCategories, useEvents } from "@/lib/queries";

export default function Landing() {
  const cats = useCategories();
  const events = useEvents();
  const featured = (events.data || []).slice(0, 6);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl gradient-hero p-8 text-white shadow-elevated sm:p-12">
        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10" />
        <div className="absolute -bottom-24 right-20 h-72 w-72 rounded-full bg-white/5" />
        <div className="relative max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-widest backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" /> Promo
          </span>
          <h1 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl">
            Find, book & attend events that move you.
          </h1>
          <p className="mt-4 max-w-xl text-base text-white/80 sm:text-lg">
            Concerts, conferences, sports, exhibitions, seminars — all in one place.
            Buy tickets in seconds with QR check-in.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild size="lg" className="bg-lime text-lime-foreground hover:bg-lime/90">
              <Link to="/events">
                Browse Events <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/30 bg-white/10 text-white hover:bg-white/20"
            >
              <Link to="/register">Become an organizer</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mt-12">
        <div className="mb-5 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Browse by category</h2>
            <p className="text-sm text-muted-foreground">Pick a category to start exploring.</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {(cats.data || []).slice(0, 5).map((c) => (
            <CategoryCard key={c.id} name={c.name} description={c.description} />
          ))}
          {cats.isLoading &&
            Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-40 animate-pulse rounded-2xl bg-muted" />
            ))}
        </div>
      </section>

      {/* Featured */}
      <section className="mt-14">
        <div className="mb-5 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Featured events</h2>
            <p className="text-sm text-muted-foreground">Hand-picked happenings near you.</p>
          </div>
          <Button asChild variant="ghost" size="sm">
            <Link to="/events">View all <ArrowRight className="ml-1 h-4 w-4" /></Link>
          </Button>
        </div>
        {events.isLoading ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-72 animate-pulse rounded-2xl bg-muted" />
            ))}
          </div>
        ) : featured.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((e) => (
              <EventCard key={e.id} event={e} categories={cats.data} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="grid place-items-center rounded-2xl border border-dashed border-border bg-card p-12 text-center">
      <div className="grid h-12 w-12 place-items-center rounded-2xl bg-muted">
        <Ticket className="h-6 w-6 text-muted-foreground" />
      </div>
      <p className="mt-4 text-sm font-medium">No events yet</p>
      <p className="mt-1 text-xs text-muted-foreground">
        Connect your backend at <code className="rounded bg-muted px-1">localhost:3000</code> or
        create the first event from the dashboard.
      </p>
    </div>
  );
}