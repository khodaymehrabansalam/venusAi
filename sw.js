const CACHE_NAME = "venusai-static-v1";
const STATIC_ASSETS = [
  "./",
  "./index.html",
  "./en/",
  "./en/index.html",
  "./ar/",
  "./ar/index.html",
  "./styles.css",
  "./script.js",
  "./manifest.webmanifest",
  "./robots.txt",
  "./sitemap.xml",
  "./assets/inclusion-illustration.svg",
  "./assets/pwa-icon.svg",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(STATIC_ASSETS))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith("venusai-static-") && key !== CACHE_NAME)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);

  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(request)
      .then(async (response) => {
        if (response.ok && response.type === "basic") {
          try {
            const cache = await caches.open(CACHE_NAME);
            await cache.put(request, response.clone());
          } catch (error) {
            console.error("VenusAI could not cache a page for offline use.", error);
          }
        }
        return response;
      })
      .catch(async () => {
        const cached = await caches.match(request, { ignoreSearch: true });
        if (cached) return cached;

        if (request.mode === "navigate") {
          const fallback = /(?:^|\/)en(?:\/|$)/.test(url.pathname)
            ? "./en/index.html"
            : /(?:^|\/)ar(?:\/|$)/.test(url.pathname)
              ? "./ar/index.html"
              : "./index.html";
          const page = await caches.match(fallback);
          if (page) return page;
        }

        return new Response("This VenusAI page is not available offline yet.", {
          status: 503,
          headers: { "Content-Type": "text/plain; charset=utf-8" },
        });
      }),
  );
});
