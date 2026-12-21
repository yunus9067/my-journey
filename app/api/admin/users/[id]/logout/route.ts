import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin";
import { handleApiError } from "@/lib/api-auth";
import { getPool } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const admin = await requireAdminApi(request);
    if (!admin.ok) return admin.response;
    const { id } = await context.params;
    if (!id.trim() || id.length > 128) return NextResponse.json({ error: "ID pengguna tidak valid." }, { status: 400 });
    if (id === admin.userId) return NextResponse.json({ error: "Tidak dapat menghapus sesi admin yang sedang digunakan." }, { status: 409 });
    const result = await getPool().query(`DELETE FROM "session" WHERE "userId" = $1`, [id]);
    return NextResponse.json({ ok: true, revokedSessions: result.rowCount ?? 0 });
  } catch (error) {
    return handleApiError(error);
  }
}
