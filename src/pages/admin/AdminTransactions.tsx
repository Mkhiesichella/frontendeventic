import { useTransactions } from "@/lib/queries";

const STATUS: Record<string, string> = {
  success: "bg-emerald-100 text-emerald-700",
  pending: "bg-amber-100 text-amber-700",
  failed: "bg-rose-100 text-rose-700",
  refunded: "bg-sky-100 text-sky-700",
};

export default function AdminTransactions() {
  const q = useTransactions();
  const rows = q.data || [];
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Transactions</h1>
        <p className="text-sm text-muted-foreground">{rows.length} transaction(s).</p>
      </div>
      <div className="overflow-hidden rounded-2xl bg-card shadow-card ring-1 ring-border/60">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-border text-sm">
            <thead className="bg-muted/50 text-left text-xs uppercase tracking-widest text-muted-foreground">
              <tr><th className="px-6 py-3">Reference</th><th className="px-6 py-3">User</th><th className="px-6 py-3">Amount</th><th className="px-6 py-3">Status</th><th className="px-6 py-3">Notes</th></tr>
            </thead>
            <tbody className="divide-y divide-border">
              {q.isLoading && <tr><td colSpan={5} className="px-6 py-12 text-center text-muted-foreground">Loading…</td></tr>}
              {!q.isLoading && rows.length === 0 && <tr><td colSpan={5} className="px-6 py-12 text-center text-muted-foreground">No transactions.</td></tr>}
              {rows.map((t) => (
                <tr key={t.id} className="hover:bg-muted/30">
                  <td className="px-6 py-3 font-mono text-xs">{t.reference_number || `#${t.id}`}</td>
                  <td className="px-6 py-3">User #{t.user_id ?? "—"}</td>
                  <td className="px-6 py-3 font-semibold">Rp {Number(t.amount).toLocaleString("id-ID")}</td>
                  <td className="px-6 py-3"><span className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize ${STATUS[t.status] || "bg-muted"}`}>{t.status}</span></td>
                  <td className="px-6 py-3 text-muted-foreground">{t.notes || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}