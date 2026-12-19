import { createItemRoutes } from "@/lib/api-crud";
import { notes } from "@/lib/repositories";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const { GET, PATCH, DELETE } = createItemRoutes(notes, "id");
