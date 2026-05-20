import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { useTickets, useEvents, useUpdateTicket } from "@/lib/queries";
import { useAuth } from "@/lib/auth";
import { categoryGradient, categoryKey } from "@/lib/categoryStyle";
import { CalendarDays, MapPin, Ticket as TicketIcon } from "lucide-react";

export default function MyTickets() {
  const { user } = useAuth();
  const tk = useTickets();
  const ev = useEvents();
  const updateTicket = useUpdateTicket();

  const [editingId, setEditingId] = useState<number | null>(null);
  const [inputVal, setInputVal] = useState("");
  const [error, setError] = useState("");

  const tickets = (tk.data || []).filter(
    (t) => !user || t.attendee_email === user.email
  );

  const handleCheckin = async (id: number) => {
    if (inputVal.trim().toLowerCase() !== "already check in") {
      setError('Ketik "already check in" untuk konfirmasi');
      return;
    }
    await updateTicket.mutateAsync({ id, checkin_status: true });
    setEditingId(null);
    setInputVal("");
    setError("");
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight">My tickets</h1>
      <p className="text-sm text-muted-foreground">{tickets.length} ticket(s) on your account.</p>

      {tk.isLoading ? (
        <div className="mt-6 space-y-4">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="h-40 animate-pulse rounded-2xl bg-muted" />
          ))}
        </div>
      ) : tickets.length === 0 ? (
        <div className="mt-12 grid place-items-center rounded-2xl border border-dashed border-border bg-card p-16 text-center">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-muted">
            <TicketIcon className="h-6 w-6 text-muted-foreground" />
          </div>
          <p className="mt-4 text-sm font-medium">No tickets yet</p>
          <p className="mt-1 text-xs text-muted-foreground">Browse events and book your first one.</p>
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {tickets.map((t) => {
            const event = ev.data?.find((e) => e.id === t.event_id);
            const grad = categoryGradient[categoryKey(event?.category?.name)];
            return (
              <div
                key={t.id}
                className="grid overflow-hidden rounded-2xl bg-card shadow-card ring-1 ring-border/60 sm:grid-cols-[1fr_220px]"
              >
                <div className="flex flex-col p-6">
                  <span className={`inline-flex w-fit rounded-full px-3 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-white ${grad}`}>
                    {event?.category?.name || "Event"}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold">{event?.title || `Event #${t.event_id}`}</h3>
                  <p className="text-sm text-muted-foreground">{t.attendee_name} · {t.attendee_email}</p>
                  <div className="mt-4 flex flex-wrap gap-4 text-xs text-muted-foreground">
                    {event?.start_date && (
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays className="h-3.5 w-3.5" /> {new Date(event.start_date.replace(" ", "T")).toLocaleString("id-ID")}
                      </span>
                    )}
                    {event?.city && (
                      <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> {event.city}</span>
                    )}
                  </div>
                  <div className="mt-auto flex items-center justify-between pt-4 text-sm">
                    <span className="font-semibold">Rp {Number(t.price).toLocaleString("id-ID")}</span>
                    <div className="flex items-center gap-2">
                      <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${t.checkin_status ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>
                        {t.checkin_status ? "Checked in" : "Not checked in"}
                      </span>
                      {!t.checkin_status && (
                        <button
                          onClick={() => { setEditingId(t.id); setInputVal(""); setError(""); }}
                          className="rounded-full border border-border px-2.5 py-1 text-xs font-medium hover:bg-muted transition-colors"
                        >
                          Check in
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Check in confirmation form */}
                  {editingId === t.id && (
                    <div className="mt-4 rounded-xl border border-border bg-muted/40 p-4">
                      <p className="mb-2 text-xs text-muted-foreground">
                        Ketik <span className="font-mono font-semibold text-foreground">already check in</span> untuk konfirmasi
                      </p>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={inputVal}
                          onChange={(e) => setInputVal(e.target.value)}
                          placeholder="already check in"
                          className="flex-1 rounded-lg border border-border bg-background px-3 py-1.5 text-sm outline-none focus:ring-2 focus:ring-primary"
                        />
                        <button
                          onClick={() => handleCheckin(t.id)}
                          disabled={updateTicket.isPending}
                          className="rounded-lg bg-emerald-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-50 transition-colors"
                        >
                          {updateTicket.isPending ? "..." : "Konfirmasi"}
                        </button>
                        <button
                          onClick={() => { setEditingId(null); setError(""); }}
                          className="rounded-lg border border-border px-3 py-1.5 text-xs hover:bg-muted transition-colors"
                        >
                          Batal
                        </button>
                      </div>
                      {error && <p className="mt-1.5 text-xs text-red-500">{error}</p>}
                    </div>
                  )}
                </div>
                <div className="grid place-items-center border-t border-dashed border-border bg-muted/40 p-6 sm:border-l sm:border-t-0">
                  <div className="rounded-xl bg-white p-3">
                    <QRCodeSVG value={t.qr_code || `TICKET-${t.id}`} size={140} />
                  </div>
                  <p className="mt-2 font-mono text-[10px] text-muted-foreground">#{t.id}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
