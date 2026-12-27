import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { getDatabaseStatus, readDatabase } from "@/lib/db";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Studio Admin Dashboard",
};

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const db = await readDatabase();
  const status = getDatabaseStatus();

  return (
    <AdminDashboardClient
      initialData={db}
      adminEmail={session.email}
      dbStatus={status}
    />
  );
}
