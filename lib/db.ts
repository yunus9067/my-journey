import { Pool } from "pg";

const globalDb = globalThis as typeof globalThis & { cloudsDaysPool?: Pool };

// Lazy initialization keeps database access out of Next.js build-time rendering.
export function getPool(): Pool {
  if (!globalDb.cloudsDaysPool) {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) throw new Error("DATABASE_URL belum diatur.");
    globalDb.cloudsDaysPool = new Pool({ connectionString });
  }
  return globalDb.cloudsDaysPool;
}
