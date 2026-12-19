import { redirect } from "next/navigation";
import { LearningDesk } from "@/components/dashboard/learning-desk";
import { WelcomeTransition } from "@/components/WelcomeTransition";
import { getServerSession } from "@/lib/api-auth";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const session = await getServerSession();
  if (!session?.user?.id) redirect("/");
  return <WelcomeTransition><LearningDesk /></WelcomeTransition>;
}
