import { AdminPanel } from "../../components/admin-panel";
import { listAdminUsers, requireAdminPage } from "../../lib/admin";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Admin — CloudsDays",
};

export default async function AdminPage() {
  const admin = await requireAdminPage();
  const initialData = await listAdminUsers({ query: "", status: "all" });

  return <AdminPanel adminEmail={admin.email} initialData={initialData} />;
}