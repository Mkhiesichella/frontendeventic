import { Link } from "react-router-dom";
import { Pencil, Plus, Search, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCategories, useDeleteEvent, useEvents } from "@/lib/queries";
import { useAuth } from "@/lib/auth";
import { categoryBadgeClass, categoryKey } from "@/lib/categoryStyle";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { ApiError } from "@/lib/api";

const STATUS_BADGE: Record<string, string> = {
  published: "bg-lime/30 text-primary",
  draft: "bg-muted text-muted-foreground",
  cancelled: "bg-rose-100 text-rose-700",
  completed: "bg-sky-100 text-sky-700",
};

export default function MyEvents() {
  const ev = useEvents();
  const cats = useCategories();
  const del = useDeleteEvent();
  const { user } = useAuth();
  const [q, setQ] = useState("");

  const rows = useMemo(() => {
    let list = ev.data || [];
    if (user?.role === "organizer") list = list.filter((e) => e.organizer_id === user.id);
    if (q.trim()) list = list.filter((e) => e.title.toLowerCase().includes(q.toLowerCase()));
    return list;
  }, [ev.data, user, q]);

  async function onDelete(id: number) {
    if (!confirm("Hapus event ini?")) return;
    try {
      await del.mutateAsync(id);
      toast.success("Event dihapus");
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Gagal hapus");
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Event Management</h1>
          <p className="text-sm text-muted-foreground">Kelola event Eventic Anda.</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search event..." className="pl-9" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          <Button asChild className="bg-lime text-lime-foreground hover:bg-lime/90">
            <Link to="/dashboard/events/new"><Plus className="mr-2 h-4 w-4" /> New Event</Link>
          </Button>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl bg-card shadow-card ring-1 ring-border/60">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-border text-sm">
            <thead className="bg-muted/50">
              <tr className="text-left text-xs uppercase tracking-widest text-muted-foreground">
                <Th>ID</Th><Th>Title</Th><Th>Category</Th><Th>City</Th><Th>Date</Th><Th>Status</Th><Th className="text-right">Actions</Th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rows.length === 0 ? (
                <tr><td colSpan={7} className="px-6 py-12 text-center text-muted-foreground">No events.</td></tr>
              ) : rows.map((e) => {
                const cat = e.category?.name || cats.data?.find((c) => c.id === e.category_id)?.name || "—";
                const cKey = categoryKey(cat);
                return (
                  <tr key={e.id} className="hover:bg-muted/30">
                    <Td className="font-mono text-xs">#{e.id}</Td>
                    <Td className="font-medium">{e.title}</Td>
                    <Td><span className={`rounded-full px-2.5 py-1 text-xs font-medium ${categoryBadgeClass[cKey]}`}>{cat}</span></Td>
                    <Td>{e.city || "—"}</Td>
                    <Td className="whitespace-nowrap text-muted-foreground">
                      {new Date(e.start_date.replace(" ", "T")).toLocaleDateString("id-ID")}
                    </Td>
                    <Td><span className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize ${STATUS_BADGE[e.status] || "bg-muted"}`}>{e.status}</span></Td>
                    <Td className="text-right">
                      <div className="inline-flex gap-1">
                        <Button asChild size="icon" variant="ghost"><Link to={`/dashboard/events/${e.id}/edit`}><Pencil className="h-4 w-4" /></Link></Button>
                        <Button size="icon" variant="ghost" onClick={() => onDelete(e.id)}><Trash2 className="h-4 w-4" /></Button>
                      </div>
                    </Td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function Th({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <th className={`px-6 py-3 ${className}`}>{children}</th>;
}
function Td({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <td className={`px-6 py-3 ${className}`}>{children}</td>;
}