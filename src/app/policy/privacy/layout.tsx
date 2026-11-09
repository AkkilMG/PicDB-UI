import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — PikDB",
  description:
    "PikDB's Privacy Policy. Learn how we handle your data, what we collect, and your rights as a user.",
  alternates: { canonical: "https://www.pikdb.com/policy/privacy" },
};

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
