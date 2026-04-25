export type Category = {
  id: number;
  name: string;
  description?: string;
  created_at?: string;
};

export type EventStatus = "draft" | "published" | "cancelled" | "completed";

export type EventItem = {
  id: number;
  title: string;
  description?: string;
  category_id: number | null;
  category?: Category | null;
  start_date: string;
  end_date: string;
  city?: string;
  status: EventStatus;
  organizer_id: number | null;
  created_at?: string;
};

export type Transaction = {
  id: number;
  user_id: number | null;
  customer_number?: string;
  amount: number | string;
  reference_number?: string;
  notes?: string;
  status: "pending" | "success" | "failed" | "refunded";
  created_at?: string;
};

export type Ticket = {
  id: number;
  attendee_name: string;
  attendee_email: string;
  qr_code?: string;
  checkin_status: boolean;
  price: number | string;
  transaction_id: number;
  event_id: number;
  event?: EventItem;
  created_at?: string;
};

export type UserRow = {
  id: number;
  name: string;
  email: string;
  phone_number?: string;
  balance?: number;
  role: "user" | "organizer" | "admin";
  created_at?: string;
};