"use client";

import { usePathname } from "next/navigation";
import AppShell from "@/components/layout/app-shell";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const bare = pathname === "/admin" || pathname === "/admin/signup";

  if (bare) return <>{children}</>;

  return <AppShell variant="admin">{children}</AppShell>;
}
