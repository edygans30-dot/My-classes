// Service worker My Classes: menyimpan aplikasi dan library agar bisa dibuka saat offline.
// Ubah VERSI setiap kali index.html diperbarui, supaya cache lama dibersihkan.
const VERSI = "myclasses-v3";
const ASET_LOKAL = ["./", "./index.html", "./manifest.json"];
const ASET_CDN = [
  "https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js",
  "https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js",
  "https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js",
  "https://cdnjs.cloudflare.com/ajax/libs/jsQR/1.4.0/jsQR.min.js",
  "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(VERSI);
    await cache.addAll(ASET_LOKAL);
    for (const url of ASET_CDN){
      try {
        const res = await fetch(url, { mode: "no-cors" });
        await cache.put(url, res);
      } catch (err) { /* lewati jika gagal; akan dicoba lagi saat dipakai */ }
    }
    self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const nama = await caches.keys();
    await Promise.all(nama.filter(n => n !== VERSI).map(n => caches.delete(n)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  event.respondWith((async () => {
    const cache = await caches.open(VERSI);
    // Halaman utama: ambil dari jaringan dulu supaya pembaruan langsung terlihat, lalu simpan.
    if (req.mode === "navigate"){
      try {
        const res = await fetch(req);
        if (res && res.ok) cache.put("./index.html", res.clone());
        return res;
      } catch (err) {
        return (await cache.match("./index.html")) || Response.error();
      }
    }
    // Aset lain: pakai cache dulu, jika belum ada ambil dari jaringan lalu simpan.
    const ada = await cache.match(req);
    if (ada) return ada;
    try {
      const res = await fetch(req);
      if (res && (res.ok || res.type === "opaque")) cache.put(req, res.clone());
      return res;
    } catch (err) {
      return Response.error();
    }
  })());
});
