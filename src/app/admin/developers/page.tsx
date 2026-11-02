import DevelopersMain from "@/components/admin/developers/main";
import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function DevelopersPage() {
  const session = await auth();
  const role = (session?.user as any)?.role;
  if (!session || role !== "admin") {
    redirect("/admin");
  }
  return <DevelopersMain />;
}
