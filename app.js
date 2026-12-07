/* Órbita — comportamiento del sitio
 * Gate de email antes de descargar, formulario de contacto y contador. */
(() => {
  'use strict';

  const cfg = window.ORBITA || {};
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const gate = $('#gate');
  const gateForm = $('#gate-form');
  const gateOk = $('.gate-ok');
  const gateTitulo = $('#gate-titulo');
  const gateEnlace = $('#gate-enlace');
  const gateEmail = $('#g-email');
  const gateConsent = $('#g-consent');
  const gateEstado = $('#gate-form .form-estado');
  const gateBoton = $('#gate-form button[type="submit"]');

  let documentoActual = { nombre: '', archivo: '' };

  // ---------- estado de configuración ----------
  const endpoint = () =>
    cfg.endpoint || (cfg.email ? `https://formsubmit.co/ajax/${encodeURIComponent(cfg.email)}` : '');

  if (!endpoint()) {
    document.body.classList.add('borrador');
    const aviso = document.createElement('p');
    aviso.className = 'borrador-aviso';
    aviso.innerHTML = 'MODO BORRADOR · falta el email en <code>config.js</code>';
    document.body.appendChild(aviso);
    console.warn('[Órbita] Sin email ni endpoint configurado: los envíos NO se registran. Edita config.js.');
  }

  // ---------- descargas ----------
  function descargar(archivo, nombre) {
    const a = document.createElement('a');
    a.href = archivo;
    a.download = nombre;
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  function contar(etiqueta) {
    if (!cfg.goatcounter) return;
    try {
      if (window.goatcounter && window.goatcounter.count) {
        window.goatcounter.count({ path: `/descarga/${etiqueta}`, event: true });
      }
    } catch (_) { /* nunca debe romper la descarga */ }
  }

  // ---------- envío ----------
  async function enviar(datos) {
    const url = endpoint();
    if (!url) return { ok: false, motivo: 'sin-configurar' };
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          _subject: cfg.asunto || 'Nuevo mensaje desde el sitio',
          _captcha: 'false',
          _template: 'table',
          ...(cfg.accessKey ? { access_key: cfg.accessKey } : {}),
          origen: location.href,
          ...datos
        })
      });
      const cuerpo = await res.json().catch(() => ({}));
      const exito = res.ok && (cuerpo.success === true || cuerpo.success === 'true');
      return { ok: exito, motivo: exito ? '' : (cuerpo.message || 'respuesta no válida') };
    } catch (err) {
      return { ok: false, motivo: 'red' };
    }
  }

  function marcarInvalido(input, invalido) {
    input.setAttribute('aria-invalid', invalido ? 'true' : 'false');
  }

  // ---------- gate ----------
  function abrirGate(nombre, archivo) {
    documentoActual = { nombre, archivo };
    gateTitulo.textContent = nombre;
    gateForm.hidden = false;
    gateOk.hidden = true;
    gateEstado.textContent = '';
    gateEstado.className = 'form-estado';
    gateEmail.value = '';
    gateConsent.checked = false;
    marcarInvalido(gateEmail, false);
    gateEnlace.href = archivo;
    gateEnlace.setAttribute('download', archivo.split('/').pop());
    if (typeof gate.showModal === 'function') gate.showModal();
    else gate.setAttribute('open', '');
    setTimeout(() => gateEmail.focus(), 30);
  }

  function cerrarGate() {
    if (typeof gate.close === 'function') gate.close();
    else gate.removeAttribute('open');
  }

  document.querySelectorAll('[data-doc]').forEach((btn) => {
    btn.addEventListener('click', () => abrirGate(btn.dataset.doc, btn.dataset.file));
  });

  $('#gate-seguir')?.addEventListener('click', cerrarGate);

  gate?.addEventListener('click', (e) => {
    if (e.target === gate) cerrarGate(); // clic en el fondo
  });

  // El <form method="dialog"> del botón cerrar ya cierra; aseguramos el reset.
  gate?.addEventListener('close', () => {
    gateForm.hidden = false;
    gateOk.hidden = true;
  });

  gateForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = gateEmail.value.trim();
    const consent = gateConsent.checked;

    marcarInvalido(gateEmail, !EMAIL_RE.test(email));
    if (!EMAIL_RE.test(email)) {
      gateEstado.textContent = 'Escribe un email válido, por ejemplo nombre@empresa.com';
      gateEstado.className = 'form-estado error';
      gateEmail.focus();
      return;
    }
    if (!consent) {
      gateEstado.textContent = 'Necesitamos tu consentimiento para enviarte el PDF.';
      gateEstado.className = 'form-estado error';
      gateConsent.focus();
      return;
    }

    gateBoton.disabled = true;
    gateBoton.textContent = 'Preparando…';
    gateEstado.textContent = '';

    const resultado = await enviar({
      tipo: 'descarga',
      email,
      documento: documentoActual.nombre,
      archivo: documentoActual.archivo,
      consentimiento: 'sí'
    });

    if (!resultado.ok && resultado.motivo !== 'sin-configurar' && !cfg.permitirDescargaSiFalla) {
      gateEstado.textContent = 'No hemos podido registrar tu email. Inténtalo de nuevo.';
      gateEstado.className = 'form-estado error';
      gateBoton.disabled = false;
      gateBoton.textContent = 'Descargar ahora';
      return;
    }

    descargar(documentoActual.archivo, documentoActual.archivo.split('/').pop());
    contar(documentoActual.archivo.split('/').pop().replace('.pdf', ''));

    gateForm.hidden = true;
    gateOk.hidden = false;
    gateBoton.disabled = false;
    gateBoton.textContent = 'Descargar ahora';
    $('#gate-enlace')?.focus();
  });

  // ---------- formulario de contacto ----------
  const formContacto = $('#form-contacto');
  formContacto?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const estado = $('#form-contacto .form-estado');
    const boton = formContacto.querySelector('button[type="submit"]');
    const nombre = $('#c-nombre').value.trim();
    const email = $('#c-email').value.trim();
    const mensaje = $('#c-mensaje').value.trim();
    const consent = $('#c-consent').checked;

    const falla = (msg, campo) => {
      estado.textContent = msg;
      estado.className = 'form-estado error';
      campo?.focus();
    };

    if (nombre.length < 2) return falla('Dinos cómo te llamas.', $('#c-nombre'));
    if (!EMAIL_RE.test(email)) return falla('Ese email no parece válido.', $('#c-email'));
    if (mensaje.length < 10) return falla('Cuéntanos algo más (10 caracteres mínimo).', $('#c-mensaje'));
    if (!consent) return falla('Necesitamos tu consentimiento para responderte.', $('#c-consent'));

    boton.disabled = true;
    boton.textContent = 'Enviando…';
    estado.textContent = '';
    estado.className = 'form-estado';

    const resultado = await enviar({ tipo: 'contacto', nombre, email, mensaje, consentimiento: 'sí' });

    if (resultado.ok) {
      estado.textContent = 'Mensaje enviado. Te respondemos en un día laborable.';
      estado.className = 'form-estado ok';
      formContacto.reset();
    } else if (resultado.motivo === 'red') {
      estado.textContent = 'No hemos podido enviarlo. Comprueba tu conexión o escríbenos por email.';
      estado.className = 'form-estado error';
    } else if (resultado.motivo === 'sin-configurar') {
      estado.textContent = 'Gracias. Te responderemos pronto.';
      estado.className = 'form-estado ok';
      console.warn('[Órbita] Contacto no registrado: falta configurar el email en config.js.');
      formContacto.reset();
    } else {
      estado.textContent = 'No hemos podido enviarlo. Escríbenos a hola@orbita.studio.';
      estado.className = 'form-estado error';
    }

    boton.disabled = false;
    boton.textContent = 'Enviar mensaje';
  });
})();
