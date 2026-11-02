"use client";

import React from "react";
import { SessionProvider } from "next-auth/react";
import Cookies from "@/components/pop/cookies";
import { Toaster } from "@/components/ui/toaster";
import { Analytics } from "@vercel/analytics/next";
import { LibraryProvider } from "@/contexts/library-context";
import { IdentityProvider } from "@/components/identity/identity-provider";
import { SettingsProvider } from "@/contexts/settings-context";
import { NotificationProvider } from "@/components/notifications/notification-provider";

export default function RootClient({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <SettingsProvider>
        <NotificationProvider>
          <IdentityProvider>
            <LibraryProvider>
              <Cookies />
              <Toaster />
              <Analytics mode="production" />
              {children}
            </LibraryProvider>
          </IdentityProvider>
        </NotificationProvider>
      </SettingsProvider>
    </SessionProvider>
  );
}
