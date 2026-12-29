import { z } from "zod";

export function pushPublicKey(): string | null {
  const key = process.env.PUSH_VAPID_PUBLIC_KEY?.trim();
  return key && process.env.PUSH_VAPID_PRIVATE_KEY?.trim() && process.env.PUSH_VAPID_SUBJECT?.trim() ? key : null;
}

export function isPushEndpoint(value: string): boolean {
  try {
    const url = new URL(value);
    const host = url.hostname.toLowerCase();
    return url.protocol === "https:" && !url.port && !url.username && !url.password &&
      (host === "fcm.googleapis.com" || host === "push.services.mozilla.com" ||
       host.endsWith(".push.services.mozilla.com") || host === "web.push.apple.com" ||
       host.endsWith(".push.apple.com") || host.endsWith(".notify.windows.com"));
  } catch { return false; }
}

export const endpointSchema = z.string().max(2048).refine(isPushEndpoint);
const keySchema = (length: number) => z.string().regex(/^[A-Za-z0-9_-]+$/).refine(value => {
  const bytes = Buffer.from(value, "base64url");
  return bytes.length === length && bytes.toString("base64url") === value;
});
export const subscriptionSchema = z.object({
  endpoint: endpointSchema,
  keys: z.object({ p256dh: keySchema(65), auth: keySchema(16) }),
});
export const timezoneSchema = z.string().max(100).refine(value => {
  try { new Intl.DateTimeFormat("en", { timeZone: value }); return true; }
  catch { return false; }
});
export const registrationSchema = z.object({
  subscription: subscriptionSchema, timezone: timezoneSchema, language: z.enum(["id", "en"]),
});

// Browser requests must originate from this deployment. Set BETTER_AUTH_URL behind a proxy.
export function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    const expected = new URL(process.env.BETTER_AUTH_URL || request.url).origin;
    return origin === expected;
  } catch { return false; }
}
