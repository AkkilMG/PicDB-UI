const NOTIFICATION_ICON = "/assets/logo/android-chrome-192x192.png";
const NOTIFICATION_BADGE = "/assets/logo/pikdb-mark-64.png";

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("message", (event) => {
  const data = event.data || {};
  if (data.type !== "SHOW_NOTIFICATION" || !data.payload) return;

  const payload = data.payload;
  event.waitUntil(
    self.registration.showNotification(payload.title || "PikDB", {
      body: payload.body || "",
      icon: NOTIFICATION_ICON,
      badge: NOTIFICATION_BADGE,
      tag: payload.tag || "pikdb-notification",
      data: { url: payload.url || "/dashboard/notification" },
    })
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const target = event.notification.data?.url || "/dashboard/notification";

  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((clients) => {
      for (const client of clients) {
        if ("focus" in client) {
          client.navigate(target);
          return client.focus();
        }
      }
      return self.clients.openWindow(target);
    })
  );
});
