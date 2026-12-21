import { NextResponse } from "next/server";
import { z } from "zod";
import { handleApiError, requireApiUser } from "@/lib/api-auth";
import { getPool } from "@/lib/db";
import { isAvatarPreset } from "@/lib/profile-avatar";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const profileSchema = z.object({
  name: z.string().trim().transform((value) => value.replace(/\s+/g, " ")).pipe(z.string().min(2).max(50)).optional(),
  presetAvatar: z.string().refine(isAvatarPreset, "Preset avatar tidak tersedia.").optional(),
  resetAvatar: z.literal(true).optional(),
}).refine((value) => value.name !== undefined || value.presetAvatar !== undefined || value.resetAvatar === true, "Tidak ada perubahan profil.")
  .refine((value) => !(value.presetAvatar && value.resetAvatar), "Pilih preset atau reset avatar.");

export async function GET(request: Request) {
  try {
    const auth = await requireApiUser(request);
    if (!auth.ok) return auth.response;
    const result = await getPool().query<{ name: string; image: string | null }>(`SELECT name, image FROM "user" WHERE id = $1`, [auth.userId]);
    if (!result.rows[0]) return NextResponse.json({ error: "Pengguna tidak ditemukan." }, { status: 404 });
    return NextResponse.json(result.rows[0]);
  } catch (error) { return handleApiError(error); }
}

export async function PATCH(request: Request) {
  try {
    const auth = await requireApiUser(request);
    if (!auth.ok) return auth.response;
    const parsed = profileSchema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Data profil tidak valid." }, { status: 400 });
    const { name, presetAvatar, resetAvatar } = parsed.data;
    const client = await getPool().connect();
    let image: string | null = auth.user.image ?? null;
    try {
      await client.query("BEGIN");
      if (presetAvatar) {
        image = `preset:${presetAvatar}`;
        await client.query(`DELETE FROM user_avatars WHERE "userId" = $1`, [auth.userId]);
      } else if (resetAvatar) {
        image = null;
        await client.query(`DELETE FROM user_avatars WHERE "userId" = $1`, [auth.userId]);
      }
      const result = await client.query<{ name: string; image: string | null }>(
        `UPDATE "user" SET name = COALESCE($1, name), image = $2, "updatedAt" = NOW() WHERE id = $3 RETURNING name, image`,
        [name ?? null, image, auth.userId],
      );
      await client.query("COMMIT");
      return NextResponse.json(result.rows[0]);
    } catch (error) {
      await client.query("ROLLBACK"); throw error;
    } finally { client.release(); }
  } catch (error) { return handleApiError(error); }
}
