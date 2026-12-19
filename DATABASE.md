# CloudsDays — lapisan data PostgreSQL

Lapisan ini berjalan di server Node.js. UI dan key `localStorage` yang ada tetap digunakan tanpa perubahan. Belum ada route API atau integrasi akun dalam fase ini.

## Migrasi

Gunakan PostgreSQL 16 dan atur `DATABASE_URL` di lingkungan proses atau file `.env` lokal.

```sh
npm run db:migrate
npm run typecheck
npm run build
```

Migrasi membaca `db/schema.sql` dalam satu transaksi. Menjalankannya kembali tidak membuat tabel atau indeks ganda. Migrasi ini membuat skema awal dan tidak mengubah definisi tabel lama.

Untuk Docker, jalankan migrasi dari image atau tahap yang memuat `scripts/migrate.cjs`, `db/schema.sql`, dan dependency `pg`. Output standalone Next.js berada di `.next/standalone`; salin juga `.next/static` dan `public` saat membuat image aplikasi. Jangan menyalin `.env` ke image.

## Repository

Impor dari kode server melalui `lib/repositories`. Semua operasi menerima `userId` sebagai argumen pertama. Identitas ini disediakan oleh lapisan aplikasi yang memanggil repository.

```ts
import { tasks, markers, preferences } from "@/lib/repositories";

const task = await tasks.create(userId, {
  id: "task-1", date: "2026-12-20", title: "Review bab 3", done: false,
});
await tasks.update(userId, task.id, { done: true });
const all = await tasks.list(userId);
await markers.upsert(userId, {
  date: "2026-12-20", highlighter: "sage", completedSticker: null, mood: "focused",
});
await preferences.upsert(userId, { seasonPref: "auto", lang: "id", theme: "light" });
await tasks.remove(userId, task.id);
```

Koleksi `tasks`, `schedules`, `notes`, `markers`, dan `focusSessions` menyediakan `list`, `get`, `create`, `update`, `remove`, dan `upsert`. Kunci penanda adalah tanggal; koleksi lain memakai ID lokal. `preferences` dan `focusTimer` menyediakan operasi singleton tanpa kunci tambahan. Tipe dan validasi tersedia di `lib/validation.ts`.

Streak tetap dihitung dari checklist dan penanda tanggal. Status timer aktif disimpan terpisah dari riwayat sesi fokus.

## Impor data lokal

`importLocal(userId, snapshot)` dari `lib/repositories/import-local` menerima objek berikut dari lapisan pemanggil.

```ts
{
  desk: parsedDeskData, // isi JSON dari aturharimu-desk-v1
  seasonPref: "auto",  // nilai aturharimu_season_pref
  lang: "id",          // nilai cloudsdays_lang
  showCommemorations: true,
  focusTimer: parsedFocusTimer, // opsional
  focusSessions: parsedFocusSessions, // opsional, riwayat sesi dengan id dan startedAt
}
``

Impor dilakukan dalam satu transaksi dan ditandai per pengguna di `local_imports`. Pemanggilan ulang mengembalikan `{ imported: false }`. Baris yang sudah ada tidak ditimpa. Fungsi ini tidak mengubah penyimpanan browser.

`focusTimer` masuk ke `focus_timer_state` sebagai status timer saat ini. Riwayat sesi yang tersedia dikirim melalui `focusSessions` ke `focus_sessions`, dengan `id`, `startedAt`, `durationSeconds`, dan `endedAt` opsional. Status timer saja tidak cukup untuk merekonstruksi riwayat sesi, sehingga impor tidak membuat sesi sintetis. Penanda `local_imports` ikut dibatalkan jika transaksi gagal.
