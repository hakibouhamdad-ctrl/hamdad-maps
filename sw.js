const SHELL = 'hamdad-shell-v1';
const ASSETS = ['./', './index.html', './styles.css', './overrides.css', './app.js', './logo-placeholder.svg', './hamdad-maps-logo.png', './manifest.webmanifest'];
self.addEventListener('install', event => event.waitUntil(caches.open(SHELL).then(cache => cache.addAll(ASSETS))));
self.addEventListener('activate', event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== SHELL).map(k => caches.delete(k))))));
self.addEventListener('fetch', event => {
  if (new URL(event.request.url).origin !== location.origin) return;
  event.respondWith(caches.match(event.request).then(hit => hit || fetch(event.request).then(response => {
    const copy = response.clone(); caches.open(SHELL).then(cache => cache.put(event.request, copy)); return response;
  })));
});
