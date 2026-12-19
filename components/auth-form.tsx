"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Eye, EyeOff, LoaderCircle } from "lucide-react";
import { loadDeskData, saveDeskData } from "@/lib/storage";

type Errors = { email?: string; password?: string };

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
  const router = useRouter();
  const [register, setRegister] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [visible, setVisible] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);

  function enterDashboard() {
    setLoading(true);
    window.setTimeout(() => router.push("/dashboard"), 650);
  }

  function login() {
    // TODO: Supabase Auth
    enterDashboard();
  }

  function registerAccount() {
    // TODO: Supabase Auth
    const data = loadDeskData(new Date());
    saveDeskData({ ...data, nickname: name.trim() || "Teman" });
    enterDashboard();
  }

  function signInWithGoogle() {
    // TODO: Supabase Auth
    enterDashboard();
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: Errors = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Masukkan alamat email yang valid, ya.";
    }
    if (password.length < 6) nextErrors.password = "Password minimal 6 karakter, ya.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    if (register) registerAccount();
    else login();
  }

  function toggleMode() {
    setRegister(!register);
    setErrors({});
    setVisible(false);
  }

  return (
    <div className="auth-controls">
      <button className="google-button" type="button" onClick={signInWithGoogle} disabled={loading}>
        <GoogleIcon /> Lanjut dengan Google
      </button>
      <div className="divider"><span className="desktop-divider">atau masuk dengan email</span><span className="mobile-divider">atau</span></div>
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-fields" key={register ? "register" : "login"}>
          {register && (
            <div className="field">
              <label htmlFor="nickname">Nama Panggilan <span className="optional">(opsional)</span></label>
              <input id="nickname" autoComplete="nickname" value={name} onChange={e => setName(e.target.value)} placeholder="Nama kamu" />
            </div>
          )}
          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="nama@email.com" aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} />
            {errors.email && <p className="field-error" id="email-error" role="alert">{errors.email}</p>}
          </div>
          <div className="field">
            <label htmlFor="password">Password</label>
            <div className="password-wrap">
              <input id="password" type={visible ? "text" : "password"} autoComplete={register ? "new-password" : "current-password"} value={password} onChange={e => setPassword(e.target.value)} placeholder="Minimal 6 karakter" aria-invalid={!!errors.password} aria-describedby={errors.password ? "password-error" : undefined} />
              <button type="button" className="eye-button" onClick={() => setVisible(!visible)} aria-label={visible ? "Sembunyikan password" : "Tampilkan password"} aria-pressed={visible}>
                {visible ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>
            {errors.password && <p className="field-error" id="password-error" role="alert">{errors.password}</p>}
          </div>
        </div>
        <button type="submit" className="primary-button" disabled={loading}>
          {loading ? <><LoaderCircle className="spin" size={19} /> Sebentar...</> : register ? "Daftar Akun" : "Masuk"}
        </button>
      </form>
      <p className="mode-switch">{register ? "Sudah punya akun?" : "Belum punya akun?"}{" "}
        <button type="button" onClick={toggleMode} disabled={loading}>{register ? "Masuk" : "Daftar"}</button>
      </p>
    </div>
  );
}
