/*
 * Offline cache. Everything is saved on first visit. Online, the app's own files
 * come from the network, so the page and its scripts always match; the saved
 * copies are used when the network is unavailable.
 */
const CACHE = "jibiki-v8";
const SHELL = [
  "./", "index.html", "jibiki.css", "jibiki.js", "jibiki-data.js",
  "app.css", "app.js", "manifest.webmanifest",
  "tags.js", "bunpou-n2.js", "furigana.js", "usage.js", "anki.js", "related.js", "jlpt.js", "english.js", "english-words.js", "examples.js",
  "bunpou/bunpouhiki-N3.html", "bunpou/bunpouhiki-N2.html", "bunpou/bunpouhiki-N1.html",
  "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png"
];
const FONT_HOSTS = ["fonts.googleapis.com", "fonts.gstatic.com"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(SHELL.map(u => new Request(u, { cache: "reload" }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith("jibiki-") && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  const own = url.origin === location.origin;
  if (req.method !== "GET" || !(own || FONT_HOSTS.includes(url.hostname))) return;

  e.respondWith((async () => {
    const cache = await caches.open(CACHE);

    if (!own) { // fonts never change: saved copy first
      const hit = await cache.match(req);
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok || res.type === "opaque") await cache.put(req, res.clone());
      return res;
    }

    try {
      const res = await fetch(new Request(req.url, { cache: "no-cache" }));
      if (res.ok) {
        await cache.put(req, res.clone());
        return res;
      }
      return (await cache.match(req, { ignoreSearch: true })) || res;
    } catch (err) {
      const hit = await cache.match(req, { ignoreSearch: true });
      if (hit) return hit;
      throw err;
    }
  })());
});
