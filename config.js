/* Órbita — configuración del sitio
 *
 * ⚠️  ÚNICO PASO OBLIGATORIO PARA PUBLICAR:
 *     pon tu email real en la línea de `email`.
 *
 * Sin ese dato el sitio funciona (los PDFs se descargan), pero los emails
 * NO llegan a ninguna parte: el gate queda en modo borrador y verás un
 * aviso rosa abajo a la izquierda.
 *
 * Cómo funciona:
 *  - Se usa FormSubmit (formsubmit.co), que no requiere cuenta: la primera
 *    vez que alguien envíe el formulario, FormSubmit te manda un correo de
 *    activación a esa dirección. Confírmalo una vez y ya recibes todo.
 *  - Si prefieres Formspree u otro servicio, pon su URL en `endpoint`.
 */

window.ORBITA = {
  // Tu email. Aquí llegan los contactos y los avisos de descarga.
  email: '',

  // Opcional: URL propia de un servicio de formularios (Formspree, Netlify...).
  // Si está vacía, se usa FormSubmit con el email de arriba.
  endpoint: '',

  // Si el envío falla, la descarga se permite igualmente (no bloquea al lector).
  permitirDescargaSiFalla: true,

  // Asunto de los avisos que te llegarán.
  asunto: 'Nueva descarga en orbita.studio',

  // Contador de descargas de GoatCounter (opcional). Ejemplo: 'orbita'.
  // Si lo rellenas, cada descarga suma. Sin cookies, sin datos personales.
  goatcounter: ''
};
