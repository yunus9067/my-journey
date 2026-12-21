export type Language = "id" | "en";
export const LANGUAGE_STORAGE_KEY = "cloudsdays_lang";

export const welcomeMessages = {
  id: {
    headlines: ["Semoga harimu menyenangkan.", "Satu halaman dulu, pelan-pelan.", "Nggak perlu buru-buru hari ini."],
    greetings: ["Selamat pagi, {name}", "Selamat siang, {name}", "Selamat sore, {name}", "Selamat malam, {name}"],
    general: ["Menyiapkan meja belajarmu…", "Hari mendung juga punya cahayanya sendiri.", "Siap kapan pun kamu siap.", "Jangan lupa minum & jeda sebentar."],
    seasons: {
      winter: "Tetap hangat hari ini.", spring: "Halaman baru buat tumbuh pelan-pelan.",
      summer: "Ambil sedikit cahaya hari ini.", fall: "Suasana tenang buat hari yang kalem.",
    },
    skip: "Ketuk untuk lewati",
  },
  en: {
    headlines: ["Have a nice day.", "One page at a time.", "Take your time today."],
    greetings: ["Good morning, {name}", "Good afternoon, {name}", "Good evening, {name}"],
    general: ["Setting up your study desk…", "Even cloudy days have soft light.", "Ready when you are.", "Take a breath and pace yourself."],
    seasons: {
      winter: "Stay warm and cozy.", spring: "A fresh page to bloom.",
      summer: "Catch a little sunshine.", fall: "A quiet moment for a calm day.",
    },
    skip: "Tap to skip",
  },
} as const;

