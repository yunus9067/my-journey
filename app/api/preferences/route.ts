import { NextResponse } from "next/server";
import { handleApiError, parseJsonBody, requireApiUser } from "@/lib/api-auth";
import { preferences } from "@/lib/repositories";
import { preferencesSchema } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const DEFAULTS = {
  seasonPref: "auto" as const,
  lang: "id" as const,
  theme: "light" as const,
  showCommemorations: true,
};

export async function GET(request: Request) {
  try {
    const auth = await requireApiUser(request);
    if (!auth.ok) return auth.response;
    const item = await preferences.get(auth.userId);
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
    const data = preferencesSchema.parse(body);
    const item = await preferences.upsert(auth.userId, data);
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
    const patch = preferencesSchema.partial().parse(body);
    const current = await preferences.get(auth.userId);
    const item = await preferences.upsert(auth.userId, {
      ...DEFAULTS,
      ...(current ?? {}),
      ...patch,
    });
    return NextResponse.json({ item });
  } catch (error) {
    return handleApiError(error);
  }
}
