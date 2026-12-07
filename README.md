# Órbita — sitio de recursos

Sitio estático con el sistema visual de Órbita y el taller de DeepSeek Harness.
Sin frameworks, sin build: HTML, CSS y un poco de JS.

## Publicación (GitHub Pages)

1. Settings → Pages → *Deploy from a branch* → rama `main`, carpeta `/ (root)`.
2. La URL queda como `https://<usuario>.github.io/orbita/`.

## Configuración obligatoria

Edita `config.js` y pon tu email en `email`. Sin ese dato:

- los formularios **no envían nada** (verás un aviso rosa "MODO BORRADOR");
- el gate deja descargar, pero no registra quién descarga.

Se usa [FormSubmit](https://formsubmit.co): la primera vez que alguien envíe un
formulario, te llega un correo de activación a esa dirección. Confírmalo una vez.

## Cómo se mide

- **Descargas:** cada envío del gate es un registro con email + documento. El
  número de registros = número de descargas.
- **Opcional:** si quieres un contador anónimo adicional, pon tu código de
  GoatCounter en `goatcounter` (config.js) y añade su script en `index.html`.

GitHub Pages no registra descargas por sí solo: no hay logs de acceso.

## Actualizar los PDFs

Reemplaza los archivos en `assets/pdf/` y, si cambia la portada, en
`assets/img/`. Los generadores están en `../pdf-corporativo/`.

## Estructura

```
index.html        portada, recursos, contacto
privacidad.html   política de privacidad
styles.css        sistema visual (rosa, cyan, negro)
app.js            gate de descarga + formularios
config.js         email y opciones (único archivo a tocar)
assets/pdf/       los dos PDFs
assets/img/       portadas en JPG
assets/fonts/     Inter y JetBrains Mono en woff2
```
