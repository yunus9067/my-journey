"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Eye, EyeOff, LoaderCircle } from "lucide-react";
import { useLanguage } from "@/hooks/use-language";
import { authClient } from "@/lib/auth-client";

export function ResetPasswordForm() {
  const { lang } = useLanguage();
  const searchParams = useSearchParams();
  const token = searchParams.get("token") ?? "";
  const urlError = searchParams.get("error");

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [visible, setVisible] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  if (urlError || !token) {
    return (
      <div className="auth-controls">
        <p className="field-error" role="alert">
          {lang === "en"
            ? "This reset link is invalid or has expired. Please request a new one."
            : "Tautan reset password tidak valid atau sudah kedaluwarsa. Minta tautan baru, ya."}
        </p>
        <p className="mode-switch" style={{ marginTop: 16 }}>
          <Link href="/">{lang === "en" ? "Back to Sign In" : "Kembali ke Masuk"}</Link>
        </p>
      </div>
    );
  }

  if (done) {
    return (
      <div className="auth-controls">
        <p style={{ color: "#3d6b4d", marginBottom: 16 }} role="status">
          {lang === "en"
            ? "Your password has been updated. You can sign in now."
            : "Password berhasil diperbarui. Sekarang kamu bisa masuk dengan password baru."}
        </p>
        <Link href="/" className="primary-button" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", textDecoration: "none", width: "100%" }}>
          {lang === "en" ? "Go to Sign In" : "Ke Halaman Masuk"}
        </Link>
      </div>
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    if (password.length < 6) {
      setError(lang === "en" ? "Password must be at least 6 characters." : "Password minimal 6 karakter, ya.");
      return;
    }
    if (password !== confirm) {
      setError(lang === "en" ? "Passwords do not match." : "Konfirmasi password belum sama, ya.");
      return;
    }
    setLoading(true);
    try {
      const result = await authClient.resetPassword({
        newPassword: password,
        token,
      });
      if (result.error) {
        setError(
          lang === "en"
            ? "Could not reset password. The link may have expired."
            : "Gagal memperbarui password. Kemungkinan tautan sudah kedaluwarsa.",
        );
        setLoading(false);
        return;
      }
      setDone(true);
    } catch {
      setError(
        lang === "en"
          ? "Something went wrong. Please try again."
          : "Ada kendala saat menghubungi server. Coba lagi, ya.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-controls">
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-fields">
          <div className="field">
            <label htmlFor="new-password">{lang === "en" ? "New Password" : "Password Baru"}</label>
            <div className="password-wrap">
              <input
                id="new-password"
                type={visible ? "text" : "password"}
                autoComplete="new-password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder={lang === "en" ? "Minimum 6 characters" : "Minimal 6 karakter"}
              />
              <button
                type="button"
                className="eye-button"
                onClick={() => setVisible(!visible)}
                aria-label={visible ? "Sembunyikan password" : "Tampilkan password"}
              >
                {visible ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>
          </div>
          <div className="field">
            <label htmlFor="confirm-password">{lang === "en" ? "Confirm Password" : "Konfirmasi Password"}</label>
            <input
              id="confirm-password"
              type={visible ? "text" : "password"}
              autoComplete="new-password"
              value={confirm}
              onChange={e => setConfirm(e.target.value)}
              placeholder={lang === "en" ? "Repeat new password" : "Ulangi password baru"}
            />
          </div>
        </div>
        {error && <p className="field-error" role="alert">{error}</p>}
        <button type="submit" className="primary-button" disabled={loading}>
          {loading ? (
            <><LoaderCircle className="spin" size={19} /> {lang === "en" ? "Saving..." : "Menyimpan..."}</>
          ) : (
            lang === "en" ? "Save New Password" : "Simpan Password Baru"
          )}
        </button>
      </form>
      <p className="mode-switch">
        <Link href="/">{lang === "en" ? "Back to Sign In" : "Kembali ke Masuk"}</Link>
      </p>
    </div>
  );
}