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

/**
 * PROVEEDOR DE FORMULARIOS
 *
 * Opción 1 — FormSubmit (sin cuenta, pero HOY ESTÁ CAÍDO: devuelve 521)
 *   endpoint: ''            → usa https://formsubmit.co/ajax/<email>
 *
 * Opción 2 — Web3Forms (funciona; clave gratuita en 1 minuto)
 *   endpoint:  'https://api.web3forms.com/submit'
 *   accessKey: 'tu-clave'   ← te la envían a tu email en web3forms.com
 *
 * Opción 3 — Formspree (requiere cuenta)
 *   endpoint: 'https://formspree.io/f/tu-id'
 */

window.ORBITA = {
  // Tu email. Aquí llegan los contactos y los avisos de descarga.
  email: 'jva.ingenieria.construccion@gmail.com',

  // URL del servicio de formularios. Vacío = FormSubmit.
  endpoint: '',

  // Clave del servicio, si lo necesita (Web3Forms).
  accessKey: '',

  // Si el envío falla, la descarga se permite igualmente (no bloquea al lector).
  permitirDescargaSiFalla: true,

  // Asunto de los avisos que te llegarán.
  asunto: 'Nueva descarga en orbita.studio',

  // Contador de descargas de GoatCounter (opcional). Ejemplo: 'orbita'.
  // Si lo rellenas, cada descarga suma. Sin cookies, sin datos personales.
  goatcounter: ''
};
