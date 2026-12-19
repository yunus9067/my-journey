import { NextResponse } from "next/server";
import {
  listAdminUsers,
  requireAdminApi,
  type AdminUserFilter,
} from "../../../../lib/admin";
import { handleApiError } from "../../../../lib/api-auth";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const auth = await requireAdminApi(request);
    if (!auth.ok) return auth.response;

    const { searchParams } = new URL(request.url);
    const query = searchParams.get("q") ?? "";
    const statusParam = searchParams.get("status");
    const status: AdminUserFilter =
      statusParam === "verified" || statusParam === "unverified"
        ? statusParam
        : "all";

    const data = await listAdminUsers({ query, status });
    return NextResponse.json(data);
  } catch (error) {
    return handleApiError(error);
  }
}