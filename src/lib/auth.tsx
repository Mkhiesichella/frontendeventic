import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { api, getToken, setToken } from "./api";
import { DEMO_MODE, DEMO_USER } from "./mockData";

export type Role = "user" | "organizer" | "admin";

export type AuthUser = {
  id: number;
  name: string;
  email: string;
  phone_number?: string;
  role: Role;
  balance?: number;
};

type AuthContextValue = {
  user: AuthUser | null;
  token: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<AuthUser>;
  register: (input: {
    name: string;
    email: string;
    password: string;
    phone_number?: string;
    role?: Role;
  }) => Promise<AuthUser>;
  logout: () => void;
};

const Ctx = createContext<AuthContextValue | undefined>(undefined);

function decodeJwt(token: string): Record<string, unknown> | null {
  try {
    const part = token.split(".")[1];
    const padded = part.replace(/-/g, "+").replace(/_/g, "/");
    const json = atob(padded + "==".slice(0, (4 - (padded.length % 4)) % 4));
    return JSON.parse(decodeURIComponent(escape(json)));
  } catch {
    return null;
  }
}

const USER_KEY = "eventic.user";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => {
    if (DEMO_MODE) return DEMO_USER;
    const raw = localStorage.getItem(USER_KEY);
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  });
  const [token, setTok] = useState<string | null>(() => getToken());
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
    else localStorage.removeItem(USER_KEY);
  }, [user]);

  function applyAuth(token: string, fallback?: Partial<AuthUser>): AuthUser {
    setToken(token);
    setTok(token);
    const payload = decodeJwt(token) || {};
    const u: AuthUser = {
      id: Number((payload as Record<string, unknown>).id ?? fallback?.id ?? 0),
      name: String((payload as Record<string, unknown>).name ?? fallback?.name ?? ""),
      email: String((payload as Record<string, unknown>).email ?? fallback?.email ?? ""),
      phone_number: (payload as Record<string, unknown>).phone_number as string | undefined,
      role: ((payload as Record<string, unknown>).role as Role) || fallback?.role || "user",
      balance: Number((payload as Record<string, unknown>).balance ?? fallback?.balance ?? 0),
    };
    setUser(u);
    return u;
  }

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      token,
      loading,
      async login(email, password) {
        setLoading(true);
        try {
          const res = await api<{ token: string; user?: AuthUser }>("/auth/login", {
            method: "POST",
            body: { email, password },
            auth: false,
          });
          return applyAuth(res.token, res.user);
        } finally {
          setLoading(false);
        }
      },
      async register(input) {
        setLoading(true);
        try {
          const res = await api<{ token?: string; user?: AuthUser }>("/auth/register", {
            method: "POST",
            body: { role: "user", ...input },
            auth: false,
          });
          if (res.token) return applyAuth(res.token, res.user);
          // Fallback: auto-login
          return await value.login(input.email, input.password);
        } finally {
          setLoading(false);
        }
      },
      logout() {
        setToken(null);
        setTok(null);
        setUser(null);
      },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [user, token, loading]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useAuth must be used inside AuthProvider");
  return c;
}