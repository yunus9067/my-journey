import { NextResponse } from "next/server";
import { handleApiError, parseJsonBody, requireApiUser } from "@/lib/api-auth";
import { importLocal } from "@/lib/repositories/import-local";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const auth = await requireApiUser(request);
    if (!auth.ok) return auth.response;
    const body = await parseJsonBody(request);
    const result = await importLocal(auth.userId, body);
    return NextResponse.json(result);
  } catch (error) {
    return handleApiError(error);
  }
}
