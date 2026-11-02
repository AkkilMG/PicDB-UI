"use client";

import { useCallback, useState, type ReactNode } from "react";
import Sidebar from "@/components/layout/sidebar";
import Topbar from "@/components/layout/topbar";
import { useSettings } from "@/contexts/settings-context";
import { cn } from "@/lib/utils";

interface AppShellProps {
  variant?: "user" | "admin";
  children: ReactNode;
  search?: {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
  };
}

export default function AppShell({ variant = "user", children, search }: AppShellProps) {
  const { preferences, updatePreferences } = useSettings();
  const [mobileOpen, setMobileOpen] = useState(false);
  const compact = preferences.sidebarCompact;

  const closeMobile = useCallback(() => setMobileOpen(false), []);
  const openMobile = useCallback(() => setMobileOpen(true), []);
  const toggleCompact = useCallback(() => {
    void updatePreferences({ sidebarCompact: !compact });
  }, [compact, updatePreferences]);

  return (
    <div className="min-h-screen bg-cream text-ink">
      <Sidebar
        variant={variant}
        compact={compact}
        mobileOpen={mobileOpen}
        onClose={closeMobile}
        onToggleCompact={toggleCompact}
      />
      <div
        className={cn(
          "flex min-h-screen flex-col transition-[padding] duration-300",
          compact ? "lg:pl-20" : "lg:pl-64"
        )}
      >
        <Topbar variant={variant} onMenuOpen={openMobile} search={search} />
        <main className="flex-1 px-4 py-5 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
