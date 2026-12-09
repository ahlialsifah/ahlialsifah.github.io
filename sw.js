/* Ahli Al-Sifah: shows booking notifications. It does not cache or intercept pages. */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("push", e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { body: e.data ? e.data.text() : "" }; }
  e.waitUntil(self.registration.showNotification(d.title || "أهلي السيفة", {
    body: d.body || "", icon: "logo.png", badge: "logo.png", tag: d.tag || undefined, renotify: !!d.tag,
    dir: d.dir || "auto", lang: d.lang || "", data: { url: d.url || "./" }
  }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || "./", self.registration.scope);
  if (url.origin !== self.location.origin) return;
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(ws => {
    for (const w of ws) if (new URL(w.url).origin === url.origin && "focus" in w) { w.navigate(url.href); return w.focus(); }
    return self.clients.openWindow(url.href);
  }));
});
