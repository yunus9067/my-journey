import { NextResponse } from "next/server";
import { handleApiError, parseJsonBody, requireApiUser } from "@/lib/api-auth";
import { focusTimer } from "@/lib/repositories";
import { focusTimerSchema } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const DEFAULTS = {
  status: "idle" as const,
  durationSeconds: 1500,
  remainingSeconds: 1500,
  endTime: null,
};

export async function GET(request: Request) {
  try {
    const auth = await requireApiUser(request);
    if (!auth.ok) return auth.response;
    const item = await focusTimer.get(auth.userId);
    return NextResponse.json({ item: item ?? DEFAULTS });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PUT(request: Request) {
  try {
    const auth = await requireApiUser(request);
    if (!auth.ok) return auth.response;
    const body = await parseJsonBody(request);
    const data = focusTimerSchema.parse(body);
    const item = await focusTimer.upsert(auth.userId, data);
    return NextResponse.json({ item });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PATCH(request: Request) {
  try {
    const auth = await requireApiUser(request);
    if (!auth.ok) return auth.response;
    const body = await parseJsonBody(request);
    const patch = focusTimerSchema.partial().parse(body);
    const current = await focusTimer.get(auth.userId);
    const item = await focusTimer.upsert(auth.userId, {
      ...DEFAULTS,
      ...(current ?? {}),
      ...patch,
    });
    return NextResponse.json({ item });
  } catch (error) {
    return handleApiError(error);
  }
}
