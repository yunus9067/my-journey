"use client";

import Link from "next/link";
import { DailyPushSettings } from "@/components/daily-push-settings";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowLeft, Laptop, LogOut, Moon, ShieldCheck, Sun, UserRound } from "lucide-react";
import { useLanguage } from "@/hooks/use-language";
import { authClient } from "@/lib/auth-client";
import { UserAvatar } from "@/components/user-avatar";
import { AVATAR_PRESETS, type AvatarPreset } from "@/lib/profile-avatar";
import { syncUserName } from "@/lib/cloud-sync";
import { bootstrapCloud, syncPreferencesPatch } from "@/lib/cloud-sync";
import { isCloudMode, loadDeskData, mutateDeskData } from "@/lib/storage";
import type { Theme } from "@/lib/types";
import type { TranslationKey } from "@/lib/i18n";

type AccountSnapshot = {
  user: { id: string; name: string; email: string; emailVerified: boolean; image: string | null };
  providers: string[];
  googleOnly: boolean;
  canChangeEmail: boolean;
  sessions: Array<{ id: string; createdAt: string; expiresAt: string; userAgent: string | null; current: boolean }>;
};

const presetLabels: Record<AvatarPreset, TranslationKey> = {
  cloud: "Awan", "flame-lavender": "Api Lavender", coffee: "Kopi", lamp: "Lampu Meja", book: "Buku",
  star: "Bintang", moon: "Bulan", "snowflake-winter": "Salju", flower: "Bunga", cat: "Kucing",
};

function errorMessage(error: unknown, fallback: string) {
  return error instanceof Error ? error.message : fallback;
}

