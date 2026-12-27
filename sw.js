// Network first so updates arrive; saved copy when there is no signal.
importScripts('designs.js');
const C = 'bhlv-bag-v' + self.VERSION, D = self.PRESETS.map(p => p[0]);
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(async c => {
  await c.addAll(['./', 'manifest.json', 'designs.js', 'icon-192.png', 'icon-512.png', ...D.map(f => 'designs/' + f)]);
  try { // the lettering font
    const u = 'https://fonts.googleapis.com/css2?family=Bangers&display=swap', r = await fetch(u); await c.put(u, r.clone());
    for (const m of (await r.text()).matchAll(/url\((https:[^)]+)\)/g)) await c.add(m[1]);
  } catch {}
  self.skipWaiting();
})));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('bhlv-bag-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { if (e.request.method !== 'GET') return;
  e.respondWith((async () => { const c = await caches.open(C);
    try { const r = await fetch(e.request, { signal: AbortSignal.timeout(4000) }); if (r.ok) c.put(e.request, r.clone()); return r; }
    catch (x) { const h = await c.match(e.request, { ignoreSearch: e.request.mode === 'navigate' }); if (h) return h; throw x; } })()); });
