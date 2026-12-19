import { createCollectionRoutes } from "@/lib/api-crud";
import { tasks } from "@/lib/repositories";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const { GET, POST } = createCollectionRoutes(tasks);
