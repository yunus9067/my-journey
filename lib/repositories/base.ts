import type { QueryResult } from "pg";
import { z } from "zod";
import { getPool } from "../db";
import { dateSchema, userIdSchema } from "../validation";

export type Queryable = {
  query: (text: string, values?: unknown[]) => Promise<QueryResult>;
};
type Spec<S extends z.ZodObject<z.ZodRawShape>> = {
  table: string;
  schema: S;
  key: "id" | "date" | null;
  fields: Record<string, string>;
  read?: Record<string, string>;
  numeric?: string[];
  order?: string;
  touch?: string;
};

// Table names, columns and projections come only from the static specs in this directory.
export function collection<S extends z.ZodObject<z.ZodRawShape>>(spec: Spec<S>) {
  type Entity = z.output<S>;
  type Input = z.input<S>;
  const entries = Object.entries(spec.fields);
  const keyColumn = spec.key ? spec.fields[spec.key] : null;
  const projection = entries.map(([field, column]) =>
    (spec.read?.[field] ?? column) + ' AS "' + field + '"').join(", ");
  function decode(row: Record<string, unknown>): Entity {
    const result = { ...row };
    for (const [key, value] of Object.entries(result)) {
      if (value instanceof Date) result[key] = value.toISOString();
      else if (value !== null && spec.numeric?.includes(key)) result[key] = Number(value);
    }
    return result as Entity;
  }
  function scope(userId: string, key?: string) {
    const user = userIdSchema.parse(userId);
    if (!spec.key) return { where: "user_id = $1", values: [user] };
    const value = spec.key === "date" ? dateSchema.parse(key) : z.string().min(1).max(200).parse(key);
    return { where: "user_id = $1 AND " + keyColumn + " = $2", values: [user, value] };
  }
  async function get(userId: string, key?: string, db: Queryable = getPool()) {
    const s = scope(userId, key);
    const result = await db.query("SELECT " + projection + " FROM " + spec.table + " WHERE " + s.where, s.values);
    return result.rows[0] ? decode(result.rows[0]) : null;
  }
  async function list(userId: string, db: Queryable = getPool()) {
    const result = await db.query("SELECT " + projection + " FROM " + spec.table +
      " WHERE user_id = $1" + (spec.order ? " ORDER BY " + spec.order : ""), [userIdSchema.parse(userId)]);
    return result.rows.map(decode);
  }
  async function insert(userId: string, input: Input, mode: "create" | "ignore" | "upsert", db: Queryable) {
    const data = spec.schema.parse(input) as Record<string, unknown>;
    const present = entries.filter(([field]) => data[field] !== undefined);
    const columns = ["user_id", ...present.map(([, column]) => column)];
    const values = [userIdSchema.parse(userId), ...present.map(([field]) => data[field])];
    const placeholders = values.map((_, index) => "$" + (index + 1));
    const conflict = ["user_id", ...(keyColumn ? [keyColumn] : [])].join(", ");
    const changes = present.filter(([field]) => field !== spec.key && field !== "createdAt" && field !== "updatedAt")
      .map(([, column]) => column + " = EXCLUDED." + column);
    const touch = spec.fields.updatedAt ?? spec.touch;
    if (touch) changes.push(touch + " = now()");
    let suffix = "";
    if (mode === "ignore") suffix = " ON CONFLICT (" + conflict + ") DO NOTHING";
    if (mode === "upsert") suffix = " ON CONFLICT (" + conflict + ") DO UPDATE SET " +
      (changes.length ? changes.join(", ") : "user_id = EXCLUDED.user_id");
    const result = await db.query("INSERT INTO " + spec.table + " (" + columns.join(", ") + ") VALUES (" +
      placeholders.join(", ") + ")" + suffix + " RETURNING " + projection, values);
    return result.rows[0] ? decode(result.rows[0]) : null;
  }
  async function create(userId: string, input: Input, db: Queryable = getPool()) {
    return (await insert(userId, input, "create", db))!;
  }
  async function upsert(userId: string, input: Input, db: Queryable = getPool()) {
    return (await insert(userId, input, "upsert", db))!;
  }
  async function insertIfMissing(userId: string, input: Input, db: Queryable = getPool()) {
    return insert(userId, input, "ignore", db);
  }
  async function update(userId: string, key: string | undefined, patch: Partial<Input>, db: Queryable = getPool()) {
    const s = scope(userId, key);
    const data = spec.schema.partial().parse(patch) as Record<string, unknown>;
    const present = entries.filter(([field]) => field !== spec.key && field !== "createdAt" &&
      field !== "updatedAt" && data[field] !== undefined);
    const values: unknown[] = [...s.values];
    const changes = present.map(([field, column]) => { values.push(data[field]); return column + " = $" + values.length; });
    const touch = spec.fields.updatedAt ?? spec.touch;
    if (touch && changes.length) changes.push(touch + " = now()");
    if (!changes.length) return get(userId, key, db);
    const result = await db.query("UPDATE " + spec.table + " SET " + changes.join(", ") + " WHERE " +
      s.where + " RETURNING " + projection, values);
    return result.rows[0] ? decode(result.rows[0]) : null;
  }
  async function remove(userId: string, key?: string, db: Queryable = getPool()) {
    const s = scope(userId, key);
    const result = await db.query("DELETE FROM " + spec.table + " WHERE " + s.where, s.values);
    return (result.rowCount ?? 0) > 0;
  }
  return { get, list, create, update, remove, upsert, insertIfMissing };
}

export function singleton<S extends z.ZodObject<z.ZodRawShape>>(spec: Omit<Spec<S>, "key">) {
  const repo = collection({ ...spec, key: null });
  return {
    get: (userId: string, db?: Queryable) => repo.get(userId, undefined, db),
    create: repo.create, upsert: repo.upsert, insertIfMissing: repo.insertIfMissing,
    update: (userId: string, patch: Partial<z.input<S>>, db?: Queryable) => repo.update(userId, undefined, patch, db),
    remove: (userId: string, db?: Queryable) => repo.remove(userId, undefined, db),
  };
}
