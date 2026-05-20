import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "./api";
import type { Category, EventItem, Ticket, Transaction, UserRow } from "./types";
import {
  DEMO_MODE,
  mockCategories,
  mockEvents,
  mockTickets,
  mockTransactions,
  mockUsers,
} from "./mockData";

const delay = <T,>(value: T, ms = 150): Promise<T> =>
  new Promise((res) => setTimeout(() => res(value), ms));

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
    queryFn: async () => {
      if (DEMO_MODE) return delay(mockCategories);
      return unwrap<Category[]>(await api("/categories", { auth: false }));
    },
  });
}

export function useEvents() {
  return useQuery({
    queryKey: ["events"],
    queryFn: async () => {
      if (DEMO_MODE) return delay(mockEvents);
      return unwrap<EventItem[]>(await api("/events", { auth: false }));
    },
  });
}

export function useEvent(id: number | string | undefined) {
  return useQuery({
    queryKey: ["event", id],
    enabled: id !== undefined && id !== "",
    queryFn: async () => {
      if (DEMO_MODE) {
        const found = mockEvents.find((e) => String(e.id) === String(id));
        return delay(found ?? mockEvents[0]);
      }
      return unwrap<EventItem>(await api(`/events/${id}`, { auth: false }));
    },
  });
}

export function useEventsByCategory(name?: string) {
  return useQuery({
    queryKey: ["events-by-category", name],
    enabled: !!name,
    queryFn: async () => {
      if (DEMO_MODE) {
        return delay(
          mockEvents.filter(
            (e) => (e.category?.name || "").toLowerCase() === (name || "").toLowerCase()
          )
        );
      }
      return unwrap<EventItem[]>(
        await api(`/categories/filter/${encodeURIComponent(name!)}`, { auth: false })
      );
    },
  });
}

export function useCreateEvent() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: Partial<EventItem>) => {
      if (DEMO_MODE) return delay({ id: Date.now(), ...body } as EventItem);
      return api<EventItem>("/events", { method: "POST", body });
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["events"] }),
  });
}
export function useUpdateEvent(id: number) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: Partial<EventItem>) => {
      if (DEMO_MODE) return delay({ id, ...body } as EventItem);
      return api<EventItem>(`/events/${id}`, { method: "PUT", body });
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["events"] });
      qc.invalidateQueries({ queryKey: ["event", id] });
    },
  });
}
export function useDeleteEvent() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => {
      if (DEMO_MODE) return delay({ id });
      return api(`/events/${id}`, { method: "DELETE" });
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["events"] }),
  });
}

export function useCreateCategory() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: { name: string; description?: string }) => {
      if (DEMO_MODE) return delay({ id: Date.now(), ...body } as Category);
      return api<Category>("/categories", { method: "POST", body });
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["categories"] }),
  });
}
export function useDeleteCategory() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => {
      if (DEMO_MODE) return delay({ id });
      return api(`/categories/${id}`, { method: "DELETE" });
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["categories"] }),
  });
}

export function useCreateTransaction() {
  return useMutation({
    mutationFn: (body: Partial<Transaction>) => {
      if (DEMO_MODE) return delay({ id: Date.now(), status: "success", ...body } as Transaction);
      return api<Transaction>("/transactions", { method: "POST", body });
    },
  });
}
export function useCreateTicket() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: Partial<Ticket>) => {
      if (DEMO_MODE) return delay({ id: Date.now(), ...body } as Ticket);
      return api<Ticket>("/tickets", { method: "POST", body });
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["tickets"] }),
  });
}

export function useTickets() {
  return useQuery({
    queryKey: ["tickets"],
    queryFn: async () => {
      if (DEMO_MODE) return delay(mockTickets);
      return unwrap<Ticket[]>(await api("/tickets"));
    },
  });
}

export function useTransactions() {
  return useQuery({
    queryKey: ["transactions"],
    queryFn: async () => {
      if (DEMO_MODE) return delay(mockTransactions);
      return unwrap<Transaction[]>(await api("/transactions"));
    },
  });
}

export function useUsers() {
  return useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      if (DEMO_MODE) return delay(mockUsers);
      return unwrap<UserRow[]>(await api("/users"));
    },
  });
}

export function useUpdateTicket() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...body }: Partial<Ticket> & { id: number }) => {
      if (DEMO_MODE) return delay({ id, ...body } as Ticket);
      return api<Ticket>(`/tickets/${id}`, { method: "PUT", body });
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["tickets"] }),
  });
}