// Keys are the Indonesian UI labels. User-entered text never passes through this dictionary.
export const messages = {
  "Meja Belajar": "Study Desk", "Keluar": "Sign Out", "Hari Ini": "Today",
  "Jadwal": "Schedule", "Catatan": "Notes", "Arsip": "Archive", "Tanggal": "Date", "Meja": "Desk",
  "Selamat pagi": "Good morning", "Selamat siang": "Good afternoon",
  "Selamat sore": "Good afternoon", "Selamat malam": "Good evening",
  "Tidak ada kegiatan tersisa hari ini": "No tasks left today",
  "1 kegiatan tersisa hari ini": "1 task left today",
  "{n} kegiatan tersisa hari ini": "{n} tasks left today",
  "Tema (Siang)": "Theme (Day)", "Tema (Malam)": "Theme (Night)",
  "Mode Fokus": "Focus Mode", "Buka Buku": "Open Book", "Terdekat": "Upcoming",
  "Belum ada jadwal berikutnya.": "No upcoming schedule.",
  "+ Tambah jadwal": "+ Add schedule", "Berikutnya": "Next",
  "Catatan Cepat": "Quick Note", "{n} Hari": "{n} Days", "1 Hari": "1 Day",
  "Tambah": "Add", "Memuat tanggal...": "Loading date...",
  "Otomatis (Ikut Bulan)": "Auto (Follow Month)",
  "Des–Feb": "Dec–Feb", "Mar–Mei": "Mar–May", "Jun–Agu": "Jun–Aug", "Sep–Nov": "Sep–Nov",
  "Pilih tema musim, saat ini": "Choose season, currently", "Pilihan tema musim": "Season choices",
  "Aktifkan tema terang": "Enable light theme", "Aktifkan Cozy Dark Mode": "Enable Cozy Dark Mode",
  "Aktifkan tema siang": "Enable day theme", "Aktifkan tema malam": "Enable night theme",
  "Ubah ke mode terang": "Switch to light mode", "Ubah ke Cozy Dark Mode": "Switch to Cozy Dark Mode",
  "Nyalakan tema siang": "Enable day theme", "Nyalakan tema malam": "Enable night theme",
  "Teman": "Friend", "Buka kontrol Mode Fokus": "Open Focus Mode controls",
  "Pilih durasi dan nikmati waktu fokusmu.": "Choose a duration and enjoy your focus time.",
  "{n} menit": "{n} min", "Jeda": "Pause", "Lanjut": "Resume", "Mulai": "Start",
  "Buka buku Journey": "Open Journey book", "Edit catatan cepat": "Edit quick note",
  "Klik untuk menulis catatan...": "Click to write a note...",
  "{n} dari 7 hari aktif": "{n} of 7 active days", "Tutup dialog": "Close dialog",
  "Tambah kegiatan": "Add activity", "Isi judulnya dulu, ya.": "Please enter a title.",
  "Pilih jam belajar dulu, ya.": "Please select a study time.",
  "Jenis kegiatan": "Activity type", "Tugas / Checklist": "Task / Checklist",
  "Jadwal Belajar": "Study Schedule", "Judul": "Title", "Contoh: Review bab 4": "Example: Review chapter 4",
  "Jam": "Time", "Warna": "Color", "Simpan": "Save", "Kuning": "Yellow",
  "Sage": "Sage", "Peach": "Peach", "Lavender": "Lavender",
  "JOURNAL HARIAN": "DAILY JOURNAL", "Lebih Seru": "More Fun",
  "Tracker kegiatan, jadwal belajar, dan catatan cepat dalam satu buku journey yang hangat.": "Track activities, study schedules, and quick notes in one cozy journey book.",
  "Lanjut dengan Google": "Continue with Google", "atau masuk dengan email": "or sign in with email",
  "atau": "or", "Nama Panggilan": "Nickname", "(opsional)": "(optional)", "Nama kamu": "Your name",
  "Minimal 6 karakter": "At least 6 characters", "Sembunyikan password": "Hide password",
  "Tampilkan password": "Show password", "Sebentar...": "Please wait...",
  "Daftar Akun": "Create Account", "Masuk": "Sign In", "Daftar": "Sign Up",
  "Sudah punya akun?": "Already have an account?", "Belum punya akun?": "Don't have an account?",
  "Masukkan alamat email yang valid, ya.": "Enter a valid email address.",
  "Password minimal 6 karakter, ya.": "Password must be at least 6 characters.",
  "Pratinjau Dashboard": "Dashboard Preview", "Buka Mode Fokus di Meja Belajar": "Open Focus Mode at Study Desk",
  "Fokus": "Focus", "Mood Fokus": "Focus Mood", "Coba klik!": "Try clicking!",
  "Semua selesai": "All done", "Progres kegiatan": "Activity progress",
  "Review bab 3": "Review chapter 3", "Latihan soal": "Practice questions", "Rapikan catatan": "Organize notes",
  "Matematika": "Mathematics", "Fisika": "Physics", "Bawa buku latihan untuk besok!": "Bring the workbook tomorrow!",
  "Min": "Sun", "Sen": "Mon", "Sel": "Tue", "Rab": "Wed", "Kam": "Thu", "Jum": "Fri", "Sab": "Sat",
  "Bulan sebelumnya": "Previous month", "Bulan berikutnya": "Next month", "Bulan Ini": "This Month",
  "Kalender bulanan": "Monthly calendar", "Kalender bulanan mobile": "Mobile monthly calendar",
  "Selesai": "Done", "Penting": "Important", "Belajar": "Study", "Hari besar": "Holiday",
  "Peringatan": "Commemoration", "Sembunyikan hari peringatan": "Hide commemorations",
  "Tampilkan hari peringatan": "Show commemorations", "Hari besar tanggal ini": "Holidays on this date",
  "Libur Nasional": "National Holiday", "Cuti Bersama": "Collective Leave",
  "Penanda": "Markers", "Hapus stabilo": "Clear highlight", "Senang": "Happy", "Tenang": "Calm",
  "Lelah": "Tired", "Toggle stiker bintang": "Toggle star sticker", "Stiker bintang": "Star sticker",
  "Otomatis": "Automatic", "Checklist Harian": "Daily Checklist", "Progres checklist": "Checklist progress",
  "Belum ada tugas untuk tanggal ini.": "No tasks for this date.", "Tambah tugas": "Add task",
  "Tambah tugas...": "Add task...", "Ya, hapus": "Yes, delete", "Hapus tugas": "Delete task",
  "Belum ada jadwal belajar.": "No study schedule yet.", "Edit jadwal": "Edit schedule",
  "Tambah jadwal...": "Add schedule...", "Tambah jadwal": "Add schedule",
  "Minggu sebelumnya": "Previous week", "Minggu berikutnya": "Next week", "Minggu Ini": "This Week",
  "+ Jadwal": "+ Schedule", "Edit catatan": "Edit note", "Catatan baru": "New note", "Catatan Baru": "New Note",
  "Cari catatan...": "Search notes...", "Cari catatan": "Search notes", "Semua": "All",
  "Pribadi": "Personal", "Ide": "Ideas", "Disematkan": "Pinned", "Tersimpan": "Saved",
  "Tambah catatan baru": "Add new note", "Belum ada catatan yang cocok.": "No matching notes.",
  "Isi": "Content", "Kategori": "Category", "Sematkan ke Meja Belajar": "Pin to Study Desk",
  "Judul catatan perlu diisi.": "Please enter a note title.", "Hapus": "Delete", "Batal": "Cancel",
  "Lengkapi judul, tanggal, dan jam terlebih dahulu.": "Enter a title, date, and time first.",
  "Jam selesai perlu setelah jam mulai.": "End time must be after start time.",
  "Nama sesi belajar": "Study session name", "Catatan (opsional)": "Note (optional)",
  "Rekap Mood": "Mood Summary", "Per Bulan": "By Month", "Arsip Journey": "Journey Archive",
  "Tugas selesai": "Tasks completed", "Sesi belajar": "Study sessions", "Hari ditandai": "Marked days",
  "Arsip akan terisi saat kamu mulai menulis journey.": "Your archive will fill as you write in your journey.",
  "Kembali ke Meja Belajar": "Back to Study Desk", "Tab buku Journey": "Journey book tabs",
  "Memuat buku journey": "Loading journey book", "Menyiapkan buku journey...": "Preparing your journey book...",
  "Lompat ke hari ini": "Jump to today", "Streak": "Streak",
  "Pengaturan akun": "Account settings", "Kembali": "Back", "Gagal memuat pengaturan akun.": "Could not load account settings.",
  "Nama tampilan": "Display name", "Menyimpan...": "Saving...", "Simpan nama": "Save name", "Nama tidak berhasil disimpan.": "Could not save the name.",
  "Nama berhasil diperbarui.": "Name updated.", "Ganti email": "Change email", "Email baru aktif setelah verifikasi selesai.": "The new email becomes active after verification.",
  "Akun ini hanya terhubung ke Google. Kelola email melalui Google agar akses akun tetap cocok.": "This account is connected only to Google. Manage its email through Google to keep account access connected.",
  "Pengiriman email verifikasi belum tersedia. Hubungi pengelola CloudsDays.": "Verification email delivery is unavailable. Contact the CloudsDays administrator.",
  "Email baru": "New email", "Mengirim...": "Sending...", "Kirim tautan verifikasi": "Send verification link",
  "Akun Google-only tidak diubah melalui formulir ini.": "Google-only account email cannot be changed here.", "Email baru harus berbeda dari email saat ini.": "The new email must differ from the current email.",
  "Permintaan ganti email gagal.": "Email change request failed.", "Jika alamat dapat digunakan, tautan konfirmasi akan dikirim sesuai alur verifikasi email.": "If the address is available, confirmation links will be sent through the email verification flow.",
  "Sesi dan perangkat": "Sessions and devices", "Token sesi tidak ditampilkan.": "Session tokens are never shown.", "Mengakhiri...": "Signing out...",
  "Keluar dari perangkat lain": "Sign out other devices", "Sesi perangkat lain tidak berhasil diakhiri.": "Could not sign out other devices.", "Sesi perangkat lain sudah diakhiri.": "Other device sessions have been signed out.",
  "Perangkat ini": "This device", "Perangkat aktif": "Active device", "Sesi saat ini": "Current session", "Perangkat tidak diketahui": "Unknown device",
  "Berakhir": "Expires", "Tidak ada sesi aktif.": "No active sessions.", "Daftar sesi hanya memuat informasi perangkat dan masa berlaku.": "The session list only includes device and expiry information.",
  "Memuat pengaturan akun...": "Loading account settings...", "Profil": "Profile",
  "Avatar preset pastel": "Pastel avatar presets", "Upload foto": "Upload photo", "Memproses foto...": "Processing photo...",
  "Hapus foto / pakai inisial": "Remove photo / use initials", "Ukuran foto maksimal 2 MB.": "Photo size must be 2 MB or less.",
  "Pilih foto JPEG, PNG, atau WebP.": "Choose a JPEG, PNG, or WebP photo.", "Browser tidak mendukung pemrosesan foto.": "This browser cannot process the photo.",
  "Foto tidak dapat diproses. Coba file lain.": "Could not process the photo. Try another file.", "Hasil foto masih lebih dari 2 MB. Pilih foto yang lebih kecil.": "The processed photo is still over 2 MB. Choose a smaller photo.",
  "Foto gagal diunggah.": "Photo upload failed.", "Foto profil berhasil diperbarui.": "Profile photo updated.", "Avatar tidak berhasil disimpan.": "Could not save the avatar.",
  "Avatar berhasil diperbarui.": "Avatar updated.", "Avatar tidak berhasil dihapus.": "Could not remove the avatar.", "Foto dihapus. Inisial nama digunakan sebagai avatar.": "Photo removed. Your initial is now used as the avatar.",
  "Awan": "Cloud", "Api Lavender": "Lavender Flame", "Kopi": "Coffee", "Lampu Meja": "Desk Lamp", "Buku": "Book",
  "Bintang": "Star", "Bulan": "Moon", "Salju": "Snowflake", "Bunga": "Flower", "Kucing": "Cat",
  "Statistik": "Stats", "Statistik Belajar Mingguan": "Weekly Study Statistics", "Memuat statistik...": "Loading statistics...",
  "Statistik belum dapat dimuat. Coba lagi sebentar.": "Statistics could not be loaded. Please try again shortly.", "Total Fokus": "Total Focus",
  "Checklist Selesai": "Checklist Completed", "Hari Terproduktif": "Most Productive Day", "sesi selesai": "completed sessions",
  "tugas": "tasks", "fokus dan checklist terbanyak": "most focus and completed tasks", "Belum ada aktivitas": "No activity yet",
  "fokus dibanding minggu lalu": "focus compared with last week", "Checklist": "Checklist", "Grafik fokus dan checklist selama tujuh hari": "Focus and checklist chart for seven days",
  "menit fokus": "focus minutes", "Belum ada sesi fokus atau checklist minggu ini. Mulai satu sesi kecil di Mode Fokus, lalu statistikmu akan muncul di sini.": "No focus sessions or checklist activity this week yet. Start a short Focus Mode session and your stats will appear here.",
  "Kustomisasi Meja": "Desk Customization", "Atur": "Customize", "Tema Musim": "Season Theme", "Warna Sampul": "Book Cover Color",
  "Stiker Sampul": "Book Stickers", "Pratinjau Sampul": "Cover Preview", "Reset Default": "Reset to Default",
  "Spring": "Spring", "Summer": "Summer", "Autumn": "Autumn", "Winter": "Winter", "Slate Blue": "Slate Blue",
  "Dusty Rose": "Dusty Rose", "Terracotta": "Terracotta", "Sand": "Sand", "Kiri atas": "Top left", "Kanan atas": "Top right",
  "Kiri bawah": "Bottom left", "Kanan bawah": "Bottom right",
  "Daun": "Leaf", "Pita": "Ribbon",
  "Ikut bulan perangkat": "Follow device month", "Pratinjau tema musim": "Season theme preview",
} as const;

export type TranslationKey = keyof typeof messages;
export type TranslationValues = Record<string, string | number>;
export function translate(lang: Language, key: string, values: TranslationValues = {}): string {
  const entry = messages[key as TranslationKey];
  const text = lang === "en" && entry ? entry : key;
  return text.replace(/\{(\w+)\}/g, (match, name: string) => String(values[name] ?? match));
}
export function localeForLanguage(lang: Language) { return lang === "en" ? "en-US" : "id-ID"; }
export function remainingLabel(lang: Language, count: number) {
  return translate(lang, count === 0 ? "Tidak ada kegiatan tersisa hari ini" :
    count === 1 ? "1 kegiatan tersisa hari ini" : "{n} kegiatan tersisa hari ini", { n: count });
}
export function daysLabel(lang: Language, count: number) {
  return translate(lang, count === 1 ? "1 Hari" : "{n} Hari", { n: count });
}
export function displayNickname(lang: Language, name?: string, isDefault?: boolean) {
  return !name || (isDefault ?? name === "Teman") ? translate(lang, "Teman") : name;
}
