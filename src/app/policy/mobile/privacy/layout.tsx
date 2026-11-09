import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — PikDB",
  description:
    "PikDB's Privacy Policy. Learn how we handle your data, what we collect, and your rights as a user.",
  robots: { index: false },
};

export default function MobilePrivacyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
