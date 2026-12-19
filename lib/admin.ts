import { notFound, redirect } from "next/navigation";
import { NextResponse } from "next/server";
import { getServerSession } from "./api-auth";
import { getAuth } from "./auth";
import { getPool } from "./db";

export type AdminUserFilter = "all" | "verified" | "unverified";

export interface AdminUserRow {
  id: string;
  name: string;
  email: string;
  emailVerified: boolean;
  createdAt: string;
  updatedAt: string;
  providers: string[];
  activeSessions: number;
  isAdmin: boolean;
}

export interface AdminSummary {
  total: number;
  verified: number;
  unverified: number;
  recent7d: number;
}

export interface AdminUsersPayload {
  summary: AdminSummary;
  users: AdminUserRow[];
}

export function getAdminEmailSet(): Set<string> {
  const raw = process.env.ADMIN_EMAILS ?? "";
  return new Set(
    raw
      .split(",")
      .map((item) => item.trim().toLowerCase())
      .filter(Boolean),
  );
}

export function isAdminEmail(email: string | null | undefined): boolean {
  if (!email) return false;
  const admins = getAdminEmailSet();
  if (admins.size === 0) return false;
  return admins.has(email.trim().toLowerCase());
}

export function isAdminUser(
  user:
    | { email?: string | null; emailVerified?: boolean | null }
    | null
    | undefined,
): boolean {
  return Boolean(user?.emailVerified === true && isAdminEmail(user?.email));
}

export async function requireAdminPage() {
  const session = await getServerSession();
  if (!session?.user?.id) {
    redirect("/");
  }
  if (!isAdminUser(session.user)) {
    notFound();
  }
  return {
    userId: session.user.id,
    email: session.user.email,
    name: session.user.name,
  };
}

export async function requireAdminApi(request: Request) {
  const session = await getAuth().api.getSession({ headers: request.headers });
  if (!session?.user?.id) {
    return {
      ok: false as const,
      response: NextResponse.json({ error: "Unauthorized" }, { status: 401 }),
    };
  }
  if (!isAdminUser(session.user)) {
    return {
      ok: false as const,
      response: NextResponse.json({ error: "Forbidden" }, { status: 403 }),
    };
  }
  return {
    ok: true as const,
    userId: session.user.id,
    email: session.user.email,
  };
}

function escapeLikePattern(value: string): string {
  return value.replace(/[\\%_]/g, "\\$&");
}

function toIsoString(value: Date | string): string {
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? new Date(0).toISOString() : date.toISOString();
}

export async function listAdminUsers(options: {
  query?: string;
  status?: AdminUserFilter;
}): Promise<AdminUsersPayload> {
  const pool = getPool();
  const trimmedQuery = (options.query ?? "").trim().slice(0, 120);
  const status: AdminUserFilter = options.status ?? "all";

  const summaryResult = await pool.query<{
    total: number;
    verified: number;
    unverified: number;
    recent7d: number;
  }>(`
    SELECT
      COUNT(*)::int AS total,
      COUNT(*) FILTER (WHERE "emailVerified" = TRUE)::int AS verified,
      COUNT(*) FILTER (WHERE "emailVerified" = FALSE)::int AS unverified,
      COUNT(*) FILTER (WHERE "createdAt" >= NOW() - INTERVAL '7 days')::int AS "recent7d"
    FROM "user"
  `);

  const conditions: string[] = [];
  const values: unknown[] = [];

  if (trimmedQuery) {
    values.push(`%${escapeLikePattern(trimmedQuery)}%`);
    const idx = values.length;
    conditions.push(
      `(u.email ILIKE $${idx} ESCAPE '\\' OR u.name ILIKE $${idx} ESCAPE '\\')`,
    );
  }

  if (status === "verified") {
    conditions.push(`u."emailVerified" = TRUE`);
  } else if (status === "unverified") {
    conditions.push(`u."emailVerified" = FALSE`);
  }

  const whereClause =
    conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

  const usersResult = await pool.query<{
    id: string;
    name: string;
    email: string;
    emailVerified: boolean;
    createdAt: Date | string;
    updatedAt: Date | string;
    providers: string[] | null;
    activeSessions: number | null;
  }>(
    `
    SELECT
      u.id,
      u.name,
      u.email,
      u."emailVerified",
      u."createdAt",
      u."updatedAt",
      a.providers,
      COALESCE(s.active_sessions, 0)::int AS "activeSessions"
    FROM "user" u
    LEFT JOIN (
      SELECT "userId", array_agg(DISTINCT "providerId" ORDER BY "providerId") AS providers
      FROM "account"
      GROUP BY "userId"
    ) a ON a."userId" = u.id
    LEFT JOIN (
      SELECT "userId", COUNT(*)::int AS active_sessions
      FROM "session"
      WHERE "expiresAt" > NOW()
      GROUP BY "userId"
    ) s ON s."userId" = u.id
    ${whereClause}
    ORDER BY u."createdAt" DESC
    LIMIT 200
    `,
    values,
  );

  const summaryRow = summaryResult.rows[0];

  return {
    summary: {
      total: Number(summaryRow?.total ?? 0),
      verified: Number(summaryRow?.verified ?? 0),
      unverified: Number(summaryRow?.unverified ?? 0),
      recent7d: Number(summaryRow?.recent7d ?? 0),
    },
    users: usersResult.rows.map((row) => ({
      id: row.id,
      name: row.name,
      email: row.email,
      emailVerified: Boolean(row.emailVerified),
      createdAt: toIsoString(row.createdAt),
      updatedAt: toIsoString(row.updatedAt),
      providers: Array.isArray(row.providers) ? row.providers : [],
      activeSessions: Number(row.activeSessions ?? 0),
      isAdmin: isAdminEmail(row.email),
    })),
  };
}