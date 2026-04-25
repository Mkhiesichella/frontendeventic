import { useUsers } from "@/lib/queries";

export default function AdminUsers() {
  const q = useUsers();
  const rows = q.data || [];
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Users</h1>
        <p className="text-sm text-muted-foreground">{rows.length} registered user(s).</p>
      </div>
      <div className="overflow-hidden rounded-2xl bg-card shadow-card ring-1 ring-border/60">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-border text-sm">
            <thead className="bg-muted/50 text-left text-xs uppercase tracking-widest text-muted-foreground">
              <tr><th className="px-6 py-3">ID</th><th className="px-6 py-3">Name</th><th className="px-6 py-3">Email</th><th className="px-6 py-3">Phone</th><th className="px-6 py-3">Role</th></tr>
            </thead>
            <tbody className="divide-y divide-border">
              {q.isLoading && <tr><td colSpan={5} className="px-6 py-12 text-center text-muted-foreground">Loading…</td></tr>}
              {!q.isLoading && rows.length === 0 && <tr><td colSpan={5} className="px-6 py-12 text-center text-muted-foreground">No users (endpoint /users may not be implemented).</td></tr>}
              {rows.map((u) => (
                <tr key={u.id} className="hover:bg-muted/30">
                  <td className="px-6 py-3 font-mono text-xs">#{u.id}</td>
                  <td className="px-6 py-3 font-medium">{u.name}</td>
                  <td className="px-6 py-3">{u.email}</td>
                  <td className="px-6 py-3 text-muted-foreground">{u.phone_number || "—"}</td>
                  <td className="px-6 py-3"><span className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium capitalize">{u.role}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}