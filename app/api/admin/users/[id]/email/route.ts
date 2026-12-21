import { NextResponse } from "next/server";
import { z } from "zod";
import { isAdminEmail, requireAdminApi } from "@/lib/admin";
import { handleApiError } from "@/lib/api-auth";
import { getAuth } from "@/lib/auth";
import { getPool } from "@/lib/db";
import { isSmtpConfigured } from "@/lib/mail";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const bodySchema = z.object({ email: z.string().trim().email().max(320).transform((value) => value.toLowerCase()), manualVerified: z.boolean().default(false) });

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  const admin = await requireAdminApi(request);
  if (!admin.ok) return admin.response;
  const { id } = await context.params;
  if (!id.trim() || id.length > 128) return NextResponse.json({ error: "ID pengguna tidak valid." }, { status: 400 });
  try {
    const parsed = bodySchema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: "Alamat email tidak valid." }, { status: 400 });
    const { email, manualVerified } = parsed.data;
    if (!manualVerified && !isSmtpConfigured()) return NextResponse.json({ error: "SMTP belum aktif. Verifikasi manual harus dipilih dan dikonfirmasi secara eksplisit." }, { status: 503 });

    const pool = getPool();
    const client = await pool.connect();
    let target: { id: string; name: string; email: string } | undefined;
    try {
      await client.query("BEGIN");
      const userResult = await client.query<{ id: string; name: string; email: string }>(`SELECT id, name, email FROM "user" WHERE id = $1 FOR UPDATE`, [id]);
      target = userResult.rows[0];
      if (!target) { await client.query("ROLLBACK"); return NextResponse.json({ error: "Pengguna tidak ditemukan." }, { status: 404 }); }
      if (isAdminEmail(target.email)) { await client.query("ROLLBACK"); return NextResponse.json({ error: "Email akun admin tidak dapat diganti melalui aksi ini." }, { status: 409 }); }
      if (email === target.email.toLowerCase()) { await client.query("ROLLBACK"); return NextResponse.json({ error: "Email baru harus berbeda dari email saat ini." }, { status: 400 }); }
      if (isAdminEmail(email)) { await client.query("ROLLBACK"); return NextResponse.json({ error: "Email yang terdaftar sebagai admin tidak dapat dipakai untuk perubahan ini." }, { status: 409 }); }
      const providers = await client.query<{ providerId: string }>(`SELECT DISTINCT "providerId" FROM "account" WHERE "userId" = $1`, [id]);
      if (providers.rows.some((row) => row.providerId === "google")) { await client.query("ROLLBACK"); return NextResponse.json({ error: "Email akun yang terhubung ke Google tidak dapat diubah oleh admin." }, { status: 409 }); }
      const collision = await client.query(`SELECT 1 FROM "user" WHERE lower(email) = lower($1) AND id <> $2 LIMIT 1`, [email, id]);
      if (collision.rowCount) { await client.query("ROLLBACK"); return NextResponse.json({ error: "Email sudah digunakan akun lain." }, { status: 409 }); }
      await client.query(`UPDATE "user" SET email = $1, "emailVerified" = $2, "updatedAt" = NOW() WHERE id = $3`, [email, manualVerified, id]);
      await client.query(`DELETE FROM "session" WHERE "userId" = $1`, [id]);
      await client.query("COMMIT");
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }

    if (!manualVerified) {
      try {
        await getAuth().api.sendVerificationEmail({ body: { email, callbackURL: "/settings" }, headers: request.headers });
      } catch (error) {
        console.error("[CloudsDays Admin] Email verification send failed", error);
        return NextResponse.json({ ok: true, email, emailVerified: false, sessionsRevoked: true, warning: "Email tersimpan sebagai belum terverifikasi, tetapi tautan verifikasi gagal dikirim." }, { status: 202 });
      }
    }
    return NextResponse.json({ ok: true, email, emailVerified: manualVerified, sessionsRevoked: true, verificationSent: !manualVerified });
  } catch (error) {
    return handleApiError(error);
  }
}
