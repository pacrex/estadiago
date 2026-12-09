// Service worker de EstadíaGo: guarda los archivos para que la app funcione sin internet.
const CACHE = 'estadiago-v4';
const ARCHIVOS = ['./', './index.html', './app.html', './politica-de-privacidad.html', './manifest.json', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './img/asesor.jpg', './img/asignaciones.jpg', './img/bitacora.jpg', './img/documentos.jpg', './img/inicio.jpg', './img/login.jpg', './img/panel.jpg', './img/revisar.jpg', './img/subir.jpg', './media/poster.jpg', './notificaciones.html'];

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

// ---- Notificaciones push (Subproducto 6) ----
// Muestra una notificación con el mismo formato, venga de un push real o de la demostración.
function mostrarNotificacion(datos) {
  const d = Object.assign({ titulo: 'EstadíaGo', cuerpo: 'Tienes una novedad en tu expediente.', url: './app.html' }, datos || {});
  return self.registration.showNotification(d.titulo, {
    body: d.cuerpo,
    icon: './icons/icon-192.png',
    badge: './icons/icon-192.png',
    tag: d.tag || 'estadiago',
    data: { url: d.url },
    actions: [{ action: 'abrir', title: 'Abrir' }, { action: 'cerrar', title: 'Cerrar' }]
  });
}

// Llega un mensaje push desde el servidor (aunque la app esté cerrada).
self.addEventListener('push', (e) => {
  let datos = {};
  try { datos = e.data ? e.data.json() : {}; } catch (err) { datos = { cuerpo: e.data ? e.data.text() : '' }; }
  e.waitUntil(mostrarNotificacion(datos));
});

// La página de demostración pide una notificación sin pasar por un servidor.
self.addEventListener('message', (e) => {
  if (e.data && e.data.tipo === 'simular-push') e.waitUntil(mostrarNotificacion(e.data.datos));
});

// El usuario toca la notificación: se abre o se enfoca la app.
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  if (e.action === 'cerrar') return;
  const destino = new URL((e.notification.data && e.notification.data.url) || './app.html', self.registration.scope).href;
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((ventanas) => {
      for (const v of ventanas) { if (v.url === destino && 'focus' in v) return v.focus(); }
      return self.clients.openWindow(destino);
    })
  );
});
