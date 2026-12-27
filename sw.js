// Network first so updates arrive; saved copy when there is no signal.
const C = 'bhlv-bag-v2', D = ['s1-wtf-drips.gif','s2-wtf-stamp.gif','s3-wtf-story.gif','s4-braintap-neon.gif','s5-braintap-marquee.gif','s6-recharging-cells.gif','s7-american-made.gif','s8-frequency.gif','01-logo-neon.gif','02-bhlv-big.gif','03-ask-me.gif','04-hey-ces.gif','05-what-we-do.gif','06-wellness-crew.gif','07-qr-code.png','08-logo-scroll.gif'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(async c => {
  await c.addAll(['./', 'manifest.json', 'icon-192.png', 'icon-512.png', ...D.map(f => 'designs/' + f)]);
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
