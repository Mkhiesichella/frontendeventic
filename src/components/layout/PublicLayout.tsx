import { Link, NavLink, Outlet } from "react-router-dom";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { LayoutDashboard, LogOut, Ticket } from "lucide-react";

export default function PublicLayout() {
  const { user, logout } = useAuth();
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-lime font-black">
              E
            </span>
            <span className="text-lg font-bold tracking-tight">Eventic</span>
          </Link>
          <nav className="hidden items-center gap-1 md:flex">
            {[
              { to: "/", label: "Home", end: true },
              { to: "/events", label: "Events" },
            ].map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 text-sm font-medium transition ${
                    isActive ? "bg-primary text-primary-foreground" : "text-foreground/70 hover:text-foreground"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            {user && (
              <NavLink
                to="/my-tickets"
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 text-sm font-medium transition ${
                    isActive ? "bg-primary text-primary-foreground" : "text-foreground/70 hover:text-foreground"
                  }`
                }
              >
                My Tickets
              </NavLink>
            )}
          </nav>
          <div className="flex items-center gap-2">
            {user ? (
              <>
                {(user.role === "organizer" || user.role === "admin") && (
                  <Button asChild variant="outline" size="sm" className="hidden sm:inline-flex">
                    <Link to="/dashboard">
                      <LayoutDashboard className="mr-2 h-4 w-4" /> Dashboard
                    </Link>
                  </Button>
                )}
                <Button asChild size="sm" className="bg-lime text-lime-foreground hover:bg-lime/90">
                  <Link to="/my-tickets">
                    <Ticket className="mr-2 h-4 w-4" /> {user.name?.split(" ")[0] || "Akun"}
                  </Link>
                </Button>
                <Button variant="ghost" size="icon" onClick={logout} aria-label="Logout">
                  <LogOut className="h-4 w-4" />
                </Button>
              </>
            ) : (
              <>
                <Button asChild variant="ghost" size="sm">
                  <Link to="/login">Sign in</Link>
                </Button>
                <Button asChild size="sm" className="bg-lime text-lime-foreground hover:bg-lime/90">
                  <Link to="/register">Get started</Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </header>
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t border-border/60 bg-primary text-primary-foreground/80">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-8 sm:flex-row">
          <p className="text-sm">© {new Date().getFullYear()} Eventic. All rights reserved.</p>
          <p className="text-xs uppercase tracking-widest text-lime">Discover · Book · Attend</p>
        </div>
      </footer>
    </div>
  );
}