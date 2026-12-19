import { redirect } from "next/navigation";
import { JourneyShell } from "@/components/journey/journey-shell";
import { getServerSession } from "@/lib/api-auth";

export const dynamic = "force-dynamic";

export default async function JourneyPage() {
  const session = await getServerSession();
  if (!session?.user?.id) redirect("/");
  return <JourneyShell />;
}
