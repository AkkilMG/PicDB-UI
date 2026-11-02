
import Analysis from "@/components/admin/analysis/main";
import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function AnalysisPage() {
  const session = await auth();
  const role = (session?.user as any)?.role;
  if (!session || role !== "admin") {
    redirect("/admin");
  }
  return <Analysis />;
}
