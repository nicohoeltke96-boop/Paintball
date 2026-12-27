// Laedt immer zuerst die neueste Version. Ohne Internet kommt die zuletzt gespeicherte.
var C = 'paintball-1';
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || !/^https?:/.test(e.request.url)) return;
  e.respondWith(fetch(e.request).then(function (r) { if (r.ok || r.type === 'opaque') { var k = r.clone(); caches.open(C).then(function (c) { return c.put(e.request, k); }).catch(function () {}); } return r; }).catch(function () { return caches.match(e.request, { ignoreSearch: true }).then(function (m) { return m || Response.error(); }); }));
});