export function AccountSettings() {
  const { t, lang } = useLanguage();
  const [account, setAccount] = useState<AccountSnapshot | null>(null);
  const [name, setName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [uploadBusy, setUploadBusy] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);
  const [theme, setTheme] = useState<Theme>("light");
  const [busy, setBusy] = useState<"load" | "name" | "email" | "sessions" | null>("load");
  const [feedback, setFeedback] = useState<{ kind: "ok" | "error"; text: string } | null>(null);

  async function loadAccount() {
    setBusy("load");
    try {
      const response = await fetch("/api/account", { cache: "no-store" });
      if (!response.ok) throw new Error(t("Gagal memuat pengaturan akun."));
      const snapshot = await response.json() as AccountSnapshot;
      setAccount(snapshot);
      setName(snapshot.user.name);
      setImage(snapshot.user.image ?? null);
    } catch (error) {
      setFeedback({ kind: "error", text: errorMessage(error, t("Gagal memuat pengaturan akun.")) });
    } finally {
      setBusy(null);
    }
  }

  useEffect(() => {
    let active = true;
    void loadAccount();
    const applyTheme = () => {
      const stored = loadDeskData(new Date()).theme;
      const current = document.documentElement.dataset.theme;
      const next = current === "dark" ? "dark" : stored;
      if (!active) return;
      setTheme(next);
      document.documentElement.dataset.theme = next;
    };
    if (isCloudMode()) void bootstrapCloud().then(() => applyTheme());
    else applyTheme();
    return () => { active = false; };
  }, []);

  function toggleTheme() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    mutateDeskData((previous) => ({ ...previous, theme: next }));
    syncPreferencesPatch({ theme: next });
  }

  async function saveName(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = name.trim();
    if (!trimmed || !account) return;
    setBusy("name"); setFeedback(null);
    try {
      const response = await fetch("/api/profile", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: trimmed }) });
      const result = await response.json().catch(() => ({})) as { name?: string; error?: string };
      if (!response.ok || !result.name) throw new Error(result.error || t("Nama tidak berhasil disimpan."));
      const authUpdate = await authClient.updateUser({ name: result.name });
      if (authUpdate.error) throw new Error(authUpdate.error.message || t("Nama tidak berhasil disimpan."));
      const updated = { ...account, user: { ...account.user, name: result.name } };
      setAccount(updated); setName(result.name);
      mutateDeskData((previous) => ({ ...previous, nickname: result.name!, nicknameIsDefault: false }));
      syncUserName(result.name);
      setFeedback({ kind: "ok", text: t("Nama berhasil diperbarui.") });
    } catch (error) { setFeedback({ kind: "error", text: errorMessage(error, t("Nama tidak berhasil disimpan.")) }); }
    finally { setBusy(null); }
  }

  async function saveAvatarPreset(presetAvatar: AvatarPreset) {
    if (!account || uploadBusy) return;
    setUploadBusy(true); setFeedback(null);
    try {
      const response = await fetch("/api/profile", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ presetAvatar }) });
      const result = await response.json().catch(() => ({})) as { image?: string; error?: string };
      if (!response.ok || !result.image) throw new Error(result.error || t("Avatar tidak berhasil disimpan."));
      const authUpdate = await authClient.updateUser({ image: result.image });
      if (authUpdate.error) throw new Error(authUpdate.error.message || t("Avatar tidak berhasil disimpan."));
      setImage(result.image); setAccount({ ...account, user: { ...account.user, image: result.image } });
      setFeedback({ kind: "ok", text: t("Avatar berhasil diperbarui.") });
    } catch (error) { setFeedback({ kind: "error", text: errorMessage(error, t("Avatar tidak berhasil disimpan.")) }); }
    finally { setUploadBusy(false); }
  }

  async function uploadAvatar(file: File) {
    if (file.size > 2 * 1024 * 1024) { setFeedback({ kind: "error", text: t("Ukuran foto maksimal 2 MB." ) }); return; }
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) { setFeedback({ kind: "error", text: t("Pilih foto JPEG, PNG, atau WebP.") }); return; }
    setUploadBusy(true); setFeedback(null);
    let bitmap: ImageBitmap | undefined;
    try {
      bitmap = await createImageBitmap(file);
      const canvas = document.createElement("canvas"); canvas.width = 256; canvas.height = 256;
      const context = canvas.getContext("2d");
      if (!context) throw new Error(t("Browser tidak mendukung pemrosesan foto."));
      const side = Math.min(bitmap.width, bitmap.height);
      context.drawImage(bitmap, (bitmap.width - side) / 2, (bitmap.height - side) / 2, side, side, 0, 0, 256, 256);
      let blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/webp", .82));
      if (!blob || blob.type !== "image/webp") {
        blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", .82));
      }
      if (!blob || !["image/webp", "image/jpeg"].includes(blob.type)) throw new Error(t("Foto tidak dapat diproses. Coba file lain."));
      const uploadFile = new File([blob], blob.type === "image/webp" ? "avatar.webp" : "avatar.jpg", { type: blob.type });
      if (uploadFile.size > 2 * 1024 * 1024) throw new Error(t("Hasil foto masih lebih dari 2 MB. Pilih foto yang lebih kecil."));
      const form = new FormData(); form.set("file", uploadFile);
      const response = await fetch("/api/profile/avatar", { method: "POST", body: form });
      const result = await response.json().catch(() => ({})) as { image?: string; error?: string };
      if (!response.ok || !result.image) throw new Error(result.error || t("Foto gagal diunggah."));
      const authUpdate = await authClient.updateUser({ image: result.image });
      if (authUpdate.error) throw new Error(authUpdate.error.message || t("Foto gagal diunggah."));
      setImage(result.image); setAccount((current) => current ? { ...current, user: { ...current.user, image: result.image! } } : current);
      setFeedback({ kind: "ok", text: t("Foto profil berhasil diperbarui.") });
    } catch (error) { setFeedback({ kind: "error", text: errorMessage(error, t("Foto gagal diunggah.")) }); }
    finally { bitmap?.close(); setUploadBusy(false); if (fileInput.current) fileInput.current.value = ""; }
  }

  async function resetAvatar() {
    if (!account || uploadBusy) return;
    setUploadBusy(true); setFeedback(null);
    try {
      const response = await fetch("/api/profile/avatar", { method: "DELETE" });
      const result = await response.json().catch(() => ({})) as { error?: string };
      if (!response.ok) throw new Error(result.error || t("Avatar tidak berhasil dihapus."));
      const authUpdate = await authClient.updateUser({ image: null });
      if (authUpdate.error) throw new Error(authUpdate.error.message || t("Avatar tidak berhasil dihapus."));
      setImage(null); setAccount({ ...account, user: { ...account.user, image: null } });
      setFeedback({ kind: "ok", text: t("Foto dihapus. Inisial nama digunakan sebagai avatar.") });
    } catch (error) { setFeedback({ kind: "error", text: errorMessage(error, t("Avatar tidak berhasil dihapus.")) }); }
    finally { setUploadBusy(false); }
  }

  async function changeEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = newEmail.trim().toLowerCase();
    if (!account || !trimmed) return;
    if (trimmed === account.user.email.toLowerCase()) {
      setFeedback({ kind: "error", text: t("Email baru harus berbeda dari email saat ini.") });
      return;
    }
    setBusy("email"); setFeedback(null);
    const result = await authClient.changeEmail({ newEmail: trimmed, callbackURL: "/settings" });
    if (result.error) setFeedback({ kind: "error", text: result.error.message || t("Permintaan ganti email gagal.") });
    else {
      setNewEmail("");
      setFeedback({ kind: "ok", text: t("Jika alamat dapat digunakan, tautan konfirmasi akan dikirim sesuai alur verifikasi email.") });
    }
    setBusy(null);
  }

  async function revokeOthers() {
    setBusy("sessions"); setFeedback(null);
    try {
      const response = await fetch("/api/account/revoke-other-sessions", { method: "POST" });
      if (!response.ok) throw new Error(t("Sesi perangkat lain tidak berhasil diakhiri."));
      setFeedback({ kind: "ok", text: t("Sesi perangkat lain sudah diakhiri.") });
      await loadAccount();
    } catch (error) {
      setFeedback({ kind: "error", text: errorMessage(error, t("Sesi perangkat lain tidak berhasil diakhiri.")) });
    } finally {
      setBusy(null);
    }
  }

  const dateLocale = lang === "en" ? "en-US" : "id-ID";
  return <main className="desk-root settings-root min-h-[100dvh] bg-paper px-4 py-6 text-ink sm:px-6 sm:py-10" data-theme={theme}>
    <div className="mx-auto max-w-3xl space-y-5">
      <header className="flex items-center justify-between gap-4 rounded-2xl border border-line bg-surface p-4 sm:p-5">
        <div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-lavender text-ink"><UserRound size={20} /></span><div><p className="text-xs font-semibold uppercase tracking-wider text-muted">CloudsDays</p><h1 className="text-xl font-bold">{t("Pengaturan akun")}</h1></div></div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={toggleTheme} aria-label={theme === "dark" ? t("Aktifkan tema siang") : t("Aktifkan tema malam")} title={theme === "dark" ? t("Ubah ke mode terang") : t("Ubah ke Cozy Dark Mode")} className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line bg-paper text-ink transition-colors hover:bg-lavender">{theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}</button>
          <Link href="/dashboard" className="inline-flex items-center gap-2 rounded-xl border border-line bg-paper px-3 py-2 text-sm font-semibold hover:bg-lavender"><ArrowLeft size={16} />{t("Kembali")}</Link>
        </div>
      </header>
      {feedback && <p role="status" className={`rounded-xl border px-4 py-3 text-sm ${feedback.kind === "ok" ? "border-sage/30 bg-sage/10 text-ink" : "border-rose-200 bg-rose-50 text-rose-700"}`}>{feedback.text}</p>}
      {busy === "load" && !account ? <div className="rounded-2xl border border-line bg-surface p-6 text-sm text-muted">{t("Memuat pengaturan akun...")}</div> : account && <>
        <section className="space-y-5 rounded-2xl border border-line bg-surface p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-4">
            <UserAvatar name={name || account.user.name} image={image} size="lg" />
            <div><h2 className="text-lg font-bold">{t("Profil")}</h2><p className="mt-1 text-sm text-muted">{account.user.email}</p></div>
          </div>
          <form onSubmit={saveName} className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <label className="flex-1 space-y-1.5 text-sm font-semibold">{t("Nama tampilan")}<input value={name} onChange={event => setName(event.target.value)} minLength={2} maxLength={50} required className="min-h-11 w-full rounded-xl border border-line bg-paper px-3 text-ink outline-none focus:border-sage" /></label>
            <button disabled={busy !== null || name.trim() === account.user.name} className="min-h-11 rounded-xl bg-sage px-5 font-bold text-white hover:opacity-90 disabled:opacity-50">{busy === "name" ? t("Menyimpan...") : t("Simpan nama")}</button>
          </form>
          <div className="space-y-3">
            <h3 className="text-sm font-bold">{t("Avatar preset pastel")}</h3>
            <div className="grid grid-cols-5 gap-2 sm:grid-cols-10">
              {AVATAR_PRESETS.map((preset) => <button key={preset} type="button" disabled={uploadBusy} onClick={() => void saveAvatarPreset(preset)} aria-label={t(presetLabels[preset])} title={t(presetLabels[preset])} aria-pressed={image === `preset:${preset}`} className={`grid place-items-center rounded-2xl border p-2 transition hover:-translate-y-0.5 hover:bg-lavender disabled:opacity-50 ${image === `preset:${preset}` ? "border-sage bg-sage/10 ring-2 ring-sage/40" : "border-line bg-paper"}`}><UserAvatar name={name || account.user.name} image={`preset:${preset}`} size="sm" /></button>)}
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <input ref={fileInput} type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={(event) => { const file = event.currentTarget.files?.[0]; if (file) void uploadAvatar(file); }} />
            <button type="button" disabled={uploadBusy} onClick={() => fileInput.current?.click()} className="min-h-10 rounded-xl border border-line bg-paper px-4 text-sm font-semibold hover:bg-lavender disabled:opacity-50">{uploadBusy ? t("Memproses foto...") : t("Upload foto")}</button>
            <button type="button" disabled={uploadBusy || !image} onClick={() => void resetAvatar()} className="min-h-10 rounded-xl border border-line bg-paper px-4 text-sm font-semibold text-muted hover:bg-lavender disabled:opacity-50">{t("Hapus foto / pakai inisial")}</button>
          </div>
        </section>
        <DailyPushSettings />
        <section className="space-y-4 rounded-2xl border border-line bg-surface p-5 sm:p-6">
          <div><h2 className="text-lg font-bold">{t("Ganti email")}</h2><p className="mt-1 text-sm text-muted">{t("Email baru aktif setelah verifikasi selesai.")}</p></div>
          {account.googleOnly ? <p className="rounded-xl border border-lavender bg-lavender/40 p-4 text-sm">{t("Akun ini hanya terhubung ke Google. Kelola email melalui Google agar akses akun tetap cocok.")}</p> : !account.canChangeEmail ? <p className="rounded-xl border border-lavender bg-lavender/40 p-4 text-sm">{t("Pengiriman email verifikasi belum tersedia. Hubungi pengelola CloudsDays.")}</p> : <form onSubmit={changeEmail} className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <label className="flex-1 space-y-1.5 text-sm font-semibold">{t("Email baru")}<input type="email" autoComplete="email" value={newEmail} onChange={event => setNewEmail(event.target.value)} required className="min-h-11 w-full rounded-xl border border-line bg-paper px-3 text-ink outline-none focus:border-sage" /></label>
            <button disabled={busy !== null} className="min-h-11 rounded-xl bg-sage px-5 font-bold text-white hover:opacity-90 disabled:opacity-50">{busy === "email" ? t("Mengirim...") : t("Kirim tautan verifikasi")}</button>
          </form>}
          <p className="text-xs text-muted">{t("Akun Google-only tidak diubah melalui formulir ini.")}</p>
        </section>
        <section className="space-y-4 rounded-2xl border border-line bg-surface p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-lg font-bold">{t("Sesi dan perangkat")}</h2><p className="mt-1 text-sm text-muted">{t("Token sesi tidak ditampilkan.")}</p></div><button type="button" onClick={() => void revokeOthers()} disabled={busy !== null || account.sessions.filter(session => !session.current).length === 0} className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-line bg-paper px-4 text-sm font-semibold hover:bg-lavender disabled:opacity-50"><LogOut size={15} />{busy === "sessions" ? t("Mengakhiri...") : t("Keluar dari perangkat lain")}</button></div>
          <div className="space-y-2">{account.sessions.map(session => <article key={session.id} className="flex items-start gap-3 rounded-xl border border-line bg-paper p-3"><span className="mt-0.5 text-muted"><Laptop size={18} /></span><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><strong className="text-sm">{session.current ? t("Perangkat ini") : t("Perangkat aktif")}</strong>{session.current && <span className="rounded-full bg-sage/15 px-2 py-0.5 text-[11px] font-bold text-sage">{t("Sesi saat ini")}</span>}</div><p className="mt-1 break-words text-xs text-muted">{session.userAgent || t("Perangkat tidak diketahui")}</p><p className="mt-1 text-xs text-muted">{t("Berakhir")}: {new Intl.DateTimeFormat(dateLocale, { dateStyle: "medium", timeStyle: "short" }).format(new Date(session.expiresAt))}</p></div></article>)}{account.sessions.length === 0 && <p className="text-sm text-muted">{t("Tidak ada sesi aktif.")}</p>}</div>
          <p className="flex items-center gap-2 text-xs text-muted"><ShieldCheck size={15} />{t("Daftar sesi hanya memuat informasi perangkat dan masa berlaku.")}</p>
        </section>
      </>}
    </div>
  </main>;
}
