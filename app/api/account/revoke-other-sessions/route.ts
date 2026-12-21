import { NextResponse } from "next/server";
import { getAuth } from "@/lib/auth";
import { handleApiError, requireApiUser } from "@/lib/api-auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const auth = await requireApiUser(request);
    if (!auth.ok) return auth.response;
    await getAuth().api.revokeOtherSessions({ headers: request.headers });
    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleApiError(error);
  }
}
