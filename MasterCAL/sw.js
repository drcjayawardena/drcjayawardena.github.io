/* owner 2026-12-13: the website root now redirects to /standalone/.
 * This replaces the old root service worker (published in place of FrontEND/sw.js): it deletes the old
 * website's caches ("mastercal-v…" only — the Standalone app's "mc-standalone-…" caches are kept),
 * removes itself, and reloads the open old-website tabs so they reach the redirect page. */
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf("mastercal-v") === 0; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.registration.unregister(); })
    .then(function () { return self.clients.matchAll({ type: "window" }); })
    .then(function (list) { list.forEach(function (c) { try { c.navigate(c.url); } catch (x) {} }); }));
});
