/*
 * Offline support for Dr. Usama Younas's clinic site.
 *  - Pages: network first, so a parent sees today's hours; if there is no signal, the last copy seen opens
 *    instead. The home, visit, vaccination, booking and questions pages are saved when the app is first installed.
 *  - Built files and pictures: kept after first use, so a saved page can draw itself.
 * __BUILD__ and __PHONE__ are filled in at build time by tools/agent-files.mjs; a new build makes browsers update.
 */
const VERSION = "__BUILD__";
const PAGES = `pages-${VERSION}`;
const FILES = `files-${VERSION}`;
const SCOPE = self.registration.scope;
const PRECACHE = ["./", "visit/", "vaccination/", "book/", "faq/"];
const WAIT_MS = 3500;
const HASHED = /-[A-Za-z0-9_-]{8}\.(?:js|css|woff2?)$/;

const at = (path) => new URL(path, SCOPE).href;
const keyOf = (href) => {
  const u = new URL(href);
  u.search = "";
  u.hash = "";
  return u.href;
};
const withSlash = (href) => (href.endsWith("/") || /\.[a-z0-9]+$/i.test(href) ? href : `${href}/`);

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const pages = await caches.open(PAGES);
      const files = await caches.open(FILES);
      for (const path of PRECACHE) {
        try {
          const response = await fetch(new Request(at(path), { cache: "reload" }));
          if (!response.ok) continue;
          await pages.put(at(path), response.clone());
          const html = await response.text();
          const found = html.match(/(?:src|href)="[^"]*\/assets\/[^"]+\.(?:js|css|woff2|webp|png|jpg|svg)"/g) || [];
          await Promise.all(
            [...new Set(found.map((m) => m.slice(m.indexOf('"') + 1, -1)))].map(async (asset) => {
              try {
                const file = await fetch(new URL(asset, SCOPE));
                if (file.ok) await files.put(new URL(asset, SCOPE).href, file);
              } catch {
                /* a missing picture must not stop the install */
              }
            }),
          );
        } catch {
          /* offline during install: the pages are saved as they are visited */
        }
      }
    })(),
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) if (key !== PAGES && key !== FILES) await caches.delete(key);
      await self.clients.claim();
    })(),
  );
});

async function page(request) {
  const cache = await caches.open(PAGES);
  const key = keyOf(request.url);
  try {
    const response = await Promise.race([fetch(request), new Promise((_, reject) => setTimeout(reject, WAIT_MS))]);
    if (response.ok && response.type === "basic" && !response.redirected) await cache.put(key, response.clone());
    return response;
  } catch {
    const saved = (await cache.match(key)) || (await cache.match(withSlash(key))) || (await cache.match(at("./")));
    if (saved) return saved;
    return new Response(
      '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Offline</title><body style="font:20px/1.5 system-ui;max-width:32rem;margin:15vh auto;padding:0 1.25rem"><h1>No internet right now</h1><p>Call the clinic on <a href="tel:__PHONE__">__PHONE__</a>. It is open every day from 3 pm to 11 pm.</p>',
      { headers: { "content-type": "text/html; charset=utf-8" } },
    );
  }
}

async function file(event) {
  const { request } = event;
  const cache = await caches.open(FILES);
  const saved = await cache.match(request);
  if (saved && HASHED.test(new URL(request.url).pathname)) return saved;
  const update = fetch(request).then((response) => {
    if (response.ok && response.type === "basic") cache.put(request, response.clone());
    return response;
  });
  if (saved) {
    event.waitUntil(update.catch(() => {}));
    return saved;
  }
  return update;
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || !url.href.startsWith(SCOPE)) return;
  if (request.mode === "navigate") event.respondWith(page(request));
  else if (url.pathname.includes("/assets/")) event.respondWith(file(event));
});
