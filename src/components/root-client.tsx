"use client";

import React from "react";
import { SessionProvider } from "next-auth/react";
import Cookies from "@/components/pop/cookies";
import { Toaster } from "@/components/ui/toaster";
import { Analytics } from "@vercel/analytics/next";
import { LibraryProvider } from "@/contexts/library-context";
import { IdentityProvider } from "@/components/identity/identity-provider";

export default function RootClient({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <IdentityProvider>
        <LibraryProvider>
          <Cookies />
          <Toaster />
          <Analytics mode="production" />
          {children}
        </LibraryProvider>
      </IdentityProvider>
    </SessionProvider>
  );
}
