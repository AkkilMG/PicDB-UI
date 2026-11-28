"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export interface PublicIdentity {
  id: string;
  username: string | null;
  name: string | null;
  email: string | null;
  accountType: "guest" | "account";
  authenticated: boolean;
  hasUsername: boolean;
  hasGoogleAuth: boolean;
  connectedProviders: string[];
  status: string;
  restrictions: {
    uploadBlocked: boolean;
    groupBlocked: boolean;
  };
  warnings: number;
  usage: {
    normalStoredBytes: number;
    groupUploadBytes: number;
    groupUploadCount: number;
  };
  limits: {
    normalBytes: number | null;
    groupBytes: number | null;
  };
}

interface IdentityContextValue {
  identity: PublicIdentity | null;
  loading: boolean;
  refresh: () => Promise<void>;
  setIdentity: (identity: PublicIdentity | null) => void;
}

const IdentityContext = createContext<IdentityContextValue | undefined>(undefined);

export function IdentityProvider({ children }: { children: React.ReactNode }) {
  const [identity, setIdentity] = useState<PublicIdentity | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/v1/identity/me", { cache: "no-store" });
      if (!res.ok) {
        setIdentity(null);
        return;
      }
      const data = await res.json();
      setIdentity(data?.identity || null);
    } catch {
      setIdentity(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  return (
    <IdentityContext.Provider value={{ identity, loading, refresh, setIdentity }}>
      {children}
    </IdentityContext.Provider>
  );
}

export function useIdentity() {
  const ctx = useContext(IdentityContext);
  if (!ctx) throw new Error("useIdentity must be used within IdentityProvider");
  return ctx;
}
