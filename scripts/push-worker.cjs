const { Pool } = require("pg");
const webpush = require("web-push");
const { localPushTime } = require("../lib/push-time.cjs");

async function main() {
  const { DATABASE_URL, PUSH_VAPID_PUBLIC_KEY, PUSH_VAPID_PRIVATE_KEY, PUSH_VAPID_SUBJECT } = process.env;
  if (!DATABASE_URL || !PUSH_VAPID_PUBLIC_KEY || !PUSH_VAPID_PRIVATE_KEY || !PUSH_VAPID_SUBJECT) {
    throw new Error("DATABASE_URL dan ketiga variabel PUSH_VAPID wajib diatur.");
  }
  webpush.setVapidDetails(PUSH_VAPID_SUBJECT, PUSH_VAPID_PUBLIC_KEY, PUSH_VAPID_PRIVATE_KEY);
  const pool = new Pool({ connectionString: DATABASE_URL });
  let stopping = false;
  process.on("SIGTERM", () => { stopping = true; });
  process.on("SIGINT", () => { stopping = true; });
  async function deliver(endpoint) {
    const client = await pool.connect();
    try {
      await client.query("BEGIN");
      const result = await client.query(
        `SELECT * FROM push_subscriptions WHERE endpoint = $1
         AND (retry_after IS NULL OR retry_after <= now()) FOR UPDATE SKIP LOCKED`, [endpoint]);
      const row = result.rows[0];
      if (!row) { await client.query("COMMIT"); return; }
      const local = localPushTime(new Date(), row.timezone);
      if (!local.due || row.last_sent_date === local.date) { await client.query("COMMIT"); return; }
      const counts = await client.query(
        `SELECT
          (SELECT count(*)::int FROM tasks WHERE user_id = $1 AND date = $2::date AND NOT completed) AS tasks,
          (SELECT count(*)::int FROM schedules WHERE user_id = $1 AND date = $2::date) AS schedules`,
        [row.user_id, local.date]);
      const { tasks, schedules } = counts.rows[0];
      const payload = row.language === "en"
        ? { title: "CloudsDays daily reminder", body: `Today: ${tasks} unfinished tasks and ${schedules} scheduled activities.` }
        : { title: "Pengingat harian CloudsDays", body: `Hari ini ada ${tasks} tugas belum selesai dan ${schedules} jadwal.` };
      try {
        await webpush.sendNotification(row.subscription, JSON.stringify(payload), { TTL: 3600, timeout: 15000 });
        await client.query("UPDATE push_subscriptions SET last_sent_date = $2, retry_after = NULL WHERE endpoint = $1", [endpoint, local.date]);
      } catch (error) {
        if (error.statusCode === 404 || error.statusCode === 410) {
          await client.query("DELETE FROM push_subscriptions WHERE endpoint = $1", [endpoint]);
        } else {
          await client.query("UPDATE push_subscriptions SET retry_after = now() + interval '10 minutes' WHERE endpoint = $1", [endpoint]);
          console.error("Push gagal, akan dicoba lagi.", error.statusCode || "network");
        }
      }
      await client.query("COMMIT");
    } catch (error) {
      await client.query("ROLLBACK");
      console.error("Pemrosesan push gagal.", error.message);
    } finally { client.release(); }
  }
  try {
    while (!stopping) {
      const rows = await pool.query("SELECT endpoint, timezone, last_sent_date FROM push_subscriptions WHERE retry_after IS NULL OR retry_after <= now()");
      for (const row of rows.rows) {
        if (stopping) break;
        const local = localPushTime(new Date(), row.timezone);
        if (local.due && row.last_sent_date !== local.date) await deliver(row.endpoint);
      }
      if (!stopping) await new Promise(resolve => setTimeout(resolve, 60000));
    }
  } finally { await pool.end(); }
}
main().catch(error => { console.error(error.message); process.exitCode = 1; });
