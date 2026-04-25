import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useCategories, useCreateCategory, useDeleteCategory } from "@/lib/queries";
import { categoryBadgeClass, categoryKey } from "@/lib/categoryStyle";
import { toast } from "sonner";
import { ApiError } from "@/lib/api";

export default function AdminCategories() {
  const cats = useCategories();
  const create = useCreateCategory();
  const del = useDeleteCategory();
  const [form, setForm] = useState({ name: "", description: "" });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    try {
      await create.mutateAsync(form);
      toast.success("Category created");
      setForm({ name: "", description: "" });
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Failed");
    }
  }
  async function onDelete(id: number) {
    if (!confirm("Delete category?")) return;
    try {
      await del.mutateAsync(id);
      toast.success("Deleted");
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Failed");
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <h1 className="text-2xl font-bold tracking-tight">Categories</h1>
        <p className="text-sm text-muted-foreground">{cats.data?.length || 0} categories.</p>
        <div className="mt-4 space-y-3">
          {(cats.data || []).map((c) => (
            <div key={c.id} className="flex items-center justify-between rounded-2xl bg-card p-4 shadow-card ring-1 ring-border/60">
              <div className="flex items-center gap-3">
                <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${categoryBadgeClass[categoryKey(c.name)]}`}>{c.name}</span>
                <p className="text-sm text-muted-foreground">{c.description}</p>
              </div>
              <Button size="icon" variant="ghost" onClick={() => onDelete(c.id)}><Trash2 className="h-4 w-4" /></Button>
            </div>
          ))}
        </div>
      </div>
      <form onSubmit={submit} className="space-y-4 rounded-2xl bg-card p-6 shadow-card ring-1 ring-border/60">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">New category</h2>
        <div className="space-y-1.5"><Label>Name</Label><Input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
        <div className="space-y-1.5"><Label>Description</Label><Textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
        <Button type="submit" disabled={create.isPending} className="w-full bg-lime text-lime-foreground hover:bg-lime/90">
          <Plus className="mr-2 h-4 w-4" /> {create.isPending ? "Saving..." : "Add category"}
        </Button>
      </form>
    </div>
  );
}