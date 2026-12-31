// Erst Netz (damit Updates sofort ankommen), offline aus dem Cache.
const CACHE = 'preggo-v47';
const FILES = ['./', 'index.html', 'css/app.css', 'css/frech.css', 'js/app.js', 'js/core.js', 'js/photos.js', 'js/merge.js', 'js/export-doc.js', 'js/search.js', 'js/sync.js', 'js/plus.js', 'js/features.js', 'js/config.js', 'js/vendor/supabase.js', 'js/data/weeks.js', 'js/data/week-more.js', 'js/data/tasks.js', 'js/data/twins.js', 'js/data/baby.js', 'js/data/loss.js', 'js/data/foods.js', 'js/data/foods-db.js', 'js/data/fruits.js', 'js/data/myths.js', 'js/data/family.js', 'js/data/moments.js', 'js/data/food-why.js', 'js/data/extras.js',
  'fonts/nunito.woff2', 'fonts/fraunces.woff2', 'icon.svg', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'manifest.webmanifest'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
