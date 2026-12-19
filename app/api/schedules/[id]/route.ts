import { createItemRoutes } from "@/lib/api-crud";
import { schedules } from "@/lib/repositories";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const { GET, PATCH, DELETE } = createItemRoutes(schedules, "id");
