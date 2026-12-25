# evohumanscience.com

Sitio de EvoHuman · Organizational Wellness. Siete pantallas con una multitud en 3D que cambia de formación con cada idea.

- **Dónde vive:** hosting cPanel de GoDaddy, detrás de Cloudflare. Es estático: `index.html` (textos y estilos), `mundo.js` (interacción y 3D), `three.min.js` (librería, r160) y `solicitud.php`, que envía el formulario por correo a hola@evohumanscience.com.
- **Cómo se publica:** `.github/workflows/desplegar.yml` sube `web/` por FTPS en cada push a `main`. No corre hasta que existan los secretos y la variable `WEB_LISTO = si`.
- **`original/`**: copia de la página tal como estaba publicada el 15-dic-2026, capturada desde el navegador (no es el archivo fuente del servidor). Antes del primer despliegue, descarga el `index.html` real desde el Administrador de archivos de cPanel y guárdalo como respaldo.

- **Caché:** al cambiar `mundo.js`, sube el número `?v=` con el que lo llama `index.html`.

## Reglas de contenido
- Ninguna cifra de resultados que no venga de una medición real, con el número de participantes (n).
- Ningún testimonio sin una persona real que lo haya autorizado.
- Instrumentos: HRV en reposo, sueño, PSS-10, WHO-5. El EEG es una capa experiencial, no un resultado prometido.
- Se dice "organizational wellness", nunca "corporate wellness".
- Sin precios ni programas de pago por ahora (decisión del 22-dic-2026).
- NyrvoOS no aparece en este sitio.

## Contenido con evidencia

Los factores de la persona, los elementos de la organización y todas las referencias viven en `web/contenido.js`. Ahí están también las cinco necesidades de Maslow (`NECESIDADES`) y cuál atiende cada factor (`nec`). La numeración y la lista de referencias se arman solas a partir de ahí. Antes de agregar un estudio hay que leer al menos su resumen, comprobar el DOI y escribir hasta dónde llega el hallazgo. Si cambia `contenido.js` o `mundo.js`, sube el `?v=` en `index.html`.

## Página al confirmar el newsletter

`web/gracias/` y `web/en/gracias/` muestran las cinco redes a quien confirma su correo. Brevo admite un solo destino, así que apunta a `gracias/`, que pasa a la versión en inglés a quien se suscribió en inglés o no tiene español en el navegador. La dirección anterior, `/?suscripcion=confirmada`, lleva ahí. Si cambia una red, cámbiala también en `web/index.html`.

## Versión en inglés

Vive en `evohumanscience.com/en/` y se cambia con el selector ES / EN, que conserva la pantalla en la que estás.

- `web/en/index.html` se genera; no se edita a mano. Después de cambiar `web/index.html` corre `node herramientas/ingles.mjs`. Si un texto nuevo no tiene traducción, el programa se detiene y dice cuál falta en `herramientas/textos-ingles.mjs`.
- Los factores, elementos y estudios se traducen en `web/en/textos.js`, en el mismo orden que `web/contenido.js`.
- El correo del formulario indica desde qué idioma escribieron.

## Página de Rewire

Vive en `/rewire/` y `/en/rewire/`: los cinco días tema por tema y la lista de espera de la primera cohorte (Costa Rica, noviembre de 2027).

- Las dos páginas se generan; no se editan a mano. Textos en los dos idiomas: `herramientas/textos-rewire.mjs`. Plantilla: `herramientas/rewire.mjs`. Después de cualquier cambio corre `node herramientas/rewire.mjs`.
- Los estudios se citan por su clave de `web/contenido.js`.
- Si cambia `rewire.css` o `rewire.js`, sube `V` en `herramientas/rewire.mjs`.
- La lista de espera es un formulario de Brevo («EvoHuman - Lista de espera Rewire», lista n.º 15). Cada persona confirma por correo (plantilla 48) y llega a `/rewire/?lista=confirmada`: no cambies esa dirección. El sitio no guarda nada.

## Diagnósticos

Viven en `/diagnostico/` y `/en/diagnostico/`. Con `#persona` u `#organizacion` se entra directo a uno de los dos.

- Preguntas y lecturas: `web/diagnostico/textos.js` y `web/en/diagnostico/textos.js`, en el mismo orden. Los nombres de los factores y la evidencia salen de `contenido.js`.
- Reglas de lectura: `web/diagnostico/calculo.js`. Tras cambiar textos o reglas corre `node herramientas/probar-diagnostico.mjs` y sube el `?v=` en los dos `index.html`.
- Las respuestas no salen del navegador y la página lo promete. Si algún día se guardan o se envían, hay que cambiar ese texto y pedir consentimiento antes.
- El newsletter del final envía solo el correo al formulario de Brevo, con confirmación por correo. La dirección es pública; ninguna clave va en este repositorio.

