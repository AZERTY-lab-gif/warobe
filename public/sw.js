// WAROBE offline support: the app shell is kept; the cut-out engine is kept once downloaded.
const CACHE = "warobe-v1", ENGINE = "warobe-engine-v1";
const SHELL = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "wordmark.png", "logo.png", "fonts/instrumentsans-regular.woff", "fonts/instrumentsans-bold.woff", "fonts/instrument-serif-regular.woff", "fonts/instrument-serif-italic.woff", "fonts/italiana-regular.woff"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE && k !== ENGINE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  // the AI cut-out files are big and never change: keep them after the first download
  if (u.hostname === "staticimgly.com" || u.hostname === "cdn.jsdelivr.net") {
    e.respondWith(caches.open(ENGINE).then((c) => c.match(e.request).then((m) => m || fetch(e.request).then((r) => { if (r.ok) c.put(e.request, r.clone()); return r; }))));
    return;
  }
  if (u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); } return r; }).catch(() => caches.match(e.request).then((m) => m || caches.match("index.html"))));
});
