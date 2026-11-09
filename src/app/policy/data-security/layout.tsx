import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Data Security Policy — PikDB",
  description:
    "PikDB's Data Security Policy. Understand how we protect your images and personal information.",
  alternates: { canonical: "https://www.pikdb.com/policy/data-security" },
};

export default function DataSecurityLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
