import { NextResponse } from "next/server";
import { handleApiError, requireApiUser } from "@/lib/api-auth";
import { getPool } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const MAX_BYTES = 2 * 1024 * 1024;
type ImageMime = "image/jpeg" | "image/png" | "image/webp";

function sniffImage(bytes: Uint8Array): ImageMime | null {
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "image/jpeg";
  if (bytes.length >= 8 && [137, 80, 78, 71, 13, 10, 26, 10].every((value, index) => bytes[index] === value)) return "image/png";
  if (bytes.length >= 12 && String.fromCharCode(...bytes.slice(0, 4)) === "RIFF" && String.fromCharCode(...bytes.slice(8, 12)) === "WEBP") return "image/webp";
  return null;
}

export async function POST(request: Request) {
  try {
    const auth = await requireApiUser(request);
    if (!auth.ok) return auth.response;
    const form = await request.formData();
    const file = form.get("file");
    if (!(file instanceof File)) return NextResponse.json({ error: "Pilih file foto terlebih dahulu." }, { status: 400 });
    if (file.size === 0 || file.size > MAX_BYTES) return NextResponse.json({ error: "Ukuran foto maksimal 2 MB." }, { status: 413 });
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) return NextResponse.json({ error: "Format yang didukung hanya JPEG, PNG, atau WebP." }, { status: 415 });
    const bytes = new Uint8Array(await file.arrayBuffer());
    if (bytes.length > MAX_BYTES) return NextResponse.json({ error: "Ukuran foto maksimal 2 MB." }, { status: 413 });
    const mimeType = sniffImage(bytes);
    if (!mimeType || mimeType !== file.type) return NextResponse.json({ error: "Isi file tidak cocok dengan format gambar yang diizinkan." }, { status: 415 });

    const image = `/api/profile/avatar/${encodeURIComponent(auth.userId)}?v=${Date.now()}`;
    const client = await getPool().connect();
    try {
      await client.query("BEGIN");
      await client.query(
        `INSERT INTO user_avatars ("userId", "mimeType", data, "updatedAt") VALUES ($1, $2, $3, NOW())
         ON CONFLICT ("userId") DO UPDATE SET "mimeType" = EXCLUDED."mimeType", data = EXCLUDED.data, "updatedAt" = NOW()`,
        [auth.userId, mimeType, Buffer.from(bytes)],
      );
      await client.query(`UPDATE "user" SET image = $1, "updatedAt" = NOW() WHERE id = $2`, [image, auth.userId]);
      await client.query("COMMIT");
    } catch (error) {
      await client.query("ROLLBACK"); throw error;
    } finally { client.release(); }
    return NextResponse.json({ image });
  } catch (error) { return handleApiError(error); }
}

export async function DELETE(request: Request) {
  try {
    const auth = await requireApiUser(request);
    if (!auth.ok) return auth.response;
    const client = await getPool().connect();
    try {
      await client.query("BEGIN");
      await client.query(`DELETE FROM user_avatars WHERE "userId" = $1`, [auth.userId]);
      await client.query(`UPDATE "user" SET image = NULL, "updatedAt" = NOW() WHERE id = $1`, [auth.userId]);
      await client.query("COMMIT");
    } catch (error) { await client.query("ROLLBACK"); throw error; }
    finally { client.release(); }
    return NextResponse.json({ image: null });
  } catch (error) { return handleApiError(error); }
}
