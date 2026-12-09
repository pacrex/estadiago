// Envía una notificación push a una suscripción de EstadíaGo.
// Uso: 1) npm install   2) npm run claves   3) copia las claves en las variables de abajo
//      4) pega en suscripcion.json el JSON que muestra notificaciones.html   5) npm run enviar
const webpush = require('web-push');
const suscripcion = require('./suscripcion.json');

const CLAVE_PUBLICA = process.env.VAPID_PUBLIC || 'PEGA_AQUI_TU_CLAVE_PUBLICA';
const CLAVE_PRIVADA = process.env.VAPID_PRIVATE || 'PEGA_AQUI_TU_CLAVE_PRIVADA';

webpush.setVapidDetails('mailto:correo@ejemplo.com', CLAVE_PUBLICA, CLAVE_PRIVADA);

const mensaje = JSON.stringify({
  titulo: 'Entrega aprobada',
  cuerpo: 'Tu asesor aprobó tu plan de trabajo.',
  url: './app.html'
});

webpush.sendNotification(suscripcion, mensaje)
  .then(() => console.log('Notificación enviada.'))
  .catch((err) => console.error('Error al enviar:', err.statusCode, err.body));
