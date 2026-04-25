import { useTickets, useEvents } from "@/lib/queries";
import { useAuth } from "@/lib/auth";

export default function SoldTickets() {
  const tk = useTickets();
  const ev = useEvents();
  const { user } = useAuth();

  const myEventIds = new Set(
    (ev.data || [])
      .filter((e) => user?.role === "admin" || e.organizer_id === user?.id)
      .map((e) => e.id)
  );
  const rows = (tk.data || []).filter((t) => myEventIds.has(t.event_id));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Tickets Sold</h1>
        <p className="text-sm text-muted-foreground">{rows.length} ticket(s) issued for your events.</p>
      </div>

      <div className="overflow-hidden rounded-2xl bg-card shadow-card ring-1 ring-border/60">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-border text-sm">
            <thead className="bg-muted/50 text-left text-xs uppercase tracking-widest text-muted-foreground">
              <tr>
                <th className="px-6 py-3">ID</th>
                <th className="px-6 py-3">Attendee</th>
                <th className="px-6 py-3">Event</th>
                <th className="px-6 py-3">Price</th>
                <th className="px-6 py-3">Check-in</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rows.length === 0 ? (
                <tr><td colSpan={5} className="px-6 py-12 text-center text-muted-foreground">No tickets sold yet.</td></tr>
              ) : rows.map((t) => {
                const event = ev.data?.find((e) => e.id === t.event_id);
                return (
                  <tr key={t.id} className="hover:bg-muted/30">
                    <td className="px-6 py-3 font-mono text-xs">#{t.id}</td>
                    <td className="px-6 py-3"><div className="font-medium">{t.attendee_name}</div><div className="text-xs text-muted-foreground">{t.attendee_email}</div></td>
                    <td className="px-6 py-3">{event?.title || `#${t.event_id}`}</td>
                    <td className="px-6 py-3">Rp {Number(t.price).toLocaleString("id-ID")}</td>
                    <td className="px-6 py-3"><span className={`rounded-full px-2.5 py-1 text-xs font-medium ${t.checkin_status ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>{t.checkin_status ? "Yes" : "No"}</span></td>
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