/* Forever, My Darling — service worker.
   Caches the whole little universe so it opens instantly and works with no signal. */
const VERSION = "fmd-v1";
const SHELL = [
  "./",
  "./index.html",
  "./style.css",
  "./config.js",
  "./script.js",
  "./manifest.webmanifest",
  "./assets/fonts/fonts-inline.css",
  "./assets/fonts/cormorant.woff2",
  "./assets/fonts/cormorant-italic.woff2",
  "./assets/fonts/caveat.woff2",
  "./assets/fonts/greatvibes.woff2",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/icons/maskable-512.png",
  "./assets/icons/apple-touch-icon.png",
  "./assets/images/rose.jpg",
  "./assets/images/lilies.jpg",
  "./assets/images/memory-1.jpg",
  "./assets/images/memory-2.jpg",
  "./assets/images/memory-3.jpg",
  "./assets/images/secret.jpg",
  "./assets/images/art-cover.jpg"
];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(VERSION);
    // add one by one: a single 404 must not sink the whole install
    await Promise.allSettled(SHELL.map(url => cache.add(new Request(url, { cache: "reload" }))));
    self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  // pages: fresh when there's signal, cached when there isn't
  if (req.mode === "navigate") {
    event.respondWith((async () => {
      const cache = await caches.open(VERSION);
      try {
        const fresh = await fetch(req);
        cache.put("./index.html", fresh.clone());
        return fresh;
      } catch (err) {
        return (await cache.match(req, { ignoreSearch: true })) ||
               (await cache.match("./index.html")) ||
               new Response("<h1>Offline</h1>", { headers: { "Content-Type": "text/html" } });
      }
    })());
    return;
  }

  // everything else: cache-first, refreshed quietly in the background
  event.respondWith((async () => {
    const cache = await caches.open(VERSION);
    const hit = await cache.match(req, { ignoreSearch: true });
    if (hit) {
      fetch(req).then(res => { if (res && res.ok) cache.put(req, res.clone()); }).catch(() => {});
      return hit;
    }
    try {
      const res = await fetch(req);
      if (res && res.ok) cache.put(req, res.clone());
      return res;
    } catch (err) {
      return new Response("", { status: 504, statusText: "offline" });
    }
  })());
});
