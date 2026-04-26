import type { Category, EventItem, Ticket, Transaction, UserRow } from "./types";

export const DEMO_MODE = import.meta.env.VITE_DEMO_MODE === "true";

export const mockCategories: Category[] = [
  { id: 1, name: "Entertainment", description: "Concerts, festivals, shows" },
  { id: 2, name: "Business", description: "Conferences & networking" },
  { id: 3, name: "Sport", description: "Tournaments & matches" },
  { id: 4, name: "Exhibitions", description: "Art & tech expos" },
  { id: 5, name: "Seminars", description: "Talks & workshops" },
];

export const mockEvents: EventItem[] = [
  {
    id: 1,
    title: "Neon Skyline Music Festival",
    description:
      "A two-night open-air festival featuring 20+ artists across three stages. Food trucks, art installations, and surprise guests.",
    category_id: 1,
    category: mockCategories[0],
    start_date: "2026-05-12 18:00:00",
    end_date: "2026-05-13 23:30:00",
    city: "Jakarta",
    status: "published",
    organizer_id: 1,
  },
  {
    id: 2,
    title: "Asia Startup Summit 2026",
    description:
      "Founders, VCs and operators converge for two days of keynotes, workshops, and 1:1 matchmaking.",
    category_id: 2,
    category: mockCategories[1],
    start_date: "2026-06-04 09:00:00",
    end_date: "2026-06-05 18:00:00",
    city: "Bandung",
    status: "published",
    organizer_id: 1,
  },
  {
    id: 3,
    title: "Bali Trail Marathon",
    description:
      "21K & 42K trail run through the Ubud highlands. Includes finisher medal and recovery zone.",
    category_id: 3,
    category: mockCategories[2],
    start_date: "2026-07-20 05:30:00",
    end_date: "2026-07-20 13:00:00",
    city: "Bali",
    status: "published",
    organizer_id: 2,
  },
  {
    id: 4,
    title: "Future of AI Expo",
    description:
      "Hands-on demos from 80+ exhibitors. Robotics, generative AI, and frontier hardware.",
    category_id: 4,
    category: mockCategories[3],
    start_date: "2026-08-15 10:00:00",
    end_date: "2026-08-17 19:00:00",
    city: "Surabaya",
    status: "published",
    organizer_id: 1,
  },
  {
    id: 5,
    title: "Design Leadership Seminar",
    description:
      "A focused half-day seminar with case studies from leading product design teams.",
    category_id: 5,
    category: mockCategories[4],
    start_date: "2026-05-28 13:00:00",
    end_date: "2026-05-28 18:00:00",
    city: "Yogyakarta",
    status: "published",
    organizer_id: 1,
  },
  {
    id: 6,
    title: "Indie Game Showcase",
    description: "Play 30+ unreleased indie titles and meet the developers.",
    category_id: 1,
    category: mockCategories[0],
    start_date: "2026-09-02 11:00:00",
    end_date: "2026-09-03 21:00:00",
    city: "Jakarta",
    status: "draft",
    organizer_id: 1,
  },
];

export const mockTransactions: Transaction[] = [
  {
    id: 101,
    user_id: 1,
    customer_number: "CUST-1",
    amount: 150000,
    reference_number: "REF-2026-0001",
    notes: "Ticket for Neon Skyline Music Festival",
    status: "success",
  },
  {
    id: 102,
    user_id: 1,
    customer_number: "CUST-1",
    amount: 150000,
    reference_number: "REF-2026-0002",
    notes: "Ticket for Asia Startup Summit 2026",
    status: "success",
  },
  {
    id: 103,
    user_id: 2,
    customer_number: "CUST-2",
    amount: 150000,
    reference_number: "REF-2026-0003",
    notes: "Ticket for Bali Trail Marathon",
    status: "pending",
  },
];

export const mockTickets: Ticket[] = [
  {
    id: 5001,
    attendee_name: "Demo Admin",
    attendee_email: "demo@eventic.id",
    qr_code: "EVT-1-TXN-101-REF-2026-0001",
    checkin_status: false,
    price: 150000,
    transaction_id: 101,
    event_id: 1,
  },
  {
    id: 5002,
    attendee_name: "Demo Admin",
    attendee_email: "demo@eventic.id",
    qr_code: "EVT-2-TXN-102-REF-2026-0002",
    checkin_status: true,
    price: 150000,
    transaction_id: 102,
    event_id: 2,
  },
  {
    id: 5003,
    attendee_name: "Sasha Rinjani",
    attendee_email: "sasha@example.com",
    qr_code: "EVT-3-TXN-103-REF-2026-0003",
    checkin_status: false,
    price: 150000,
    transaction_id: 103,
    event_id: 3,
  },
];

export const mockUsers: UserRow[] = [
  {
    id: 1,
    name: "Demo Admin",
    email: "demo@eventic.id",
    phone_number: "081234567890",
    role: "admin",
    balance: 500000,
  },
  {
    id: 2,
    name: "Rian Pratama",
    email: "rian@example.com",
    phone_number: "081298765432",
    role: "organizer",
    balance: 250000,
  },
  {
    id: 3,
    name: "Sasha Rinjani",
    email: "sasha@example.com",
    phone_number: "081200001111",
    role: "user",
    balance: 100000,
  },
];

export const DEMO_USER = {
  id: 1,
  name: "Demo Admin",
  email: "demo@eventic.id",
  phone_number: "081234567890",
  role: "admin" as const,
  balance: 500000,
};