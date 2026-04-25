# Eventic Frontend Plan

Event ticketing platform yang meniru design system DigiWallet (dark sidebar + lime accent + colorful gradient cards), terhubung ke backend Express Anda di `http://localhost:3000`.

## Design System

**Warna (HSL tokens di `index.css`):**
- Background app: `#f5f5f7` (off-white)
- Sidebar/topbar dark: `#0a0a14` 
- Accent CTA: **lime `#d4f54a`** dengan teks hitam
- Card gradients per kategori event:
  - Entertainment → purple→pink
  - Business → blue→cyan
  - Sport → orange→amber
  - Exhibitions → teal→emerald
  - Seminars → red→rose
- Hero banner promo: gradient `purple→fuchsia→pink`
- Badge status: lime (published), gray (draft), red (cancelled), blue (completed)

**Tipografi:** Inter (heading bold tight, body regular, label uppercase tracking-wide)

**Komponen kunci:** rounded-2xl cards, pill badges, dark sidebar dengan ikon, topbar tinggi 64px, table dengan row hover & action icons.

## Halaman yang Dibuat

**Public + Auth**
1. `/login` — split screen: form kiri (Welcome back, email, password, "Sign in" lime button), panel kanan dengan ilustrasi event + stats ("Loved by 10,000+ users")
2. `/register` — form name, email, password, phone_number, role select (user/organizer)
3. `/` — landing: hero gradient + browse events + kategori cards

**User flow** (role: `user`)
4. `/events` — grid semua event, filter by kategori (chip), search, sort by date
5. `/events/:id` — detail event (cover gradient sesuai kategori, info, organizer, tombol "Beli Tiket")
6. `/checkout/:eventId` — form attendee (name, email), summary harga, tombol "Bayar" → POST `/transactions` (status=success simulasi) lalu POST `/tickets`
7. `/my-tickets` — list tiket user dengan QR code preview, status check-in

**Organizer flow** (role: `organizer`)
8. `/dashboard` — layout dengan dark sidebar (Dashboard, Events Saya, Tiket Terjual, Profil) + topbar
9. `/dashboard/events` — table event milik organizer (DigiWallet "Manajemen Produk" style: ID, Title, Kategori badge berwarna, Tanggal, Kota, Status, Aksi)
10. `/dashboard/events/new` & `/dashboard/events/:id/edit` — form create/edit event
11. `/dashboard/tickets` — table tiket terjual untuk event organizer

**Admin flow** (role: `admin`) — sama dashboard, menu tambahan:
12. `/admin/users` — table users (kelola)
13. `/admin/categories` — CRUD kategori
14. `/admin/transactions` — semua transaksi

## Integrasi Backend

- Base URL via `VITE_API_URL` (default `http://localhost:3000`) di `.env`
- `src/lib/api.ts` — fetch wrapper otomatis attach `Authorization: Bearer <token>` dari localStorage
- `src/lib/auth.tsx` — AuthContext (login, register, logout, current user, role) menyimpan token + decoded user
- React Query untuk semua GET (`useEvents`, `useEvent`, `useCategories`, `useMyTickets`)
- Mutations untuk POST/PUT/DELETE dengan toast feedback
- Protected routes via `<RequireAuth>` & `<RequireRole role="organizer">` wrapper

**Endpoint mapping:**
| UI | Method | Endpoint |
|---|---|---|
| Register | POST | `/auth/register` |
| Login | POST | `/auth/login` |
| List events | GET | `/events` |
| Event detail | GET | `/events/:id` |
| Create event | POST | `/events` |
| Update event | PUT | `/events/:id` |
| List categories | GET | `/categories` |
| Filter by kategori | GET | `/categories/filter/:name` |
| Buat transaksi | POST | `/transactions` |
| Issue ticket | POST | `/tickets` |

## Struktur File

```text
src/
  lib/
    api.ts                    # fetch wrapper + token
    auth.tsx                  # AuthContext + hooks
    queries.ts                # react-query hooks
  components/
    layout/
      PublicLayout.tsx        # navbar + footer
      DashboardLayout.tsx     # sidebar + topbar
      AppSidebar.tsx          # dark sidebar (shadcn)
    events/
      EventCard.tsx           # gradient card per kategori
      CategoryChip.tsx
      EventForm.tsx
    ui/                       # (existing shadcn)
    RequireAuth.tsx
  pages/
    Landing.tsx
    Login.tsx
    Register.tsx
    Events.tsx
    EventDetail.tsx
    Checkout.tsx
    MyTickets.tsx
    dashboard/
      Overview.tsx
      MyEvents.tsx
      EventEditor.tsx
      SoldTickets.tsx
    admin/
      Users.tsx
      Categories.tsx
      Transactions.tsx
  App.tsx                     # routing + providers
  index.css                   # design tokens (lime, dark, gradients)
  tailwind.config.ts          # extend colors, fontFamily Inter
```

## Catatan Teknis

- Pakai **localStorage** untuk JWT (sederhana, sesuai backend Anda yang return `token` di response login)
- CORS: backend Anda harus allow `http://localhost:8080` (Lovable preview). Kalau belum, tambahkan `cors()` di Express
- QR code di tiket: pakai library `qrcode.react` untuk render dari field `qr_code` 
- Pembayaran = simulasi: tombol "Bayar" generate `reference_number` random + langsung POST status `success` (sesuai pola API Anda)
- Role dari JWT payload menentukan menu sidebar yang tampil
- Toast feedback pakai sonner (sudah ada)
- Form pakai react-hook-form + zod validation

Setelah Anda approve, saya akan mulai build dari design system → auth → public events → dashboard organizer → admin.
