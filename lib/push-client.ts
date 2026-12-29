"use client";

type PushLanguage = "id" | "en";
const ownerKey = "cloudsdays_push_owner";

export function pushSupported() {
  return typeof window !== "undefined" && window.isSecureContext &&
    "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
}

async function currentSubscription() {
  if (!pushSupported()) return null;
  const registration = await navigator.serviceWorker.getRegistration("/");
  return registration ? registration.pushManager.getSubscription() : null;
}

async function saveSubscription(subscription: PushSubscription, language: PushLanguage) {
  const response = await fetch("/api/push/subscription", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      subscription: subscription.toJSON(),
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      language,
    }),
  });
  if (!response.ok) throw new Error("registration");
}

export async function pushState() {
  if (!pushSupported()) return { supported: false, configured: false, enabled: false };
  const response = await fetch("/api/push/config", { cache: "no-store" });
  if (!response.ok) throw new Error("config");
  const { publicKey, userId } = await response.json() as { publicKey: string | null; userId: string };
  const subscription = await currentSubscription();
  return { supported: true, configured: !!publicKey, enabled: !!subscription && localStorage.getItem(ownerKey) === userId };
}

export async function enableDailyPush(language: PushLanguage) {
  if (!pushSupported()) throw new Error("unsupported");
  const permission = await Notification.requestPermission();
  if (permission !== "granted") throw new Error("permission");
  const response = await fetch("/api/push/config", { cache: "no-store" });
  if (!response.ok) throw new Error("config");
  const { publicKey, userId } = await response.json() as { publicKey: string | null; userId: string };
  if (!publicKey) throw new Error("config");
  const registration = await navigator.serviceWorker.register("/push-sw.js", { scope: "/" });
  await navigator.serviceWorker.ready;
  const padded = publicKey.replace(/-/g, "+").replace(/_/g, "/");
  const bytes = Uint8Array.from(atob(padded), character => character.charCodeAt(0));
  const subscription = await registration.pushManager.getSubscription() ??
    await registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: bytes });
  await saveSubscription(subscription, language);
  localStorage.setItem(ownerKey, userId);
}

export async function disableDailyPush() {
  const subscription = await currentSubscription();
  if (subscription) {
    const response = await fetch("/api/push/subscription", {
      method: "DELETE", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ endpoint: subscription.endpoint }),
    });
    if (!response.ok) throw new Error("unregister");
    await subscription.unsubscribe();
  }
  localStorage.removeItem(ownerKey);
}

// Refresh the timezone and language only for the account that opted in on this device.
export async function refreshDailyPush(language: PushLanguage) {
  const owner = localStorage.getItem(ownerKey);
  if (!owner) return;
  const subscription = await currentSubscription();
  if (!subscription) return;
  const response = await fetch("/api/push/config", { cache: "no-store" });
  if (!response.ok) return;
  const { userId, publicKey } = await response.json() as { userId: string; publicKey: string | null };
  if (userId === owner && publicKey) await saveSubscription(subscription, language);
}
