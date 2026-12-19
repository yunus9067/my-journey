import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import { getPool } from "./db";
import {
  isSmtpConfigured,
  sendResetPasswordEmail,
  sendVerificationEmail,
} from "./mail";

function resolveSecret(): string {
  const secret = process.env.BETTER_AUTH_SECRET || process.env.AUTH_SECRET;
  if (!secret) throw new Error("BETTER_AUTH_SECRET atau AUTH_SECRET belum diatur.");
  return secret;
}

function resolveTrustedOrigins(): string[] | undefined {
  const origins = new Set<string>();
  const baseUrl = process.env.BETTER_AUTH_URL?.trim();
  if (baseUrl) origins.add(baseUrl);
  for (const item of (process.env.TRUSTED_ORIGINS ?? "").split(",")) {
    const trimmed = item.trim();
    if (trimmed) origins.add(trimmed);
  }
  return origins.size > 0 ? Array.from(origins) : undefined;
}

function resolveUseSecureCookies(): boolean {
  if (process.env.COOKIE_SECURE === "false") return false;
  if (process.env.COOKIE_SECURE === "true") return true;
  const baseUrl = process.env.BETTER_AUTH_URL?.trim() ?? "";
  if (baseUrl) return baseUrl.startsWith("https://");
  return process.env.NODE_ENV === "production";
}

function resolveGoogleProvider() {
  const clientId = process.env.GOOGLE_CLIENT_ID?.trim();
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim();
  if (!clientId || !clientSecret) return undefined;
  return { clientId, clientSecret };
}

function createAuth() {
  const baseUrl = process.env.BETTER_AUTH_URL?.trim();
  const google = resolveGoogleProvider();
  const requireEmailVerification =
    process.env.REQUIRE_EMAIL_VERIFICATION === "true";

  return betterAuth({
    appName: "CloudsDays",
    database: getPool(),
    secret: resolveSecret(),
    ...(baseUrl ? { baseURL: baseUrl } : {}),
    trustedOrigins: resolveTrustedOrigins(),
    ...(google ? { socialProviders: { google } } : {}),
    emailAndPassword: {
      enabled: true,
      minPasswordLength: 6,
      requireEmailVerification,
      resetPasswordTokenExpiresIn: 3600,
      async sendResetPassword({ user, url }) {
        if (!isSmtpConfigured()) {
          console.warn("[CloudsDays Mail] SMTP belum diatur, email reset tidak dikirim.");
          throw new Error("Layanan email belum dikonfigurasi.");
        }
        await sendResetPasswordEmail({
          to: user.email,
          name: user.name,
          url,
        });
      },
    },
    emailVerification: {
      sendOnSignUp: true,
      sendOnSignIn: false,
      autoSignInAfterVerification: true,
      async sendVerificationEmail({ user, url }) {
        if (!isSmtpConfigured()) {
          console.warn("[CloudsDays Mail] SMTP belum diatur, email verifikasi tidak dikirim.");
          return;
        }
        await sendVerificationEmail({
          to: user.email,
          name: user.name,
          url,
        });
      },
    },
    advanced: {
      useSecureCookies: resolveUseSecureCookies(),
    },
    plugins: [nextCookies()],
  });
}

type CloudsDaysAuth = ReturnType<typeof createAuth>;
const globalAuth = globalThis as typeof globalThis & { cloudsDaysAuth?: CloudsDaysAuth };

export function getAuth(): CloudsDaysAuth {
  if (!globalAuth.cloudsDaysAuth) globalAuth.cloudsDaysAuth = createAuth();
  return globalAuth.cloudsDaysAuth;
}