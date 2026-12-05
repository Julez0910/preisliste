// Sorgt dafür, dass die App nach dem ersten Öffnen auch ohne Internet läuft.
// Mit Netz wird immer die neueste Version geladen (also auch neue Preise),
// ohne Netz (oder wenn es länger als 3 Sekunden dauert) die gespeicherte.
const CACHE = "preisliste";

// Die Icons der Getränke direkt aus preise.js holen, damit sie auch offline da sind.
importScripts("preise.js");
const ICONS = KATEGORIEN.flatMap(k => k.getraenke.map(g => g[2])).filter(Boolean).map(i => "icons/" + i + ".svg");
const DATEIEN = ["./", "index.html", "preise.js", "manifest.json", "icon.svg",
  "icons/recycle.svg", "icons/delete.svg", "icons/trash.svg", ...new Set(ICONS)];

self.addEventListener("install", e => {
  // einzeln speichern, damit ein vertippter Icon-Name nicht alles blockiert
  e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(DATEIEN.map(d => c.add(d)))));
  self.skipWaiting();
});

self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const timeout = new Promise((_, nein) => setTimeout(nein, 3000));
      const antwort = await Promise.race([fetch(e.request), timeout]);
      if (antwort.ok) cache.put(e.request, antwort.clone());
      return antwort;
    } catch {
      return (await cache.match(e.request, { ignoreSearch: true })) || fetch(e.request);
    }
  })());
});
