import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "./pages/NotFound.tsx";
import { AuthProvider } from "@/lib/auth";
import PublicLayout from "@/components/layout/PublicLayout";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { RequireAuth, RequireRole } from "@/components/RequireAuth";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Events from "./pages/Events";
import EventDetail from "./pages/EventDetail";
import Checkout from "./pages/Checkout";
import MyTickets from "./pages/MyTickets";
import Overview from "./pages/dashboard/Overview";
import MyEvents from "./pages/dashboard/MyEvents";
import EventEditor from "./pages/dashboard/EventEditor";
import SoldTickets from "./pages/dashboard/SoldTickets";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminCategories from "./pages/admin/AdminCategories";
import AdminTransactions from "./pages/admin/AdminTransactions";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Auth (no layout) */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Public site */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<Landing />} />
              <Route path="/events" element={<Events />} />
              <Route path="/events/:id" element={<EventDetail />} />
              <Route
                path="/checkout/:eventId"
                element={<RequireAuth><Checkout /></RequireAuth>}
              />
              <Route
                path="/my-tickets"
                element={<RequireAuth><MyTickets /></RequireAuth>}
              />
            </Route>

            {/* Dashboard (organizer + admin) */}
            <Route
              element={
                <RequireRole roles={["organizer", "admin"]}>
                  <DashboardLayout />
                </RequireRole>
              }
            >
              <Route path="/dashboard" element={<Overview />} />
              <Route path="/dashboard/events" element={<MyEvents />} />
              <Route path="/dashboard/events/new" element={<EventEditor />} />
              <Route path="/dashboard/events/:id/edit" element={<EventEditor />} />
              <Route path="/dashboard/tickets" element={<SoldTickets />} />
              <Route path="/admin/users" element={<RequireRole roles={["admin"]}><AdminUsers /></RequireRole>} />
              <Route path="/admin/categories" element={<RequireRole roles={["admin"]}><AdminCategories /></RequireRole>} />
              <Route path="/admin/transactions" element={<RequireRole roles={["admin"]}><AdminTransactions /></RequireRole>} />
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
