import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getAuth } from "./auth";

export async function getServerSession() {
  return getAuth().api.getSession({ headers: await headers() });
}

export async function requireApiUser(request: Request) {
  const session = await getAuth().api.getSession({ headers: request.headers });
  if (!session?.user?.id) {
    return {
      ok: false as const,
      response: NextResponse.json({ error: "Unauthorized" }, { status: 401 }),
    };
  }
  return { ok: true as const, userId: session.user.id, user: session.user };
}

export async function parseJsonBody(request: Request): Promise<unknown> {
  return request.json();
}

export function handleApiError(error: unknown) {
  if (error instanceof z.ZodError) {
    return NextResponse.json({ error: "Validation error", issues: error.issues }, { status: 400 });
  }
  if (error instanceof SyntaxError) {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }
  const pgCode =
    typeof error === "object" && error !== null && "code" in error
      ? String((error as { code?: unknown }).code ?? "")
      : "";
  if (pgCode === "23505") {
    return NextResponse.json({ error: "Resource already exists" }, { status: 409 });
  }
  if (pgCode === "22P02") {
    return NextResponse.json({ error: "Invalid input value" }, { status: 400 });
  }
  console.error("[CloudsDays API Error]", error);
  return NextResponse.json({ error: "Internal server error" }, { status: 500 });
}
