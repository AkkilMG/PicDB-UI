import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Acceptable Use Policy — PikDB",
  description:
    "PikDB's Acceptable Use Policy. Learn what content is allowed and what is prohibited on our platform.",
  alternates: { canonical: "https://www.pikdb.com/policy/acceptable-use" },
};

export default function AcceptableUseLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
