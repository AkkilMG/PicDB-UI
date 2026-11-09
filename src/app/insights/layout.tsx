import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Insights — PikDB",
  description:
    "Explore PikDB platform insights, statistics, and usage data. See how our community is growing.",
  alternates: { canonical: "https://www.pikdb.com/insights" },
};

export default function InsightsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
