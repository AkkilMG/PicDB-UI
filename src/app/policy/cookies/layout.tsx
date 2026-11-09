import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookies Policy — PikDB",
  description:
    "PikDB's Cookies Policy. Understand what cookies we use, why, and how to manage your preferences.",
  alternates: { canonical: "https://www.pikdb.com/policy/cookies" },
};

export default function CookiesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
