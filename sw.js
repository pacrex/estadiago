// Service worker de EstadíaGo: guarda los archivos para que la app funcione sin internet.
const CACHE = 'estadiago-v4';
const ARCHIVOS = [
  './',
  './index.html',
  './app.html',
  './politica-de-privacidad.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './img/asesor.jpg',
  './img/asignaciones.jpg',
  './img/bitacora.jpg',
  './img/documentos.jpg',
  './img/inicio.jpg',
  './img/login.jpg',
  './img/panel.jpg',
  './img/revisar.jpg',
  './img/subir.jpg',
  './media/poster.jpg',
  './media/estadiago-demo.mp4'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((claves) => Promise.all(claves.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || e.request.headers.has('range') || e.request.url.endsWith('.mp4')) return;
  e.respondWith(
    caches.match(e.request).then((guardado) => {
      if (guardado) return guardado;
      return fetch(e.request).then((resp) => {
        const copia = resp.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copia));
        return resp;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
