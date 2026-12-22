// Trading Gym (was Size Gym) offline helper. Raise VERSION when you upload a new index.html so phones pick it up.
const VERSION = 'sizegym-42';
const FILES = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './daylow.html', './DayLowPhoneData.js', './swarm.html', './train.html', './TrainPhoneData.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k))))); self.clients.claim(); });
// online: get the newest version and keep a copy; offline: use the copy
self.addEventListener('fetch', e => {
  e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); caches.open(VERSION).then(c => c.put(e.request, cp)); return r; })
    .catch(() => caches.match(e.request, {ignoreSearch: true}).then(r => r || caches.match('./index.html'))));
});
