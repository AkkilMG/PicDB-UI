import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service — PikDB",
  description:
    "Read PikDB's Terms of Service. Understand the rules and guidelines for using our free picture storage platform.",
  alternates: { canonical: "https://www.pikdb.com/policy/terms-of-service" },
};

export default function TermsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
