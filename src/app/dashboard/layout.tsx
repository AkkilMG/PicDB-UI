import AppShell from "@/components/layout/app-shell";

export const metadata = {
  robots: { index: false },
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <AppShell variant="user">{children}</AppShell>;
}
