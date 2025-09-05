// Minimal service worker to prevent 404 errors and clear old caches
// This prevents the browser from trying to load a non-existent service worker

console.log('Service Worker: Minimal implementation loaded');

// Install event - skip waiting to activate immediately
self.addEventListener('install', (event) => {
  console.log('Service Worker: Installing minimal service worker');
  self.skipWaiting();
});

// Activate event - clean up old caches and take control
self.addEventListener('activate', (event) => {
  console.log('Service Worker: Activating minimal service worker');
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          console.log('Service Worker: Deleting cache', cacheName);
          return caches.delete(cacheName);
        })
      );
    }).then(() => {
      console.log('Service Worker: All caches cleared, taking control');
      return self.clients.claim();
    })
  );
});

// No fetch event handler to avoid the no-op warning
// The browser will handle all requests normally