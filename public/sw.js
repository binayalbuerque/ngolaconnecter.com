const CACHE_NAME = 'ngolaconnecter-public-v1';
const OFFLINE_URL = '/offline.html';

function isPublicPage(pathname) {
  return pathname === '/' ||
    pathname.startsWith('/projectos-iniciativas/') ||
    pathname.startsWith('/oportunidades/') ||
    pathname.startsWith('/recursos/') ||
    /^\/comunidade\/(feed|membros)(\/.*)?\/?$/.test(pathname);
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.add(OFFLINE_URL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key.startsWith('ngolaconnecter-public-') && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);

  if (
    request.method !== 'GET' ||
    request.mode !== 'navigate' ||
    url.origin !== self.location.origin ||
    url.search ||
    request.headers.has('authorization') ||
    request.headers.has('cookie') ||
    !isPublicPage(url.pathname)
  ) {
    return;
  }

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);

    try {
      const response = await fetch(request);
      const cacheControl = response.headers.get('cache-control') || '';
      if (
        response.ok &&
        !response.headers.has('set-cookie') &&
        !/\b(private|no-store)\b/i.test(cacheControl)
      ) {
        try {
          await cache.put(request, response.clone());
        } catch (error) {
          console.error('Could not cache public page for offline use.', error);
        }
      }
      return response;
    } catch {
      return (await cache.match(request)) ||
        (await cache.match(OFFLINE_URL)) ||
        Response.error();
    }
  })());
});
