
import AdminNewNotification from "@/components/admin/notification/newMain";
import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function NewNotificationPage() {
  const session = await auth();
  const role = (session?.user as any)?.role;
  if (!session || role !== "admin") {
    redirect("/admin");
  }
  return (
    <div className="h-screen">
      <AdminNewNotification />
    </div>
    );
}
