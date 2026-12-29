import { NextResponse } from "next/server";
import { requireApiUser, handleApiError, parseJsonBody } from "@/lib/api-auth";
import { getPool } from "@/lib/db";
import { endpointSchema, isSameOrigin, pushPublicKey, registrationSchema } from "@/lib/push-server";
import { z } from "zod";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    if (!isSameOrigin(request)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    const auth = await requireApiUser(request);
    if (!auth.ok) return auth.response;
    if (!pushPublicKey()) return NextResponse.json({ error: "Push unavailable" }, { status: 503 });
    const { subscription, timezone, language } = registrationSchema.parse(await parseJsonBody(request));
    await getPool().query(
      `INSERT INTO push_subscriptions (endpoint, user_id, subscription, timezone, language)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (endpoint) DO UPDATE SET
         last_sent_date = CASE WHEN push_subscriptions.user_id = EXCLUDED.user_id
           THEN push_subscriptions.last_sent_date ELSE NULL END,
         user_id = EXCLUDED.user_id, subscription = EXCLUDED.subscription,
         timezone = EXCLUDED.timezone, language = EXCLUDED.language,
         retry_after = NULL, updated_at = now()`,
      [subscription.endpoint, auth.userId, JSON.stringify(subscription), timezone, language],
    );
    return NextResponse.json({ ok: true });
  } catch (error) { return handleApiError(error); }
}

export async function DELETE(request: Request) {
  try {
    if (!isSameOrigin(request)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    const auth = await requireApiUser(request);
    if (!auth.ok) return auth.response;
    const { endpoint } = z.object({ endpoint: endpointSchema }).parse(await parseJsonBody(request));
    await getPool().query("DELETE FROM push_subscriptions WHERE endpoint = $1 AND user_id = $2", [endpoint, auth.userId]);
    return NextResponse.json({ ok: true });
  } catch (error) { return handleApiError(error); }
}
