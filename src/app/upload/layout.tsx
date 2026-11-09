import AppShell from "@/components/layout/app-shell";

export const metadata = {
  title: "Upload — PikDB",
  description:
    "Upload images to PikDB for free. No sign-up required. Get direct links instantly.",
  alternates: { canonical: "https://www.pikdb.com/upload" },
};

export default function UploadLayout({ children }: { children: React.ReactNode }) {
  return <AppShell variant="user">{children}</AppShell>;
}
