// Bump the version when changing the public offline assets.
const cacheName = "crt-public-v1";
const assets = [
  "/offline.html",
  "/crt-192.png",
  "/crt-512.png",
  "/crt-180.png",
];
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(cacheName)
      .then((cache) =>
        cache.addAll(
          assets.map((path) => new Request(path, { cache: "reload" })),
        ),
      ),
  );
});
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((k) => k.startsWith("crt-public-") && k !== cacheName)
          .map((k) => caches.delete(k)),
      );
      await self.clients.claim();
    })(),
  );
});
self.addEventListener("fetch", (event) => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== self.location.origin) return;
  if (assets.includes(url.pathname) && !url.search) {
    event.respondWith(
      caches.match(req, { cacheName }).then((hit) => hit || fetch(req)),
    );
  } else if (
    req.mode === "navigate" &&
    !/^\/(api|admin|dashboard|account|login|register|forgot-password|contact|verify|verification|training\/pathfinder)(\/|$)/.test(
      url.pathname,
    )
  ) {
    event.respondWith(
      fetch(req).catch(async () => {
        const offline = await caches.match("/offline.html", { cacheName });
        return offline
          ? new Response(offline.body, { headers: offline.headers })
          : Response.error();
      }),
    );
  }
});
