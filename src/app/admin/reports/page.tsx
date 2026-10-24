
import AdminReport from "@/components/admin/report/main";
import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function NotificationPage() {
  const session = await auth();
  const role = (session?.user as any)?.role;
  if (!session || role !== "admin") {
    redirect("/admin");
  }
  return (
    <div className="h-screen">
      <AdminReport />
    </div>
    );
}
