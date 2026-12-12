const CACHE_PREFIX = "materu-pwa";
const CACHE_VERSION = `${CACHE_PREFIX}-v1`;
const SHELL_CACHE = `${CACHE_VERSION}-shell`;
const PAGE_CACHE = `${CACHE_VERSION}-pages`;
const ASSET_CACHE = `${CACHE_VERSION}-assets`;
const SHELL_FILES = [
  "/offline.html",
  "/brand/materu-app-icon-192.png",
  "/brand/materu-app-icon-512.png",
  "/brand/materu-app-icon-maskable-512.png",
  "/brand/materu-apple-touch-icon.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE)
      .then((cache) => cache.addAll(SHELL_FILES))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys
        .filter((key) => key.startsWith(`${CACHE_PREFIX}-`) && !key.startsWith(CACHE_VERSION))
        .map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin || url.pathname === "/sw.js") return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            event.waitUntil(caches.open(PAGE_CACHE).then((cache) => cache.put(request, copy)));
          }
          return response;
        })
        .catch(async () => (await caches.match(request, { ignoreSearch: true })) || (await caches.match("/")) || caches.match("/offline.html")),
    );
    return;
  }

  const isNextStatic = url.pathname.startsWith("/_next/static/");
  const isPublicAsset = /\.(?:avif|css|gif|ico|jpe?g|js|png|svg|webp|woff2?)$/i.test(url.pathname);
  const isOptimizedImage = url.pathname === "/_next/image";
  if (!isNextStatic && !isPublicAsset && !isOptimizedImage) return;

  event.respondWith(
    caches.match(request).then((cached) => {
      const fresh = fetch(request).then((response) => {
        if (response.ok) {
          const copy = response.clone();
          event.waitUntil(caches.open(ASSET_CACHE).then((cache) => cache.put(request, copy)));
        }
        return response;
      });
      return cached || fresh;
    }),
  );
});
