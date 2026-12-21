"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import type {
  AdminUserFilter,
  AdminUserRow,
  AdminUsersPayload,
} from "../lib/admin";

interface AdminPanelProps {
  adminEmail: string;
  initialData: AdminUsersPayload;
}

const FILTER_OPTIONS: { value: AdminUserFilter; label: string }[] = [
  { value: "all", label: "Semua" },
  { value: "unverified", label: "Belum Verifikasi" },
  { value: "verified", label: "Terverifikasi" },
];

function formatDateWib(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "-";
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Jakarta",
  }).format(date);
}

function formatProvider(provider: string): string {
  if (provider === "google") return "Google";
  if (provider === "credential") return "Email";
  return provider;
}

export function AdminPanel({ adminEmail, initialData }: AdminPanelProps) {
  const [data, setData] = useState<AdminUsersPayload>(initialData);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<AdminUserFilter>("all");
  const [loading, setLoading] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [confirmTarget, setConfirmTarget] = useState<AdminUserRow | null>(null);
  const [emailTarget, setEmailTarget] = useState<AdminUserRow | null>(null);
  const [emailValue, setEmailValue] = useState("");
  const [manualVerified, setManualVerified] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "ok" | "error";
    text: string;
  } | null>(null);

  async function loadUsers(nextQuery: string, nextStatus: AdminUserFilter) {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (nextQuery.trim()) params.set("q", nextQuery.trim());
      if (nextStatus !== "all") params.set("status", nextStatus);

      const res = await fetch(`/api/admin/users?${params.toString()}`, {
        cache: "no-store",
      });
      if (!res.ok) {
        const err = (await res.json().catch(() => null)) as {
          error?: string;
        } | null;
        throw new Error(err?.error || "Gagal memuat daftar pengguna.");
      }

      const payload = (await res.json()) as AdminUsersPayload;
      setData(payload);
    } catch (error) {
      setFeedback({
        type: "error",
        text:
          error instanceof Error
            ? error.message
            : "Terjadi kesalahan saat memuat data.",
      });
    } finally {
      setLoading(false);
    }
  }

  function handleSearchSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);
    void loadUsers(query, status);
  }

  function handleFilterChange(nextStatus: AdminUserFilter) {
    setStatus(nextStatus);
    setFeedback(null);
    void loadUsers(query, nextStatus);
  }

  function handleResetFilters() {
    setQuery("");
    setStatus("all");
    setFeedback(null);
    void loadUsers("", "all");
  }

  async function handleToggleVerified(user: AdminUserRow) {
    setBusyId(user.id);
    setFeedback(null);
    try {
      const nextValue = !user.emailVerified;
      const res = await fetch(`/api/admin/users/${encodeURIComponent(user.id)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ emailVerified: nextValue }),
      });
      if (!res.ok) {
        const err = (await res.json().catch(() => null)) as {
          error?: string;
        } | null;
        throw new Error(err?.error || "Gagal memperbarui status verifikasi.");
      }
      setFeedback({
        type: "ok",
        text: nextValue
          ? `${user.email} ditandai terverifikasi.`
          : `Verifikasi ${user.email} dicabut.`,
      });
      await loadUsers(query, status);
    } catch (error) {
      setFeedback({
        type: "error",
        text:
          error instanceof Error
            ? error.message
            : "Gagal memperbarui status pengguna.",
      });
    } finally {
      setBusyId(null);
    }
  }

  async function handleConfirmDelete() {
    if (!confirmTarget) return;
    const target = confirmTarget;
    setBusyId(target.id);
    setFeedback(null);
    try {
      const res = await fetch(`/api/admin/users/${encodeURIComponent(target.id)}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const err = (await res.json().catch(() => null)) as {
          error?: string;
        } | null;
        throw new Error(err?.error || "Gagal menghapus akun.");
      }
      setConfirmTarget(null);
      setFeedback({
        type: "ok",
        text: `Akun ${target.email} beserta login dan sesinya berhasil dihapus.`,
      });
      await loadUsers(query, status);
    } catch (error) {
      setConfirmTarget(null);
      setFeedback({
        type: "error",
        text:
          error instanceof Error ? error.message : "Gagal menghapus akun.",
      });
    } finally {
      setBusyId(null);
    }
  }

  async function handleForceLogout(user: AdminUserRow) {
    if (user.email.trim().toLowerCase() === normalizedAdminEmail) return;
    if (!window.confirm(`Paksa logout semua sesi ${user.email}?`)) return;
    setBusyId(user.id); setFeedback(null);
    try {
      const res = await fetch(`/api/admin/users/${encodeURIComponent(user.id)}/logout`, { method: "POST" });
      const payload = await res.json().catch(() => ({})) as { error?: string; revokedSessions?: number };
      if (!res.ok) throw new Error(payload.error || "Gagal mengakhiri sesi pengguna.");
      setFeedback({ type: "ok", text: `${payload.revokedSessions ?? 0} sesi milik ${user.email} diakhiri.` });
      await loadUsers(query, status);
    } catch (error) {
      setFeedback({ type: "error", text: error instanceof Error ? error.message : "Gagal mengakhiri sesi pengguna." });
    } finally { setBusyId(null); }
  }

  async function handleAdminEmailChange(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!emailTarget) return;
    const target = emailTarget;
    setBusyId(target.id); setFeedback(null);
    try {
      const res = await fetch(`/api/admin/users/${encodeURIComponent(target.id)}/email`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: emailValue, manualVerified }),
      });
      const payload = await res.json().catch(() => ({})) as { error?: string; warning?: string };
      if (!res.ok) throw new Error(payload.error || "Gagal mengganti email.");
      setEmailTarget(null); setEmailValue(""); setManualVerified(false);
      setFeedback({ type: payload.warning ? "error" : "ok", text: payload.warning || `Email akun ${target.name || target.id} diperbarui. Sesi lama sudah dikeluarkan${manualVerified ? "; email ditandai terverifikasi secara manual" : "; tautan verifikasi dikirim"}.` });
      await loadUsers(query, status);
    } catch (error) {
      setFeedback({ type: "error", text: error instanceof Error ? error.message : "Gagal mengganti email." });
    } finally { setBusyId(null); }
  }

  const normalizedAdminEmail = adminEmail.trim().toLowerCase();

  return (
    <main className="min-h-screen bg-paper px-4 py-8 text-ink sm:px-6">
      <div className="mx-auto max-w-6xl space-y-6">
        <header className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-muted">
              CloudsDays Admin
            </p>
            <h1 className="mt-1 text-2xl font-semibold text-ink">
              Kelola Pengguna
            </h1>
            <p className="mt-1 text-sm text-muted">
              Masuk sebagai <span className="font-medium text-ink">{adminEmail}</span>
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => void loadUsers(query, status)}
              disabled={loading}
              className="rounded-xl border border-line bg-paper px-4 py-2 text-sm font-medium text-ink transition hover:opacity-80 disabled:opacity-50"
            >
              {loading ? "Memuat..." : "Muat ulang"}
            </button>
            <Link
              href="/dashboard"
              className="rounded-xl bg-sage px-4 py-2 text-sm font-medium text-white transition hover:opacity-90"
            >
              Kembali ke Dashboard
            </Link>
          </div>
        </header>

        <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-2xl border border-line bg-surface p-4">
            <p className="text-xs font-medium text-muted">Total Akun</p>
            <p className="mt-2 text-2xl font-semibold text-ink">
              {data.summary.total}
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-surface p-4">
            <p className="text-xs font-medium text-muted">Terverifikasi</p>
            <p className="mt-2 text-2xl font-semibold text-emerald-700">
              {data.summary.verified}
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-surface p-4">
            <p className="text-xs font-medium text-muted">Belum Verifikasi</p>
            <p className="mt-2 text-2xl font-semibold text-amber-700">
              {data.summary.unverified}
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-surface p-4">
            <p className="text-xs font-medium text-muted">Baru (7 Hari)</p>
            <p className="mt-2 text-2xl font-semibold text-ink">
              {data.summary.recent7d}
            </p>
          </div>
        </section>

        {feedback ? (
          <div
            role="status"
            className={`rounded-xl border px-4 py-3 text-sm ${
              feedback.type === "ok"
                ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                : "border-rose-200 bg-rose-50 text-rose-800"
            }`}
          >
            {feedback.text}
          </div>
        ) : null}

        <section className="rounded-2xl border border-line bg-surface p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <form
              onSubmit={handleSearchSubmit}
              className="flex flex-1 gap-2 sm:max-w-md"
            >
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Cari nama atau email..."
                className="w-full rounded-xl border border-line bg-paper px-3 py-2 text-sm text-ink outline-none focus:border-sage"
              />
              <button
                type="submit"
                disabled={loading}
                className="rounded-xl bg-sage px-4 py-2 text-sm font-medium text-white transition hover:opacity-90 disabled:opacity-50"
              >
                Cari
              </button>
              {query || status !== "all" ? (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="rounded-xl border border-line bg-paper px-3 py-2 text-sm text-muted transition hover:text-ink"
                >
                  Reset
                </button>
              ) : null}
            </form>

            <div className="flex flex-wrap gap-2">
              {FILTER_OPTIONS.map((option) => {
                const active = status === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => handleFilterChange(option.value)}
                    className={`rounded-xl px-3 py-1.5 text-xs font-medium transition ${
                      active
                        ? "bg-sage text-white"
                        : "border border-line bg-paper text-muted hover:text-ink"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-line text-xs uppercase tracking-wider text-muted">
                  <th className="py-3 pr-4 font-medium">Pengguna</th>
                  <th className="py-3 pr-4 font-medium">Status</th>
                  <th className="py-3 pr-4 font-medium">Login</th>
                  <th className="py-3 pr-4 font-medium">Sesi Aktif</th>
                  <th className="py-3 pr-4 font-medium">Daftar (WIB)</th>
                  <th className="py-3 text-right font-medium">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {data.users.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="py-10 text-center text-sm text-muted"
                    >
                      Tidak ada pengguna yang cocok dengan filter saat ini.
                    </td>
                  </tr>
                ) : (
                  data.users.map((user) => {
                    const isSelf =
                      user.email.trim().toLowerCase() === normalizedAdminEmail;
                    const isBusy = busyId === user.id;
                    return (
                      <tr key={user.id} className="align-middle">
                        <td className="py-3 pr-4">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-ink">
                              {user.name || "-"}
                            </span>
                            {user.isAdmin ? (
                              <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-800">
                                Admin
                              </span>
                            ) : null}
                          </div>
                          <div className="text-xs text-muted">{user.email}</div>
                        </td>
                        <td className="py-3 pr-4">
                          {user.emailVerified ? (
                            <span className="inline-block rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-800">
                              Terverifikasi
                            </span>
                          ) : (
                            <span className="inline-block rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-800">
                              Belum Verifikasi
                            </span>
                          )}
                        </td>
                        <td className="py-3 pr-4 text-xs text-muted">
                          {user.providers.length > 0
                            ? user.providers.map(formatProvider).join(", ")
                            : "-"}
                        </td>
                        <td className="py-3 pr-4 text-ink">
                          {user.activeSessions}
                        </td>
                        <td
                          className="py-3 pr-4 text-xs text-muted"
                          suppressHydrationWarning
                        >
                          {formatDateWib(user.createdAt)}
                        </td>
                        <td className="py-3 text-right">
                          <div className="inline-flex items-center justify-end gap-2">
                            <button
                              type="button"
                              disabled={isBusy || isSelf || user.activeSessions === 0}
                              onClick={() => void handleForceLogout(user)}
                              className="rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-xs font-medium text-amber-800 transition hover:bg-amber-100 disabled:cursor-not-allowed disabled:opacity-40"
                            >Paksa Logout</button>
                            <button
                              type="button"
                              disabled={isBusy || isSelf || user.isAdmin || user.providers.includes("google")}
                              onClick={() => { setEmailTarget(user); setEmailValue(user.email); setManualVerified(false); }}
                              className="rounded-lg border border-line bg-paper px-2.5 py-1.5 text-xs font-medium text-ink transition hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-40"
                            >Ganti Email</button>
                            <button
                              type="button"
                              disabled={isBusy || (isSelf && user.emailVerified)}
                              onClick={() => void handleToggleVerified(user)}
                              className="rounded-lg border border-line bg-paper px-2.5 py-1.5 text-xs font-medium text-ink transition hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                              {user.emailVerified
                                ? "Cabut Verifikasi"
                                : "Verifikasi"}
                            </button>
                            <button
                              type="button"
                              disabled={isBusy || isSelf || user.isAdmin}
                              onClick={() => setConfirmTarget(user)}
                              className="rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-medium text-rose-700 transition hover:bg-rose-100 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                              Hapus
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-muted">
            Menampilkan maksimal 200 akun terbaru. Menghapus akun otomatis
            menghapus data login (`account`) dan sesi (`session`).
          </p>
        </section>
      </div>

      {confirmTarget ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-delete-title"
        >
          <div className="w-full max-w-md rounded-2xl border border-line bg-surface p-6 shadow-lg">
            <h2
              id="confirm-delete-title"
              className="text-lg font-semibold text-ink"
            >
              Hapus akun pengguna?
            </h2>
            <p className="mt-2 text-sm text-muted">
              Akun <span className="font-semibold text-ink">{confirmTarget.email}</span>{" "}
              ({confirmTarget.name || "Tanpa nama"}) akan dihapus permanen beserta
              kredensial login dan sesinya.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                disabled={busyId === confirmTarget.id}
                onClick={() => setConfirmTarget(null)}
                className="rounded-xl border border-line bg-paper px-4 py-2 text-sm font-medium text-ink transition hover:opacity-80 disabled:opacity-50"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={busyId === confirmTarget.id}
                onClick={() => void handleConfirmDelete()}
                className="rounded-xl bg-rose-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-rose-700 disabled:opacity-50"
              >
                {busyId === confirmTarget.id ? "Menghapus..." : "Ya, Hapus"}
              </button>
            </div>
          </div>
        </div>
      ) : null}
      {emailTarget ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4" role="dialog" aria-modal="true" aria-labelledby="admin-email-title" onClick={(event) => { if (event.target === event.currentTarget) setEmailTarget(null); }}>
          <form onSubmit={handleAdminEmailChange} className="w-full max-w-lg space-y-4 rounded-2xl border border-line bg-surface p-6 shadow-xl">
            <div><h2 id="admin-email-title" className="text-lg font-semibold text-ink">Ganti email pengguna</h2><p className="mt-2 text-sm text-muted">Perubahan ini akan mengeluarkan semua sesi pengguna. Email akun Google dan akun admin dilindungi. Email baru default-nya belum terverifikasi.</p></div>
            <p className="rounded-xl border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900">Pastikan alamat benar. Pengguna tidak dapat masuk sampai verifikasi email baru selesai, kecuali kamu secara eksplisit mengonfirmasi verifikasi manual.</p>
            <label className="block space-y-1.5 text-sm font-medium text-ink">Email baru<input type="email" required value={emailValue} onChange={(event) => setEmailValue(event.target.value)} className="w-full rounded-xl border border-line bg-paper px-3 py-2 outline-none focus:border-sage" /></label>
            <label className="flex items-start gap-2.5 text-sm text-ink"><input type="checkbox" checked={manualVerified} onChange={(event) => setManualVerified(event.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 accent-sage" /><span>Saya sudah memverifikasi kepemilikan email baru secara manual. Tandai email sebagai terverifikasi.</span></label>
            <div className="flex justify-end gap-2"><button type="button" disabled={busyId === emailTarget.id} onClick={() => setEmailTarget(null)} className="rounded-xl border border-line bg-paper px-4 py-2 text-sm font-medium">Batal</button><button type="submit" disabled={busyId === emailTarget.id} className="rounded-xl bg-sage px-4 py-2 text-sm font-semibold text-white disabled:opacity-50">{busyId === emailTarget.id ? "Menyimpan..." : "Konfirmasi ganti email"}</button></div>
          </form>
        </div>
      ) : null}
    </main>
  );
}
