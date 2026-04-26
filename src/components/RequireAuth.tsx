import { Navigate, useLocation } from "react-router-dom";
import { useAuth, type Role } from "@/lib/auth";
import { DEMO_MODE } from "@/lib/mockData";

export function RequireAuth({ children }: { children: React.ReactNode }) {
  if (DEMO_MODE) return <>{children}</>;
  const { user } = useAuth();
  const loc = useLocation();
  if (!user) return <Navigate to="/login" state={{ from: loc.pathname }} replace />;
  return <>{children}</>;
}

export function RequireRole({
  roles,
  children,
}: {
  roles: Role[];
  children: React.ReactNode;
}) {
  if (DEMO_MODE) return <>{children}</>;
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (!roles.includes(user.role)) return <Navigate to="/" replace />;
  return <>{children}</>;
}