import { NextResponse } from "next/server";
import { handleApiError, parseJsonBody, requireApiUser } from "./api-auth";

type CollectionRepo<TEntity, TInput> = {
  get: (userId: string, key?: string) => Promise<TEntity | null>;
  list: (userId: string) => Promise<TEntity[]>;
  upsert: (userId: string, input: TInput) => Promise<TEntity>;
  update: (userId: string, key: string | undefined, patch: Partial<TInput>) => Promise<TEntity | null>;
  remove: (userId: string, key?: string) => Promise<boolean>;
};

function decodeParam(raw: string): string {
  try {
    return decodeURIComponent(raw);
  } catch {
    throw new SyntaxError("Invalid route parameter encoding");
  }
}

export function createCollectionRoutes<TEntity, TInput>(
  repo: CollectionRepo<TEntity, TInput>,
) {
  async function GET(request: Request) {
    try {
      const auth = await requireApiUser(request);
      if (!auth.ok) return auth.response;
      const items = await repo.list(auth.userId);
      return NextResponse.json({ items });
    } catch (error) {
      return handleApiError(error);
    }
  }

  async function POST(request: Request) {
    try {
      const auth = await requireApiUser(request);
      if (!auth.ok) return auth.response;
      const body = await parseJsonBody(request);
      const item = await repo.upsert(auth.userId, body as TInput);
      return NextResponse.json({ item });
    } catch (error) {
      return handleApiError(error);
    }
  }

  return { GET, POST };
}

export function createItemRoutes<TEntity, TInput, TParam extends string>(
  repo: CollectionRepo<TEntity, TInput>,
  paramName: TParam,
) {
  type Context = { params: Promise<Record<TParam, string>> };

  async function GET(request: Request, context: Context) {
    try {
      const auth = await requireApiUser(request);
      if (!auth.ok) return auth.response;
      const params = await context.params;
      const item = await repo.get(auth.userId, decodeParam(params[paramName]));
      if (!item) return NextResponse.json({ error: "Not found" }, { status: 404 });
      return NextResponse.json({ item });
    } catch (error) {
      return handleApiError(error);
    }
  }

  async function PATCH(request: Request, context: Context) {
    try {
      const auth = await requireApiUser(request);
      if (!auth.ok) return auth.response;
      const params = await context.params;
      const body = await parseJsonBody(request);
      const item = await repo.update(
        auth.userId,
        decodeParam(params[paramName]),
        body as Partial<TInput>,
      );
      if (!item) return NextResponse.json({ error: "Not found" }, { status: 404 });
      return NextResponse.json({ item });
    } catch (error) {
      return handleApiError(error);
    }
  }

  async function DELETE(request: Request, context: Context) {
    try {
      const auth = await requireApiUser(request);
      if (!auth.ok) return auth.response;
      const params = await context.params;
      const removed = await repo.remove(auth.userId, decodeParam(params[paramName]));
      if (!removed) return NextResponse.json({ error: "Not found" }, { status: 404 });
      return NextResponse.json({ deleted: true });
    } catch (error) {
      return handleApiError(error);
    }
  }

  return { GET, PATCH, DELETE };
}
