import { NextResponse } from "next/server";
import { z } from "zod";
import {
  getAdminEmailSet,
  isAdminEmail,
  requireAdminApi,
} from "../../../../../lib/admin";
import { handleApiError, parseJsonBody } from "../../../../../lib/api-auth";
import { getPool } from "../../../../../lib/db";

export const dynamic = "force-dynamic";

const patchSchema = z.object({
  emailVerified: z.boolean(),
});

function parseUserId(raw: string): string | null {
  const id = raw.trim();
  if (!id || id.length > 128) return null;
  return id;
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const auth = await requireAdminApi(request);
    if (!auth.ok) return auth.response;

    const { id: rawId } = await context.params;
    const id = parseUserId(rawId);
    if (!id) {
      return NextResponse.json({ error: "ID pengguna tidak valid." }, { status: 400 });
    }

    const body = patchSchema.parse(await parseJsonBody(request));
    if (id === auth.userId && body.emailVerified === false) {
      return NextResponse.json(
        { error: "Tidak bisa mencabut verifikasi akun admin yang sedang dipakai." },
        { status: 400 },
      );
    }

    const pool = getPool();
    const result = await pool.query<{
      id: string;
      email: string;
      emailVerified: boolean;
    }>(
      `UPDATE "user"
       SET "emailVerified" = $1, "updatedAt" = NOW()
       WHERE id = $2
       RETURNING id, email, "emailVerified"`,
      [body.emailVerified, id],
    );

    if (result.rowCount === 0) {
      return NextResponse.json({ error: "Pengguna tidak ditemukan." }, { status: 404 });
    }

    return NextResponse.json({ ok: true, user: result.rows[0] });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const auth = await requireAdminApi(request);
    if (!auth.ok) return auth.response;

    const { id: rawId } = await context.params;
    const id = parseUserId(rawId);
    if (!id) {
      return NextResponse.json({ error: "ID pengguna tidak valid." }, { status: 400 });
    }

    if (id === auth.userId) {
      return NextResponse.json(
        { error: "Tidak bisa menghapus akun admin yang sedang dipakai." },
        { status: 400 },
      );
    }

    const pool = getPool();
    const target = await pool.query<{ id: string; email: string }>(
      `SELECT id, email FROM "user" WHERE id = $1`,
      [id],
    );

    if (target.rowCount === 0) {
      return NextResponse.json({ error: "Pengguna tidak ditemukan." }, { status: 404 });
    }

    if (isAdminEmail(target.rows[0].email)) {
      return NextResponse.json(
        {
          error:
            "Akun yang terdaftar di ADMIN_EMAILS tidak bisa dihapus dari sini.",
        },
        { status: 400 },
      );
    }

    const adminEmails = Array.from(getAdminEmailSet());
    const deleted = await pool.query<{ id: string; email: string }>(
      `DELETE FROM "user"
       WHERE id = $1
         AND id <> $2
         AND NOT (lower(email) = ANY($3::text[]))
       RETURNING id, email`,
      [id, auth.userId, adminEmails],
    );

    if (deleted.rowCount === 0) {
      return NextResponse.json(
        { error: "Akun tidak dapat dihapus (status berubah atau dilindungi)." },
        { status: 409 },
      );
    }

    return NextResponse.json({ ok: true, deletedEmail: deleted.rows[0].email });
  } catch (error) {
    return handleApiError(error);
  }
}