import { redirect } from "next/navigation";
import { HomePageClient } from "@/components/home-page-client";
import { getServerSession } from "@/lib/api-auth";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const session = await getServerSession();
  if (session?.user?.id) redirect("/dashboard");
  return <HomePageClient />;
}
