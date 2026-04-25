import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "./api";
import type { Category, EventItem, Ticket, Transaction, UserRow } from "./types";

function unwrap<T>(res: unknown): T {
  // Backends sometimes return { data: [...] } or the array directly
  if (res && typeof res === "object" && "data" in (res as Record<string, unknown>)) {
    return (res as { data: T }).data;
  }
  return res as T;
}

export function useCategories() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: async () => unwrap<Category[]>(await api("/categories", { auth: false })),
  });
}

export function useEvents() {
  return useQuery({
    queryKey: ["events"],
    queryFn: async () => unwrap<EventItem[]>(await api("/events", { auth: false })),
  });
}

export function useEvent(id: number | string | undefined) {
  return useQuery({
    queryKey: ["event", id],
    enabled: id !== undefined && id !== "",
    queryFn: async () => unwrap<EventItem>(await api(`/events/${id}`, { auth: false })),
  });
}

export function useEventsByCategory(name?: string) {
  return useQuery({
    queryKey: ["events-by-category", name],
    enabled: !!name,
    queryFn: async () =>
      unwrap<EventItem[]>(await api(`/categories/filter/${encodeURIComponent(name!)}`, { auth: false })),
  });
}

export function useCreateEvent() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: Partial<EventItem>) => api<EventItem>("/events", { method: "POST", body }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["events"] }),
  });
}
export function useUpdateEvent(id: number) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: Partial<EventItem>) => api<EventItem>(`/events/${id}`, { method: "PUT", body }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["events"] });
      qc.invalidateQueries({ queryKey: ["event", id] });
    },
  });
}
export function useDeleteEvent() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => api(`/events/${id}`, { method: "DELETE" }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["events"] }),
  });
}

export function useCreateCategory() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: { name: string; description?: string }) =>
      api<Category>("/categories", { method: "POST", body }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["categories"] }),
  });
}
export function useDeleteCategory() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => api(`/categories/${id}`, { method: "DELETE" }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["categories"] }),
  });
}

export function useCreateTransaction() {
  return useMutation({
    mutationFn: (body: Partial<Transaction>) =>
      api<Transaction>("/transactions", { method: "POST", body }),
  });
}
export function useCreateTicket() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: Partial<Ticket>) => api<Ticket>("/tickets", { method: "POST", body }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["tickets"] }),
  });
}

export function useTickets() {
  return useQuery({
    queryKey: ["tickets"],
    queryFn: async () => unwrap<Ticket[]>(await api("/tickets")),
  });
}

export function useTransactions() {
  return useQuery({
    queryKey: ["transactions"],
    queryFn: async () => unwrap<Transaction[]>(await api("/transactions")),
  });
}

export function useUsers() {
  return useQuery({
    queryKey: ["users"],
    queryFn: async () => unwrap<UserRow[]>(await api("/users")),
  });
}