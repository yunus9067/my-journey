import { NextResponse } from "next/server";
import { z } from "zod";
import { getPool } from "@/lib/db";
import { handleApiError, requireApiUser } from "@/lib/api-auth";
import { BOOK_COLORS, BOOK_STICKERS, BOOK_STICKER_SLOTS, DESK_SEASON_MODES } from "@/lib/desk-preferences";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const stickerSchema = z.object({ id: z.enum(BOOK_STICKERS), slot: z.enum(BOOK_STICKER_SLOTS) }).strict();
const patchSchema = z.object({
  seasonMode: z.enum(DESK_SEASON_MODES).optional(),
  bookColor: z.enum(BOOK_COLORS).optional(),
  bookStickers: z.array(stickerSchema).max(4).refine(items => new Set(items.map(item => item.slot)).size === items.length, "Sticker slots must be unique").optional(),
}).strict().refine(value => Object.keys(value).length > 0, "At least one preference is required");

export async function GET(request: Request) {
  try {
    const auth = await requireApiUser(request);
    if (!auth.ok) return auth.response;
    const result = await getPool().query(
      'SELECT "seasonMode", "bookColor", "bookStickers" FROM user_desk_preferences WHERE "userId" = $1',
      [auth.userId],
    );
    const row = result.rows[0];
    return NextResponse.json({ stored: Boolean(row), item: row ? { seasonMode: row.seasonMode, bookColor: row.bookColor, bookStickers: row.bookStickers } : { seasonMode: "auto", bookColor: "slate", bookStickers: [] } });
  } catch (error) { return handleApiError(error); }
}

export async function PATCH(request: Request) {
  try {
    const auth = await requireApiUser(request);
    if (!auth.ok) return auth.response;
    const patch = patchSchema.parse(await request.json());
    const result = await getPool().query(
      `INSERT INTO user_desk_preferences ("userId", "seasonMode", "bookColor", "bookStickers")
       VALUES ($1, COALESCE($2, 'auto'), COALESCE($3, 'slate'), COALESCE($4::jsonb, '[]'::jsonb))
       ON CONFLICT ("userId") DO UPDATE SET
         "seasonMode" = COALESCE($2, user_desk_preferences."seasonMode"),
         "bookColor" = COALESCE($3, user_desk_preferences."bookColor"),
         "bookStickers" = COALESCE($4::jsonb, user_desk_preferences."bookStickers"),
         "updatedAt" = NOW()
       RETURNING "seasonMode", "bookColor", "bookStickers"`,
      [auth.userId, patch.seasonMode ?? null, patch.bookColor ?? null, patch.bookStickers === undefined ? null : JSON.stringify(patch.bookStickers)],
    );
    return NextResponse.json({ item: result.rows[0] });
  } catch (error) { return handleApiError(error); }
}
