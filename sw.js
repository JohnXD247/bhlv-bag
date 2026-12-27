// Network first so updates arrive; saved copy when there is no signal.
const C = 'bhlv-bag-v4', D = ['u1-strip-cruise.gif','u2-sphere.gif','u3-jackpot.gif','u4-welcome-sign.gif','u5-upgrade.gif','u6-pemf-schumann.gif','u7-red-light.gif','t1-bfr-muscle.gif','t2-stronger-bones.gif','t3-osteostrong-skeleton.gif','t4-foundation-first.gif','t5-hydrogen.gif','t6-braintap-flex.gif','t7-braintap-poolside.gif','t8-owh-eagle.gif','t9-jtf-k9s.gif','ta-chakra-wings.gif','tb-nevada-bfr.gif','tc-submariner.gif','s1-wtf-drips.gif','s2-wtf-stamp.gif','s3-wtf-story.gif','s4-braintap-neon.gif','s5-braintap-marquee.gif','s6-recharging-cells.gif','s7-american-made.gif','s8-frequency.gif','01-logo-neon.gif','03-ask-me.gif','06-wellness-crew.gif','07-qr-code.png','09-qr-big.png'];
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
