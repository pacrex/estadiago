# Servidor de ejemplo para notificaciones push

1. `npm install`
2. `npm run claves` genera la clave pública y la privada (VAPID).
3. Pega la clave **pública** en la página `notificaciones.html` (sección 3) y pulsa "Suscribirme".
4. Copia el JSON de la suscripción en `suscripcion.json`.
5. Pon las dos claves en `enviar.js` (o en las variables VAPID_PUBLIC y VAPID_PRIVATE) y ejecuta `npm run enviar`.

La clave privada no se publica nunca en el sitio ni en GitHub.
