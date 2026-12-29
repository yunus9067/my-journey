# Notifikasi harian

Pengguna mengaktifkan Web Push melalui Pengaturan akun pada tiap perangkat. Worker memeriksa pengingat setiap menit dan mengirim ringkasan tugas yang belum selesai serta jumlah jadwal hari itu mulai pukul 19.00 menurut zona waktu terakhir perangkat. Jika server mati pada pukul 19.00, worker dapat mengirim sampai akhir hari setempat. Zona waktu diperbarui ketika dashboard dibuka. Pengiriman bergantung pada izin browser dan layanan push browser.

## Konfigurasi server

1. Jalankan `npm ci` lalu buat pasangan VAPID dengan `npx web-push generate-vapid-keys`. Simpan kunci secara permanen di pengelola rahasia. Jangan commit kunci privat.
2. Atur `PUSH_VAPID_PUBLIC_KEY`, `PUSH_VAPID_PRIVATE_KEY`, dan `PUSH_VAPID_SUBJECT` pada aplikasi dan worker. Contoh subject adalah `mailto:admin@example.com` dengan alamat pengelola yang valid.
3. Atur `BETTER_AUTH_URL` ke origin HTTPS publik aplikasi dan `DATABASE_URL` ke database yang sama untuk aplikasi dan worker.
4. Jalankan migrasi `npm run db:migrate` dengan `DATABASE_URL` di lingkungan atau `.env` sebelum memulai worker. Skema autentikasi harus sudah tersedia.
5. Jalankan `npm run push:worker` sebagai proses yang terus hidup. Untuk Docker Compose, simpan variabel pada `.env` di samping berkas Compose, jalankan migrasi terhadap database, lalu jalankan `docker compose --profile push up -d --build`. Pastikan `DATABASE_URL` memakai host `db` untuk koneksi dari container.

Di browser, buka Pengaturan akun dan aktifkan notifikasi. HTTPS diperlukan kecuali pada localhost. Di iPhone/iPad, instal situs ke Layar Utama pada versi OS yang mendukung Web Push, lalu aktifkan dari aplikasi tersebut. Setiap perangkat harus memberi izin sendiri. Mengganti pasangan VAPID mengharuskan pengguna berlangganan ulang.

Worker menyimpan tanggal pengiriman terakhir per langganan untuk mencegah pengiriman berulang dalam satu hari. Langganan yang kedaluwarsa dihapus saat layanan push mengembalikan 404 atau 410. Pengguna dapat menonaktifkan notifikasi di perangkat melalui pengaturan.
