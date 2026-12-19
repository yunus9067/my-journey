"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { Eye, EyeOff, LoaderCircle } from "lucide-react";
import { useLanguage } from "@/hooks/use-language";
import { authClient } from "@/lib/auth-client";
import type { TranslationKey } from "@/lib/i18n";
import { resetCloudSession } from "@/lib/storage";
import { WELCOME_PENDING_KEY } from "@/lib/welcome";

type Mode = "login" | "register" | "forgot";
type Errors = { email?: TranslationKey; password?: TranslationKey };

function GoogleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#4285F4" d="M43.6 24.5c0-1.5-.1-2.8-.4-4.2H24v8h11.1a9.5 9.5 0 0 1-4.1 6.2v5.2h6.6c3.9-3.6 6-8.8 6-15.2Z" />
      <path fill="#34A853" d="M24 44c5.5 0 10.1-1.8 13.6-5l-6.6-5.2c-1.8 1.2-4.1 2-7 2-5.3 0-9.8-3.6-11.4-8.4H5.8v5.3A20.5 20.5 0 0 0 24 44Z" />
      <path fill="#FBBC05" d="M12.6 27.4a12.4 12.4 0 0 1 0-7.8v-5.3H5.8a20.1 20.1 0 0 0 0 18.4l6.8-5.3Z" />
      <path fill="#EA4335" d="M24 11.2c3 0 5.6 1 7.7 3l5.8-5.8A19.5 19.5 0 0 0 24 3C16 3 9.1 7.6 5.8 14.3l6.8 5.3c1.6-4.8 6.1-8.4 11.4-8.4Z" />
    </svg>
  );
}

