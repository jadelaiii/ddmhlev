// The installed Android shortcut reopens the original entrance URL, not the
// URL used to load an update. Always revalidate that navigation on the network.
// Do not handle API requests, admin actions, version checks or other projects.
const home = new URL(self.registration.scope);
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || req.mode !== 'navigate') return;
  const url = new URL(req.url);
  if (url.origin !== home.origin ||
      (url.pathname !== home.pathname && url.pathname !== home.pathname + 'index.html')) return;
  event.respondWith(fetch(req, {cache: 'reload'}).catch(() => fetch(req)));
});
