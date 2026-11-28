"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

/**
 * Client-side session user — matches the server session.user shape.
 */
export interface AuthUser {
  id: string;
  email?: string | null;
  name?: string | null;
  image?: string | null;
  role: string;
  isDeveloper: boolean;
  accountType: string;
  username: string | null;
  usernameNormalized: string | null;
  status: string;
}

export interface AuthSession {
  user: AuthUser;
}

type AuthStatus = "loading" | "authenticated" | "unauthenticated";

interface AuthContextValue {
  data: AuthSession | null;
  status: AuthStatus;
  refresh: () => Promise<void>;
  signOut: (options?: { callbackUrl?: string }) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<AuthSession | null>(null);
  const [status, setStatus] = useState<AuthStatus>("loading");

  const refresh = useCallback(async () => {
    try {
      const res = await fetch("/api/v1/auth/me", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (data?.user) {
          setSession({ user: data.user });
          setStatus("authenticated");
        } else {
          setSession(null);
          setStatus("unauthenticated");
        }
      } else {
        setSession(null);
        setStatus("unauthenticated");
      }
    } catch {
      setSession(null);
      setStatus("unauthenticated");
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const signOut = useCallback(async (options?: { callbackUrl?: string }) => {
    try {
      const callbackUrl = options?.callbackUrl || "/";
      const res = await fetch("/api/v1/auth/signout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ callbackUrl }),
      });
      const data = await res.json().catch(() => ({}));

      if (data?.redirectUrl) {
        // Redirect browser to auth server for global logout across all
        // Arkynox platforms. The auth server will redirect back to PikDB.
        setSession(null);
        setStatus("unauthenticated");
        window.location.href = data.redirectUrl;
        return;
      }
    } catch {
      // Ignore sign-out errors.
    }
    setSession(null);
    setStatus("unauthenticated");
    window.location.href = "/";
  }, []);

  const value = useMemo(
    () => ({
      data: session,
      status,
      refresh,
      signOut,
    }),
    [session, status, refresh, signOut]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useSession(): { data: AuthSession | null; status: AuthStatus } {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useSession must be used within AuthProvider");
  return { data: ctx.data, status: ctx.status };
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
