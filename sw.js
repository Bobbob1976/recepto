// Service Worker completely disabled - unregister and clear all caches
self.addEventListener('install', () => {
    self.skipWaiting();
});

self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.map(cacheName => caches.delete(cacheName))
            );
        }).then(() => {
            return self.clients.claim();
        }).then(() => {
            // Unregister this service worker
            return self.registration.unregister();
        })
    );
});

// Don't intercept any fetches - let everything go to network
self.addEventListener('fetch', event => {
    event.respondWith(fetch(event.request));
});
