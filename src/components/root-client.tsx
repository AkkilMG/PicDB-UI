"use client";

import React from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { SessionProvider } from "next-auth/react";
import Cookies from "@/components/pop/cookies";
import { Toaster } from "@/components/ui/toaster";
import { Analytics } from "@vercel/analytics/next";
import { LibraryProvider } from "@/contexts/library-context";
import { IdentityProvider } from "@/components/identity/identity-provider";
import { SettingsProvider } from "@/contexts/settings-context";
import { NotificationProvider } from "@/components/notifications/notification-provider";

// The home page runs the offline Etherea guide, so the AI-backed assistant is
// mounted everywhere else to keep the existing chat experience available.
const ChatBot = dynamic(() => import("@/components/pop/chatbot-icon"), { ssr: false });

function RouteChat() {
  const pathname = usePathname();
  if (pathname === "/" || pathname.startsWith("/admin")) return null;
  return <ChatBot />;
}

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
              <RouteChat />
            </LibraryProvider>
          </IdentityProvider>
        </NotificationProvider>
      </SettingsProvider>
    </SessionProvider>
  );
}
