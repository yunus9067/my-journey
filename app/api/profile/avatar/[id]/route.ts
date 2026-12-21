import { NextResponse } from "next/server";
import { isAdminUser } from "@/lib/admin";
import { requireApiUser, handleApiError } from "@/lib/api-auth";
import { getPool } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const auth = await requireApiUser(request);
    if (!auth.ok) return auth.response;
    const { id } = await context.params;
    if (auth.userId !== id && !isAdminUser(auth.user)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    const result = await getPool().query<{ mimeType: string; data: Buffer }>(`SELECT "mimeType", data FROM user_avatars WHERE "userId" = $1`, [id]);
    const avatar = result.rows[0];
    if (!avatar) return new NextResponse(null, { status: 404, headers: { "Cache-Control": "no-store" } });
    return new NextResponse(new Uint8Array(avatar.data), { status: 200, headers: {
      "Content-Type": avatar.mimeType,
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "private, max-age=31536000, immutable",
    } });
  } catch (error) { return handleApiError(error); }
}
