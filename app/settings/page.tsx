import { redirect } from "next/navigation";
import { AccountSettings } from "@/components/account-settings";
import { getServerSession } from "@/lib/api-auth";

export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  const session = await getServerSession();
  if (!session?.user?.id) redirect("/");
  return <AccountSettings />;
}
