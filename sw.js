// Guarda la app en el dispositivo para que abra sin internet.
// Responde siempre con la copia guardada y, si hay conexión, la actualiza para la próxima vez.
const CACHE = "sq3r-app-1";
const SHELL = ["./", "config.js", "manifest.webmanifest", "icon-192.png", "icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(SHELL.map(u => new Request(u, { cache: "reload" }))))
    .then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith("sq3r-app-") && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return;
  const key = r.mode === "navigate" ? self.registration.scope : u.origin + u.pathname;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const hit = await c.match(key);
    const net = fetch(r.mode === "navigate" ? key : r, { cache: "no-cache" }).then(async res => {
      if (res.ok && !res.redirected) await c.put(key, res.clone());
      return res;
    });
    if (!hit) return net;
    e.waitUntil(net.catch(() => {}));
    return hit;
  })());
});