## Plataforma de protocolos

Vive en `/protocolos/`, solo en español y con registro. La persona crea su cuenta, elige protocolos en la red, los marca cada día, ve su avance y pregunta al coach.

- Cuenta y datos: Firebase (correo y contraseña con confirmación, Firestore en `usuarios/{uid}`). Las reglas están en `reglas/firestore.rules` y se publican a mano en Firebase.
- `api/contenido.php` entrega los protocolos y `api/coach.php` pregunta a Claude. Los dos comprueban la sesión.
- Los protocolos, la clave de la IA y la lista de invitados NO van en este repositorio, que es público. Viven en el servidor, en `privado/`, fuera de la carpeta pública: `evohuman.php` y `evohuman-protocolos.json`.
- Un protocolo sin evidencia revisada lleva `e` vacío y la página muestra «Aún sin evidencia revisada».
- Los textos son propios; no se copia el libro ni el podcast. No se publican dosis de suplementos ni de fármacos.
- Las reglas del coach están en `api/coach.txt`. Si cambia qué datos se guardan o quién los procesa, cambia también `privacidad.html`.

### Diario de sueño

Pestaña «Sueño» de la plataforma, en `sueno.js`. Se abre directo con `/protocolos/#sueno`.

- Pide un permiso aparte (`perfil/yo.sueno`). Cada noche se guarda en el día en que la persona despierta, `dias/{fecha}.sueno`, así que no cambia `firestore.rules`.
- Las preguntas son propias. No copies cuestionarios validados (ISI, PSQI, PROMIS) sin permiso escrito de quien los administra.
- No pone nota, no diagnostica y no propone dormir menos. Sugiere un solo hábito, y solo con cinco noches anotadas.

## Explicación del sueño

`/sueno/` y `/en/sleep/` se generan: `node herramientas/sueno.mjs`. Los textos y los estudios están en `herramientas/textos-sueno.mjs`; no edites el HTML. Se abre desde el factor «Sueño» de la portada (campo `mas` en `contenido.js` y `en/textos.js`).

- Si cambian `sueno.css` o `sueno.js`, sube su `?v=` en `herramientas/sueno.mjs`.

## Guías por enlace

Viven en `/guias/`. Quien comenta la palabra clave de una publicación recibe por mensaje un enlace como `/guias/?g=foco-<clave>`, y solo con él se abre la guía o su PDF. Sin enlace, la página dice cómo conseguirlo y no lista nada.

- Este repositorio es público, así que en `web/guias/datos/` las guías van cifradas (AES-256-GCM) y con nombres que no dicen cuáles son. La clave viaja en el enlace. **No subas aquí los textos, los enlaces ni las claves.**
- Los textos, los PDF y las claves están en la carpeta del proyecto, `guias-evohuman/`. Para agregar o cambiar una guía: `node herramientas/guias.mjs <esa carpeta>` y sube lo que cambie en `datos/`.
- Quien tiene el enlace puede reenviarlo. Para cerrar uno, cambia su clave en `claves.json`, borra los `.bin` viejos y vuelve a generar. Si algún día se entregan con membresía, la sesión de `/protocolos/` ya sabe comprobar quién entra.
- `conteo.php` dice cuántas veces se abrió cada guía por día, sin datos de personas. Pide una clave; aquí está solo su huella. El conteo se guarda en `privado/evohuman-guias.json`, fuera de la carpeta pública.
- Si cambia `guias.css`, sube su `?v=` en `index.php`.

## Página por enlace `/strategy/`

Página privada: sin enlace completo no se abre, no aparece en buscadores y ninguna otra página lleva a ella. Igual que las guías, `web/strategy/datos.bin` va cifrado porque este repositorio es público. **No subas aquí el texto, el enlace ni la clave.**

- El texto, el plan y la clave están en la carpeta del proyecto, `evohuman-strategy/`. Para actualizar: `node herramientas/strategy.mjs <esa carpeta>` y sube `datos.bin`.
- Quien tiene el enlace puede reenviarlo. Para cerrarlo, cambia la clave en `clave.txt` y vuelve a generar.
- Si cambian `strategy.css` o `strategy.js`, sube su `?v=` en `index.html`.