export function AuthForm() {
  const { t, lang } = useLanguage();
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [visible, setVisible] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [needsVerify, setNeedsVerify] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const err = params.get("error");
    if (err) {
      setFormError(
        lang === "en"
          ? "Could not sign in with Google. Please try again."
          : "Gagal masuk dengan Google. Coba lagi, ya.",
      );
    }
  }, [lang]);

  function mapAuthError(raw?: string, code?: string) {
    const msg = (raw ?? "").toLowerCase();
    const errCode = (code ?? "").toUpperCase();
    if (errCode === "EMAIL_NOT_VERIFIED" || msg.includes("not verified")) {
      setNeedsVerify(true);
      return lang === "en"
        ? "Please verify your email first. Check your inbox or spam folder."
        : "Email kamu belum diverifikasi. Cek inbox atau folder spam, ya.";
    }
    if (msg.includes("invalid email") || msg.includes("invalid credentials") || msg.includes("password")) {
      return lang === "en" ? "Incorrect email or password." : "Email atau password salah, ya.";
    }
    if (msg.includes("already exists") || msg.includes("already registered") || msg.includes("duplicate")) {
      return lang === "en" ? "This email is already registered. Try signing in." : "Email ini sudah terdaftar. Coba masuk, ya.";
    }
    return lang === "en"
      ? "Something went wrong. Please try again."
      : "Ada kendala saat menghubungi server. Coba lagi sebentar, ya.";
  }

  function enterDashboard() {
    resetCloudSession();
    try {
      sessionStorage.setItem(WELCOME_PENDING_KEY, "1");
    } catch { /* Navigation still works without storage. */ }
    router.replace("/dashboard");
    router.refresh();
  }

  async function login() {
    setLoading(true);
    setFormError(null);
    setNotice(null);
    setNeedsVerify(false);
    try {
      const result = await authClient.signIn.email({
        email: email.trim(),
        password,
      });
      if (result.error) {
        setFormError(mapAuthError(result.error.message, result.error.code));
        setLoading(false);
        return;
      }
      enterDashboard();
    } catch {
      setFormError(mapAuthError());
      setLoading(false);
    }
  }

  async function registerAccount() {
    setLoading(true);
    setFormError(null);
    setNotice(null);
    setNeedsVerify(false);
    try {
      const result = await authClient.signUp.email({
        email: email.trim(),
        password,
        name: name.trim() || "Teman",
        callbackURL: "/dashboard",
      });
      if (result.error) {
        setFormError(mapAuthError(result.error.message, result.error.code));
        setLoading(false);
        return;
      }
      const hasToken = Boolean(result.data && "token" in result.data && result.data.token);
      if (hasToken) {
        enterDashboard();
        return;
      }
      setNeedsVerify(true);
      setNotice(
        lang === "en"
          ? "Account created! Please check your email inbox to verify before signing in."
          : "Akun dibuat! Cek inbox email kamu untuk verifikasi sebelum masuk, ya.",
      );
      setLoading(false);
    } catch {
      setFormError(mapAuthError());
      setLoading(false);
    }
  }

  async function requestReset() {
    setLoading(true);
    setFormError(null);
    setNotice(null);
    try {
      const result = await authClient.requestPasswordReset({
        email: email.trim(),
        redirectTo: "/reset-password",
      });
      if (result.error) {
        setFormError(mapAuthError(result.error.message, result.error.code));
        setLoading(false);
        return;
      }
      setNotice(
        lang === "en"
          ? "If that email is registered, we've sent a password reset link."
          : "Jika email terdaftar, tautan reset password sudah dikirim ke inbox kamu.",
      );
    } catch {
      setFormError(mapAuthError());
    } finally {
      setLoading(false);
    }
  }

  async function resendVerification() {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrors({ email: "Masukkan alamat email yang valid, ya." });
      return;
    }
    setLoading(true);
    setFormError(null);
    setNotice(null);
    try {
      const result = await authClient.sendVerificationEmail({
        email: email.trim(),
        callbackURL: "/dashboard",
      });
      if (result.error) {
        setFormError(mapAuthError(result.error.message, result.error.code));
      } else {
        setNotice(
          lang === "en"
            ? "Verification email sent. Please check your inbox or spam folder."
            : "Email verifikasi dikirim ulang. Cek inbox atau folder spam, ya.",
        );
      }
    } catch {
      setFormError(mapAuthError());
    } finally {
      setLoading(false);
    }
  }

  async function signInWithGoogle() {
    setLoading(true);
    setFormError(null);
    setNotice(null);
    setNeedsVerify(false);
    resetCloudSession();
    try {
      sessionStorage.setItem(WELCOME_PENDING_KEY, "1");
    } catch { /* Navigation still works without storage. */ }
    try {
      const result = await authClient.signIn.social({
        provider: "google",
        callbackURL: "/dashboard",
        errorCallbackURL: "/?error=google",
      });
      if (result?.error) {
        setFormError(mapAuthError(result.error.message, result.error.code));
        setLoading(false);
      }
    } catch {
      setFormError(mapAuthError());
      setLoading(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: Errors = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Masukkan alamat email yang valid, ya.";
    }
    if (mode !== "forgot" && password.length < 6) {
      nextErrors.password = "Password minimal 6 karakter, ya.";
    }
    setErrors(nextErrors);
    setFormError(null);
    setNotice(null);
    if (Object.keys(nextErrors).length) return;
    if (mode === "register") void registerAccount();
    else if (mode === "forgot") void requestReset();
    else void login();
  }

  function switchMode(next: Mode) {
    setMode(next);
    setErrors({});
    setFormError(null);
    setNotice(null);
    setNeedsVerify(false);
    setVisible(false);
  }

  return (
    <div className="auth-controls">
      {mode !== "forgot" && (
        <>
          <button className="google-button" type="button" onClick={signInWithGoogle} disabled={loading}>
            <GoogleIcon /> {t("Lanjut dengan Google")}
          </button>
          <div className="divider">
            <span className="desktop-divider">{t("atau masuk dengan email")}</span>
            <span className="mobile-divider">{t("atau")}</span>
          </div>
        </>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-fields" key={mode}>
          {mode === "register" && (
            <div className="field">
              <label htmlFor="nickname">{t("Nama Panggilan")} <span className="optional">{t("(opsional)")}</span></label>
              <input id="nickname" autoComplete="nickname" value={name} onChange={e => setName(e.target.value)} placeholder={t("Nama kamu")} />
            </div>
          )}
          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="nama@email.com" aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} />
            {errors.email && <p className="field-error" id="email-error" role="alert">{t(errors.email)}</p>}
          </div>
          {mode !== "forgot" && (
            <div className="field">
              <label htmlFor="password">Password</label>
              <div className="password-wrap">
                <input id="password" type={visible ? "text" : "password"} autoComplete={mode === "register" ? "new-password" : "current-password"} value={password} onChange={e => setPassword(e.target.value)} placeholder={t("Minimal 6 karakter")} aria-invalid={!!errors.password} aria-describedby={errors.password ? "password-error" : undefined} />
                <button type="button" className="eye-button" onClick={() => setVisible(!visible)} aria-label={visible ? t("Sembunyikan password") : t("Tampilkan password")} aria-pressed={visible}>
                  {visible ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
              {errors.password && <p className="field-error" id="password-error" role="alert">{t(errors.password)}</p>}
            </div>
          )}
        </div>

        {mode === "login" && (
          <p className="mode-switch" style={{ textAlign: "right", marginTop: 4, marginBottom: 10 }}>
            <button type="button" onClick={() => switchMode("forgot")} disabled={loading}>
              {lang === "en" ? "Forgot password?" : "Lupa password?"}
            </button>
          </p>
        )}

        {notice && <p className="field-error" style={{ color: "#3d6b4d" }} role="status">{notice}</p>}
        {formError && <p className="field-error" role="alert">{formError}</p>}
        {needsVerify && (
          <p className="mode-switch" style={{ marginTop: 6, marginBottom: 8 }}>
            <button type="button" onClick={resendVerification} disabled={loading}>
              {lang === "en" ? "Resend verification email" : "Kirim ulang email verifikasi"}
            </button>
          </p>
        )}

        <button type="submit" className="primary-button" disabled={loading}>
          {loading ? (
            <><LoaderCircle className="spin" size={19} /> {t("Sebentar...")}</>
          ) : mode === "register" ? (
            t("Daftar Akun")
          ) : mode === "forgot" ? (
            lang === "en" ? "Send Reset Link" : "Kirim Tautan Reset"
          ) : (
            t("Masuk")
          )}
        </button>
      </form>

      <p className="mode-switch">
        {mode === "forgot" ? (
          <button type="button" onClick={() => switchMode("login")} disabled={loading}>
            {lang === "en" ? "Back to Sign In" : "Kembali ke Masuk"}
          </button>
        ) : (
          <>
            {mode === "register" ? t("Sudah punya akun?") : t("Belum punya akun?")}{" "}
            <button
              type="button"
              onClick={() => switchMode(mode === "register" ? "login" : "register")}
              disabled={loading}
            >
              {mode === "register" ? t("Masuk") : t("Daftar")}
            </button>
          </>
        )}
      </p>
    </div>
  );
}