/* RÉVISION BAC · BEPC — service worker écrit à la main.
   Coquille précachée, annales mises en cache à la première ouverture. */
var VERSION = "rb-2026-6";
var COQUILLE = [
  "./", "index.html", "assets/styles.css", "assets/app.js",
  "content/contenu.js", "content/livres.js", "content/manuels.js", "content/annales.js",
  "manifest.webmanifest", "icons/icone-192.png", "icons/icone-512.png"
];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) {
    return c.addAll(COQUILLE).catch(function () {});
  }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (cles) {
    return Promise.all(cles.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener("message", function (e) {
  if (e.data && e.data.action === "activer") self.skipWaiting();
});

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin !== location.origin) return;

  e.respondWith(
    caches.match(req).then(function (cache) {
      if (cache) return cache;
      return fetch(req).then(function (rep) {
        if (rep && rep.status === 200) {
          var copie = rep.clone();
          caches.open(VERSION).then(function (c) { c.put(req, copie); });
        }
        return rep;
      }).catch(function () {
        if (req.mode === "navigate") return caches.match("index.html");
        return new Response("Hors connexion", { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } });
      });
    })
  );
});
