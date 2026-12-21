/* Plantmap — service worker : coquille hors ligne + cache des tuiles */
const SHELL = 'plantmap-shell-v2';
const TILES = 'plantmap-tiles-v1';
const SHELL_FILES = ['index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
const MAX_TILES = 1200;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(SHELL_FILES)).then(() => self.skipWaiting()).catch(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks =>
    Promise.all(ks.filter(k => k !== SHELL && k !== TILES).map(k => caches.delete(k)))
  ).then(() => self.clients.claim()));
});

async function trimTiles() {
  const c = await caches.open(TILES);
  const keys = await c.keys();
  if (keys.length > MAX_TILES) await Promise.all(keys.slice(0, keys.length - MAX_TILES).map(k => c.delete(k)));
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // tuiles cartographiques : cache d'abord, réseau ensuite
  const isTile = /data\.geopf\.fr|tile\.openstreetmap\.org|arcgisonline\.com/.test(url.hostname);
  if (isTile) {
    e.respondWith((async () => {
      const c = await caches.open(TILES);
      const hit = await c.match(req);
      if (hit) return hit;
      try {
        const res = await fetch(req);
        if (res && (res.ok || res.type === 'opaque')) { c.put(req, res.clone()); trimTiles(); }
        return res;
      } catch (err) { return new Response('', { status: 504 }); }
    })());
    return;
  }

  // météo : réseau d'abord (l'app garde sa propre copie)
  if (url.hostname.includes('open-meteo.com')) return;

  // coquille de l'app : réseau d'abord, cache en secours.
  // Le cache d'abord servait l'ancienne version à chaque mise à jour, et il
  // fallait recharger deux fois pour voir le changement.
  if (url.origin === location.origin) {
    e.respondWith((async () => {
      const c = await caches.open(SHELL);
      try {
        const res = await Promise.race([
          fetch(req, { cache: 'no-cache' }),
          new Promise((_, rej) => setTimeout(() => rej(new Error('lent')), 3500)),
        ]);
        if (res && res.ok) { c.put(req, res.clone()); return res; }
        throw new Error('HTTP ' + (res && res.status));
      } catch (err) {
        const hit = await c.match(req) || await c.match('index.html');
        if (hit) return hit;
        return new Response('Hors ligne', { status: 503 });
      }
    })());
  }
});
