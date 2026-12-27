const CACHE_NAME = 'tauthadis-offline-app-v12';
const DATA_CACHE_NAME = 'tauthadis-offline-json-v12';

const APP_SHELL_ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/favicon.ico',
  '/pwa-192x192.png',
  '/pwa-512x512.png',
  '/pwa-maskable-512x512.png',
  '/apple-touch-icon.png',
  '/assets/taut-hadis-logo-theme.png',
  '/widgets/taut-hadis-widget.json',
  '/widgets/taut-hadis-widget-data.json',
  '/data/manifest.json',
  '/data/master-manifest.json',
  '/data/modul_pemantapan_fardu_ain_yadim_v053_qa.json',
  '/assets/aistudio/himpunan_nota_islam_9fac245b.json',
  '/assets/aistudio/terjemah_kitab_jurumiyah_2425a880.json',
];

function isDevOrApiPath(url) {
  const p = url.pathname;
  return (
    p.startsWith('/api/') ||
    p.startsWith('/@vite') ||
    p.startsWith('/@fs') ||
    p.startsWith('/@id') ||
    p.startsWith('/@react-refresh') ||
    p.startsWith('/src/') ||
    p.startsWith('/node_modules/') ||
    /\.(?:ts|tsx|jsx|mts|cts)$/i.test(p)
  );
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => Promise.allSettled(APP_SHELL_ASSETS.map((asset) => cache.add(asset))))
      .catch(() => {})
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME && key !== DATA_CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (isDevOrApiPath(url)) return;

  // Navigation (Offline APK / PWA App Shell Launch without internet):
  // Network-first with timeout fallback to cached '/' or '/index.html'
  if (request.mode === 'navigate' || url.pathname === '/' || url.pathname.endsWith('.html')) {
    event.respondWith(
      fetch(request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const clone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(request, clone);
              cache.put('/', networkResponse.clone());
            });
          }
          return networkResponse;
        })
        .catch(async () => {
          const cachedExact = await caches.match(request);
          if (cachedExact) return cachedExact;
          const cachedRoot = await caches.match('/');
          if (cachedRoot) return cachedRoot;
          return (await caches.match('/index.html')) || Response.error();
        })
    );
    return;
  }

  // Static JS/CSS bundles: network-first, fallback to cache so offline APK runs smoothly
  if (/\.(?:js|mjs|css)$/i.test(url.pathname)) {
    event.respondWith(
      fetch(request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const clone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
          }
          return networkResponse;
        })
        .catch(() => caches.match(request))
    );
    return;
  }

  // Data JSON & Media Assets: Cache-first / Stale-while-revalidate for fast zero-internet access
  event.respondWith(
    caches.open(DATA_CACHE_NAME).then(async (dataCache) => {
      const cachedResponse =
        (await dataCache.match(request)) || (await caches.match(request));

      const fetchPromise = fetch(request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            dataCache.put(request, networkResponse.clone());
          }
          return networkResponse;
        })
        .catch(() => cachedResponse);

      return cachedResponse || fetchPromise;
    })
  );
});

// Background Sync API: Flush queued operations once network reconnects
self.addEventListener('sync', (event) => {
  if (event.tag === 'tauthadis-sync-queue') {
    event.waitUntil(
      (async () => {
        try {
          const cache = await caches.open(DATA_CACHE_NAME);
          const manifestRes = await fetch('/data/master-manifest.json', { cache: 'no-cache' });
          if (manifestRes.ok) {
            await cache.put('/data/master-manifest.json', manifestRes);
          }
          const clients = await self.clients.matchAll({ includeUncontrolled: true });
          for (const client of clients) {
            client.postMessage({ type: 'TAUTHADIS_BG_SYNC_DONE', timestamp: Date.now() });
          }
        } catch {
          // Will retry on next connectivity window
        }
      })()
    );
  }
});

// Periodic Background Sync API: Refresh manifest & daily widget data periodically
self.addEventListener('periodicsync', (event) => {
  if (event.tag === 'tauthadis-daily-kitab-sync') {
    event.waitUntil(
      (async () => {
        try {
          const cache = await caches.open(DATA_CACHE_NAME);
          const targets = [
            '/data/manifest.json',
            '/data/master-manifest.json',
            '/widgets/taut-hadis-widget-data.json',
          ];
          await Promise.allSettled(
            targets.map(async (url) => {
              const res = await fetch(url, { cache: 'no-cache' });
              if (res.ok) await cache.put(url, res);
            })
          );
        } catch {
          // Ignore offline errors during periodic sync
        }
      })()
    );
  }
});

// Web Push Notifications API
self.addEventListener('push', (event) => {
  let payload = {
    title: 'Taut Hadis — Mencari Sinar Nur Ilahi',
    body: 'Rujukan hadis & kitab muktabar sedia dibaca secara dalam atau luar talian.',
    url: '/',
  };

  if (event.data) {
    try {
      const json = event.data.json();
      payload = { ...payload, ...json };
    } catch {
      const text = event.data.text();
      if (text) payload.body = text;
    }
  }

  event.waitUntil(
    self.registration.showNotification(payload.title, {
      body: payload.body,
      icon: '/pwa-192x192.png',
      badge: '/pwa-192x192.png',
      data: { url: payload.url || '/' },
    })
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = (event.notification.data && event.notification.data.url) || '/';

  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ('focus' in client) {
          return client.focus();
        }
      }
      if (self.clients.openWindow) {
        return self.clients.openWindow(targetUrl);
      }
      return undefined;
    })
  );
});
