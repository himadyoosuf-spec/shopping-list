// Change the cache version when releasing a new app shell.
const CACHE = 'shopping-list-shell-v4';
const BASE = self.registration.scope;
const SHELL = ['index.html','manifest.json','icon-192.png','icon-512.png','icon-maskable-512.png']
  .map(path => new URL(path, BASE).href);
const HOME = SHELL[0];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(SHELL.map(url => new Request(url, {cache:'reload'})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith('shopping-list-shell-') && key !== CACHE) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(BASE)) return;
  if (request.mode === 'navigate') {
    const url = new URL(request.url);
    if (![new URL(BASE).pathname, new URL(HOME).pathname].includes(url.pathname)) return;
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response.ok) {
          const cache = await caches.open(CACHE);
          await cache.put(HOME, response.clone());
        }
        return response;
      } catch {
        return (await caches.match(HOME)) || new Response('Shopping List is offline. Open it online once to finish setup.', {status:503, headers:{'Content-Type':'text/plain'}});
      }
    })());
  } else if (SHELL.includes(request.url)) {
    event.respondWith((async () => {
      const cached = await caches.match(request);
      if (cached) return cached;
      return fetch(request);
    })());
  }
});
