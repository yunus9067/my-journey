self.addEventListener("push", event => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch {}
  const title = typeof data.title === "string" ? data.title : "CloudsDays";
  const body = typeof data.body === "string" ? data.body : "Buka jurnal untuk melihat pengingat harian.";
  event.waitUntil(self.registration.showNotification(title, {
    body, icon: "/icon.svg", tag: "cloudsdays-daily", data: { path: "/dashboard" },
  }));
});

self.addEventListener("notificationclick", event => {
  event.notification.close();
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    const existing = windows.find(client => new URL(client.url).origin === self.location.origin);
    if (existing) {
      await existing.navigate("/dashboard");
      return existing.focus();
    }
    return self.clients.openWindow("/dashboard");
  })());
});
