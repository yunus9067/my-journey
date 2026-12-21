import { NextResponse } from "next/server";
import { getAuth } from "@/lib/auth";
import { getPool } from "@/lib/db";
import { handleApiError, requireApiUser } from "@/lib/api-auth";
import { isSmtpConfigured } from "@/lib/mail";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const auth = await requireApiUser(request);
    if (!auth.ok) return auth.response;
    const [providerResult, sessions, current] = await Promise.all([
      getPool().query<{ providerId: string }>(
        `SELECT DISTINCT "providerId" FROM "account" WHERE "userId" = $1`,
        [auth.userId],
      ),
      getAuth().api.listSessions({ headers: request.headers }),
      getAuth().api.getSession({ headers: request.headers }),
    ]);
    const providers = providerResult.rows.map((row) => row.providerId);
    return NextResponse.json({
      user: { id: auth.user.id, name: auth.user.name, email: auth.user.email, emailVerified: auth.user.emailVerified, image: auth.user.image ?? null },
      providers,
      googleOnly: providers.includes("google") && !providers.includes("credential"),
      canChangeEmail: isSmtpConfigured(),
      sessions: sessions.map((session) => ({
        id: session.id,
        createdAt: session.createdAt,
        expiresAt: session.expiresAt,
        userAgent: session.userAgent ?? null,
        current: session.id === current?.session.id,
      })),
    });
  } catch (error) {
    return handleApiError(error);
  }
}
