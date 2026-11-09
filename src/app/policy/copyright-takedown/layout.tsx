import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Copyright & Takedown Policy — PikDB",
  description:
    "PikDB's Copyright & Takedown Policy. Learn how we handle copyright claims and content removal requests.",
  alternates: { canonical: "https://www.pikdb.com/policy/copyright-takedown" },
};

export default function CopyrightLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
