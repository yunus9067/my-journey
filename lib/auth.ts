import { betterAuth } from "better-auth";
import { APIError, createAuthMiddleware, getSessionFromCtx } from "better-auth/api";
import { nextCookies } from "better-auth/next-js";
import { getPool } from "./db";
import {
  isSmtpConfigured,
  sendResetPasswordEmail,
  sendVerificationEmail,
  sendChangeEmailConfirmationEmail,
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
    user: {
      changeEmail: {
        enabled: true,
        updateEmailWithoutVerification: false,
        async sendChangeEmailConfirmation({ user, newEmail, url }) {
          await sendChangeEmailConfirmationEmail({ to: user.email, name: user.name, newEmail, url });
        },
      },
    },
    hooks: {
      before: createAuthMiddleware(async (ctx) => {
        if (ctx.path !== "/change-email") return;
        const session = await getSessionFromCtx(ctx);
        if (!session?.user.id) return;
        const accounts = await getPool().query<{ providerId: string }>(
          `SELECT DISTINCT "providerId" FROM "account" WHERE "userId" = $1`,
          [session.user.id],
        );
        const providers = new Set(accounts.rows.map((row) => row.providerId));
        if (providers.has("google") && !providers.has("credential")) {
          throw APIError.fromStatus("FORBIDDEN", {
            message: "Email akun Google dikelola oleh Google. Hubungkan metode email terlebih dahulu.",
          });
        }
      }),
    },
    session: {
      expiresIn: 60 * 60 * 24 * 30, // 30 hari
      updateAge: 60 * 60 * 24, // perpanjang otomatis tiap 1 hari aktif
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
