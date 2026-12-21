import nodemailer, { type Transporter } from "nodemailer";

const COOLDOWN_MS = 60_000;
const lastSent = new Map<string, number>();

function canSendNow(kind: "verify" | "reset", email: string): boolean {
  const now = Date.now();
  if (lastSent.size > 1000) {
    for (const [k, ts] of lastSent) {
      if (now - ts > COOLDOWN_MS) lastSent.delete(k);
    }
  }
  const key = `${kind}:${email.trim().toLowerCase()}`;
  const prev = lastSent.get(key) ?? 0;
  if (now - prev < COOLDOWN_MS) return false;
  lastSent.set(key, now);
  return true;
}

const globalMail = globalThis as typeof globalThis & {
  cloudsDaysMailer?: Transporter;
};

export function isSmtpConfigured(): boolean {
  return Boolean(
    process.env.SMTP_HOST?.trim() &&
      process.env.SMTP_USER?.trim() &&
      process.env.SMTP_PASS,
  );
}

function getTransporter(): Transporter {
  if (!globalMail.cloudsDaysMailer) {
    const host = process.env.SMTP_HOST?.trim();
    const user = process.env.SMTP_USER?.trim();
    const pass = process.env.SMTP_PASS;
    if (!host || !user || !pass) {
      throw new Error(
        "Konfigurasi SMTP belum lengkap (SMTP_HOST, SMTP_USER, SMTP_PASS).",
      );
    }
    const port = Number(process.env.SMTP_PORT || "465");
    const secureEnv = process.env.SMTP_SECURE?.trim();
    const secure =
      secureEnv === "true" ? true : secureEnv === "false" ? false : port === 465;

    globalMail.cloudsDaysMailer = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: { user, pass },
    });
  }
  return globalMail.cloudsDaysMailer;
}

function resolveFrom(): string {
  const from = process.env.SMTP_FROM?.trim();
  if (from) return from;
  return `CloudsDays <${process.env.SMTP_USER?.trim()}>`;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeHttpUrl(rawUrl: string): string {
  const parsed = new URL(rawUrl);
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new Error("URL tautan email tidak valid.");
  }
  return parsed.toString();
}

function renderEmailLayout(params: {
  name: string;
  heading: string;
  body: string;
  buttonLabel: string;
  url: string;
  footnote: string;
}) {
  const safeName = escapeHtml(params.name || "Teman");
  const safeUrl = escapeHtml(sanitizeHttpUrl(params.url));
  const safeHeading = escapeHtml(params.heading);
  const safeBody = escapeHtml(params.body);
  const safeLabel = escapeHtml(params.buttonLabel);
  const safeFootnote = escapeHtml(params.footnote);

  return `<!doctype html>
<html lang="id">
  <body style="margin:0;padding:24px;background:#f7f4ec;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#2f2c27;">
    <div style="max-width:480px;margin:0 auto;background:#fffdf8;border:1px solid #e6dfd1;border-radius:16px;padding:28px;">
      <p style="margin:0 0 12px;font-size:13px;font-weight:600;letter-spacing:0.04em;color:#5c7a67;">CLOUDSDAYS</p>
      <h1 style="margin:0 0 12px;font-size:20px;line-height:1.35;">${safeHeading}</h1>
      <p style="margin:0 0 12px;font-size:15px;line-height:1.6;">Halo ${safeName},</p>
      <p style="margin:0 0 22px;font-size:15px;line-height:1.6;color:#4f493f;">${safeBody}</p>
      <a href="${safeUrl}" style="display:inline-block;padding:12px 22px;background:#6b8c74;color:#ffffff;text-decoration:none;border-radius:10px;font-weight:600;font-size:14px;">${safeLabel}</a>
      <p style="margin:22px 0 0;font-size:12px;line-height:1.6;color:#7a7265;">${safeFootnote}</p>
      <p style="margin:8px 0 0;font-size:12px;line-height:1.5;color:#7a7265;word-break:break-all;">Jika tombol tidak bisa diklik, salin tautan ini:<br/>${safeUrl}</p>
    </div>
  </body>
</html>`;
}

export async function sendVerificationEmail(params: {
  to: string;
  name: string;
  url: string;
}) {
  if (!canSendNow("verify", params.to)) {
    console.warn("[CloudsDays Mail] Skip verifikasi (jeda 60 detik).");
    return;
  }

  const html = renderEmailLayout({
    name: params.name,
    heading: "Verifikasi email CloudsDays kamu",
    body: "Klik tombol di bawah untuk mengonfirmasi alamat email ini dan membuka jurnal belajar kamu.",
    buttonLabel: "Verifikasi Email",
    url: params.url,
    footnote: "Jika kamu tidak merasa mendaftar di CloudsDays, abaikan saja email ini.",
  });

  await getTransporter().sendMail({
    from: resolveFrom(),
    to: params.to,
    subject: "Verifikasi email CloudsDays kamu",
    text: `Halo ${params.name || "Teman"},\n\nVerifikasi email CloudsDays kamu lewat tautan berikut:\n${params.url}\n\nJika kamu tidak merasa mendaftar, abaikan email ini.`,
    html,
  });
}

export async function sendChangeEmailConfirmationEmail(params: {
  to: string;
  name: string;
  newEmail: string;
  url: string;
}) {
  if (!canSendNow("verify", params.to)) {
    console.warn("[CloudsDays Mail] Skip konfirmasi ganti email (jeda 60 detik).");
    return;
  }

  const html = renderEmailLayout({
    name: params.name,
    heading: "Konfirmasi perubahan email CloudsDays",
    body: `Ada permintaan untuk mengganti email akunmu menjadi ${params.newEmail}. Konfirmasi perubahan ini lewat tautan berikut. Jika bukan kamu yang meminta, abaikan email ini.`,
    buttonLabel: "Konfirmasi Perubahan Email",
    url: params.url,
    footnote: "Email akun hanya berubah setelah tautan verifikasi pada email baru diselesaikan.",
  });

  await getTransporter().sendMail({
    from: resolveFrom(),
    to: params.to,
    subject: "Konfirmasi perubahan email CloudsDays",
    text: `Ada permintaan untuk mengganti email akun CloudsDays menjadi ${params.newEmail}. Konfirmasi: ${params.url}\n\nJika bukan kamu yang meminta, abaikan email ini.`,
    html,
  });
}

export async function sendResetPasswordEmail(params: {
  to: string;
  name: string;
  url: string;
}) {
  if (!canSendNow("reset", params.to)) {
    console.warn("[CloudsDays Mail] Skip reset password (jeda 60 detik).");
    return;
  }

  const html = renderEmailLayout({
    name: params.name,
    heading: "Reset password CloudsDays",
    body: "Kami menerima permintaan untuk mengatur ulang password akunmu. Klik tombol di bawah untuk membuat password baru.",
    buttonLabel: "Atur Ulang Password",
    url: params.url,
    footnote: "Tautan ini berlaku selama 1 jam. Jika kamu tidak memintanya, abaikan saja email ini.",
  });

  await getTransporter().sendMail({
    from: resolveFrom(),
    to: params.to,
    subject: "Reset password akun CloudsDays",
    text: `Halo ${params.name || "Teman"},\n\nAtur ulang password CloudsDays kamu lewat tautan berikut (berlaku 1 jam):\n${params.url}\n\nJika kamu tidak memintanya, abaikan email ini.`,
    html,
  });
}
