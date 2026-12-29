import { NextResponse } from "next/server";
import { requireApiUser, handleApiError } from "@/lib/api-auth";
import { pushPublicKey } from "@/lib/push-server";

export const dynamic = "force-dynamic";
export async function GET(request: Request) {
  try {
    const auth = await requireApiUser(request);
    if (!auth.ok) return auth.response;
    return NextResponse.json({ publicKey: pushPublicKey(), userId: auth.userId }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) { return handleApiError(error); }
}
