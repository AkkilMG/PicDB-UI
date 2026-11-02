import AppShell from "@/components/layout/app-shell";

export default function UploadLayout({ children }: { children: React.ReactNode }) {
  return <AppShell variant="user">{children}</AppShell>;
}
