const CACHE = "pengeluaran-v2";
const FILE = ["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILE))));
// ambil dari internet dulu, kalau offline pakai simpanan
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).then(r => {
    const salin = r.clone();
    caches.open(CACHE).then(c => c.put(e.request, salin));
    return r;
  }).catch(() => caches.match(e.request)));
});
