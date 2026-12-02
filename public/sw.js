const CACHE_NAME = 'nuptia-web-v1';
const APP_ROOT = self.registration.scope;
const APP_SHELL = [
  APP_ROOT,
  new URL('manifest.webmanifest', APP_ROOT).href,
  new URL('nuptia-icon.svg', APP_ROOT).href,
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const response = await fetch(APP_ROOT);
    if (!response.ok) throw new Error(`Could not precache Nuptia app shell: ${response.status}`);
    const html = await response.text();
    const assets = [...html.matchAll(/(?:src|href)="([^"]+\.(?:js|css))"/g)]
      .map((match) => new URL(match[1], APP_ROOT).href);
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll([...APP_SHELL, ...assets]);
  })());
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(
      keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)),
    )),
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  if (event.request.mode === 'navigate') {
    event.respondWith(fetch(event.request).then((response) => {
      const copy = response.clone();
      void caches.open(CACHE_NAME).then((cache) => cache.put(APP_ROOT, copy));
      return response;
    }).catch(() => caches.match(APP_ROOT)));
    return;
  }
  event.respondWith(caches.match(event.request).then((cached) => cached || fetch(event.request).then((response) => {
    if (response.ok) {
      const copy = response.clone();
      void caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
    }
    return response;
  })));
});
