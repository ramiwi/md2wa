/**
 * Service Worker for MD2WA
 * Enables offline functionality
 */

const CACHE_PREFIX = `md2wa:${self.registration.scope}:`;
const CACHE_NAME = `${CACHE_PREFIX}v1`;
const HOME_URL = self.registration.scope;
const ASSETS = [
    './',
    'style.css',
    'app.js',
    'manifest.json',
    'icons/icon-192.png',
    'icons/icon-512.png'
].map(path => new URL(path, HOME_URL).href);

// Install event - cache assets
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(ASSETS))
            .then(() => self.skipWaiting())
    );
});

// Activate event - clean old caches
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            .then(keys => Promise.all(
                keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
                    .map(key => caches.delete(key))
            ))
            .then(() => self.clients.claim())
    );
});

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request, { cacheName: CACHE_NAME })
            .then(response => response || fetch(event.request))
            .catch(() => {
                // Fallback for navigation requests
                if (event.request.mode === 'navigate') {
                    return caches.match(HOME_URL, { cacheName: CACHE_NAME });
                }
                return Response.error();
            })
    );
});


