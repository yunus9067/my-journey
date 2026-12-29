"use client";

import { useEffect, useState } from "react";
import { Bell } from "lucide-react";
import { useLanguage } from "@/hooks/use-language";
import { disableDailyPush, enableDailyPush, pushState } from "@/lib/push-client";

export function DailyPushSettings() {
  const { lang } = useLanguage();
  const en = lang === "en";
  const [state, setState] = useState<{ supported: boolean; configured: boolean; enabled: boolean } | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  useEffect(() => {
    let active = true;
    pushState().then(value => { if (active) setState(value); })
      .catch(() => { if (active) setMessage(en ? "Could not load notification settings." : "Pengaturan notifikasi gagal dimuat."); });
    return () => { active = false; };
  }, [en]);

  async function toggle() {
    if (!state || busy) return;
    setBusy(true); setMessage("");
    try {
      if (state.enabled) await disableDailyPush();
      else await enableDailyPush(lang);
      setState(await pushState());
    } catch (error) {
      const denied = error instanceof Error && error.message === "permission";
      setMessage(denied
        ? (en ? "Allow notifications in your browser settings to continue." : "Izinkan notifikasi di pengaturan browser untuk melanjutkan.")
        : (en ? "Could not update notifications. Please try again." : "Notifikasi gagal diperbarui. Coba lagi."));
    } finally { setBusy(false); }
  }

  return <section className="space-y-4 rounded-2xl border border-line bg-surface p-5 sm:p-6">
    <div className="flex items-start gap-3">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-lavender"><Bell size={20} /></span>
      <div><h2 className="text-lg font-bold">{en ? "Daily notifications" : "Notifikasi harian"}</h2>
        <p className="mt-1 text-sm text-muted">{en ? "Get a summary of today's tasks and schedules at 19:00 in your device's time zone, even when the site is closed." : "Terima ringkasan tugas dan jadwal hari ini pukul 19.00 sesuai zona waktu perangkat, termasuk saat situs ditutup."}</p></div>
    </div>
    {state && !state.supported && <p className="text-sm text-muted">{en ? "Web Push is unavailable in this browser. Use a supported browser over HTTPS. On iPhone, add the site to the Home Screen first." : "Web Push tidak tersedia di browser ini. Gunakan browser yang mendukung HTTPS. Di iPhone, tambahkan situs ke Layar Utama terlebih dahulu."}</p>}
    {state?.supported && !state.configured && <p className="text-sm text-muted">{en ? "Push is not configured on the server yet." : "Push belum dikonfigurasi di server."}</p>}
    {state?.supported && state.configured && <button type="button" onClick={() => void toggle()} disabled={busy}
      aria-pressed={state.enabled} className="min-h-11 rounded-xl bg-sage px-5 text-sm font-bold text-white disabled:opacity-50">
      {busy ? (en ? "Please wait…" : "Sebentar…") : state.enabled ? (en ? "Disable on this device" : "Nonaktifkan di perangkat ini") : (en ? "Enable on this device" : "Aktifkan di perangkat ini")}
    </button>}
    {message && <p role="status" className="text-sm text-muted">{message}</p>}
  </section>;
}
