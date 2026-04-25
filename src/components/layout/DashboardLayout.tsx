import { Link, NavLink, Outlet } from "react-router-dom";
import {
  LayoutDashboard,
  CalendarDays,
  TicketCheck,
  Users,
  FolderTree,
  Receipt,
  LogOut,
  Plus,
} from "lucide-react";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";

type Item = { to: string; label: string; icon: React.ComponentType<{ className?: string }>; end?: boolean };

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const isAdmin = user?.role === "admin";

  const items: Item[] = [
    { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard, end: true },
    { to: "/dashboard/events", label: "Events", icon: CalendarDays },
    { to: "/dashboard/tickets", label: "Tickets Sold", icon: TicketCheck },
  ];
  const adminItems: Item[] = [
    { to: "/admin/users", label: "Users", icon: Users },
    { to: "/admin/categories", label: "Categories", icon: FolderTree },
    { to: "/admin/transactions", label: "Transactions", icon: Receipt },
  ];

  return (
    <div className="flex min-h-screen w-full bg-background">
      <aside className="hidden w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground md:flex">
        <div className="flex h-16 items-center gap-2 border-b border-sidebar-border px-5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-lime text-lime-foreground font-black">
            E
          </span>
          <span className="text-base font-bold tracking-tight text-white">Eventic</span>
        </div>
        <nav className="flex-1 space-y-1 px-3 py-5">
          <SidebarSection title="Workspace" items={items} />
          {isAdmin && <SidebarSection title="Admin" items={adminItems} />}
        </nav>
        <div className="border-t border-sidebar-border p-3">
          <div className="flex items-center gap-3 rounded-lg px-2 py-2">
            <div className="grid h-9 w-9 place-items-center rounded-full bg-lime text-lime-foreground text-sm font-bold">
              {(user?.name || "U").slice(0, 1).toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-white">{user?.name}</p>
              <p className="truncate text-xs text-sidebar-foreground">{user?.email}</p>
            </div>
            <button
              onClick={logout}
              className="rounded-md p-1.5 text-sidebar-foreground hover:bg-sidebar-accent hover:text-white"
              aria-label="Logout"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-background/80 px-4 backdrop-blur sm:px-8">
          <div>
            <p className="text-xs uppercase tracking-widest text-muted-foreground">
              {isAdmin ? "Admin Console" : "Organizer"}
            </p>
            <p className="text-sm font-semibold">Welcome back, {user?.name?.split(" ")[0]}</p>
          </div>
          <div className="flex items-center gap-3">
            <Button asChild variant="outline" size="sm" className="hidden sm:inline-flex">
              <Link to="/">View site</Link>
            </Button>
            <Button asChild size="sm" className="bg-lime text-lime-foreground hover:bg-lime/90">
              <Link to="/dashboard/events/new">
                <Plus className="mr-2 h-4 w-4" /> New Event
              </Link>
            </Button>
          </div>
        </header>
        <main className="flex-1 px-4 py-6 sm:px-8 sm:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

function SidebarSection({ title, items }: { title: string; items: Item[] }) {
  return (
    <div className="mb-4">
      <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-widest text-sidebar-foreground/60">
        {title}
      </p>
      <ul className="space-y-1">
        {items.map((it) => (
          <li key={it.to}>
            <NavLink
              to={it.to}
              end={it.end}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition ${
                  isActive
                    ? "bg-lime text-lime-foreground"
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-white"
                }`
              }
            >
              <it.icon className="h-4 w-4" />
              <span>{it.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
}