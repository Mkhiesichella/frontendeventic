import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useCategories, useCreateEvent, useEvent, useUpdateEvent } from "@/lib/queries";
import { useAuth } from "@/lib/auth";
import { toast } from "sonner";
import { ApiError } from "@/lib/api";
import type { EventStatus } from "@/lib/types";

function toLocalInput(s?: string) {
  if (!s) return "";
  const d = new Date(s.replace(" ", "T"));
  if (isNaN(d.getTime())) return "";
  const off = d.getTimezoneOffset();
  return new Date(d.getTime() - off * 60000).toISOString().slice(0, 16);
}
function toServer(s: string) {
  if (!s) return "";
  return s.replace("T", " ") + ":00";
}

export default function EventEditor() {
  const { id } = useParams();
  const editing = id !== undefined;
  const ev = useEvent(editing ? id : undefined);
  const cats = useCategories();
  const create = useCreateEvent();
  const update = useUpdateEvent(Number(id));
  const { user } = useAuth();
  const nav = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    category_id: "",
    start_date: "",
    end_date: "",
    city: "",
    status: "draft" as EventStatus,
  });

  useEffect(() => {
    if (editing && ev.data) {
      setForm({
        title: ev.data.title,
        description: ev.data.description || "",
        category_id: String(ev.data.category_id ?? ""),
        start_date: toLocalInput(ev.data.start_date),
        end_date: toLocalInput(ev.data.end_date),
        city: ev.data.city || "",
        status: ev.data.status,
      });
    }
  }, [editing, ev.data]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const payload = {
      title: form.title,
      description: form.description,
      category_id: form.category_id ? Number(form.category_id) : null,
      start_date: toServer(form.start_date),
      end_date: toServer(form.end_date),
      city: form.city,
      status: form.status,
      organizer_id: user?.id ?? null,
    };
    try {
      if (editing) await update.mutateAsync(payload);
      else await create.mutateAsync(payload);
      toast.success(editing ? "Event updated" : "Event created");
      nav("/dashboard/events");
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Gagal simpan");
    }
  }

  const busy = create.isPending || update.isPending;

  return (
    <div className="mx-auto max-w-3xl">
      <Button asChild variant="ghost" size="sm" className="mb-4">
        <Link to="/dashboard/events"><ArrowLeft className="mr-2 h-4 w-4" /> Back</Link>
      </Button>
      <h1 className="text-2xl font-bold tracking-tight">{editing ? "Edit event" : "Create event"}</h1>

      <form onSubmit={submit} className="mt-6 space-y-5 rounded-2xl bg-card p-6 shadow-card ring-1 ring-border/60">
        <div className="space-y-1.5">
          <Label htmlFor="title">Title</Label>
          <Input id="title" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="desc">Description</Label>
          <Textarea id="desc" rows={4} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label>Category</Label>
            <Select value={form.category_id} onValueChange={(v) => setForm({ ...form, category_id: v })}>
              <SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger>
              <SelectContent>
                {(cats.data || []).map((c) => (
                  <SelectItem key={c.id} value={String(c.id)}>{c.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="city">City</Label>
            <Input id="city" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="sd">Start date</Label>
            <Input id="sd" type="datetime-local" required value={form.start_date} onChange={(e) => setForm({ ...form, start_date: e.target.value })} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="ed">End date</Label>
            <Input id="ed" type="datetime-local" required value={form.end_date} onChange={(e) => setForm({ ...form, end_date: e.target.value })} />
          </div>
          <div className="space-y-1.5 sm:col-span-2">
            <Label>Status</Label>
            <Select value={form.status} onValueChange={(v) => setForm({ ...form, status: v as EventStatus })}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="published">Published</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <Button asChild variant="outline" type="button"><Link to="/dashboard/events">Cancel</Link></Button>
          <Button type="submit" disabled={busy} className="bg-lime text-lime-foreground hover:bg-lime/90">
            {busy ? "Saving..." : editing ? "Save changes" : "Create event"}
          </Button>
        </div>
      </form>
    </div>
  );
}