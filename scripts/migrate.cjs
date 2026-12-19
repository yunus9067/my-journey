const { Pool } = require("pg");
const fs = require("node:fs/promises");
const path = require("node:path");

async function migrate() {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL belum diatur.");
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  let client;
  try {
    const sql = await fs.readFile(path.join(__dirname, "..", "db", "schema.sql"), "utf8");
    client = await pool.connect();
    await client.query("BEGIN");
    await client.query("SELECT pg_advisory_xact_lock($1)", [72193615]);
    await client.query(sql);
    await client.query("COMMIT");
    console.log("Migrasi CloudsDays selesai.");
  } catch (error) {
    if (client) await client.query("ROLLBACK");
    throw error;
  } finally {
    client?.release();
    await pool.end();
  }
}
migrate().catch(error => { console.error(error.message); process.exitCode = 1; });
