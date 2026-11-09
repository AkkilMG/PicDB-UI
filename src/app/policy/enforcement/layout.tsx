import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Enforcement Policy — PikDB",
  description:
    "PikDB's Enforcement Policy. See how we enforce our rules and handle policy violations.",
  alternates: { canonical: "https://www.pikdb.com/policy/enforcement" },
};

export default function EnforcementLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
