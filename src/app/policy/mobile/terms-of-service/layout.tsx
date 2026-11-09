import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service — PikDB",
  description:
    "Read PikDB's Terms of Service. Understand the rules and guidelines for using our free picture storage platform.",
  robots: { index: false },
};

export default function MobileTermsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
