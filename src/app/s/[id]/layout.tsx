import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Unlock secured file · PikDB",
  robots: { index: false, follow: false },
};

export default function SecuredLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
