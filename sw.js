const CACHE_NAME = 'eisenhower-cache-v1';
const ASSETS = [
  'index.html',
  'manifest.json'
];

// Instala o cache local
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
});

// Entrega os arquivos salvos em cache se estiver offline
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});