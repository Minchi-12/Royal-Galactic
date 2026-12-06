/* Royal Galactic — service worker: keeps the game playable offline once it has been opened.
 * Bump VERSION whenever a game file changes so phones pick up the new build. */
const VERSION = 'rg-v2';
const SHELL = ['./', 'index.html', 'lab.html', 'css/style.css', 'js/engine.js', 'js/levels.js', 'js/sprites.js', 'js/board.js',
  'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
// Network first for the game files (fresh after an update), cache as the offline fallback; fonts are cached as they load.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok || r.type === 'opaque') { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(m => m || caches.match('index.html'))));
});
