# evohumanscience.com

Sitio de EvoHuman. Hosting cPanel de GoDaddy, detrás de Cloudflare: un solo `index.html` estático.

`web/` es lo que se publica. `.github/workflows/desplegar.yml` lo sube por FTPS en cada push a `main`, pero no corre hasta que existan los secretos `FTP_SERVIDOR`, `FTP_USUARIO`, `FTP_CLAVE`, la variable `FTP_CARPETA` y la variable `WEB_LISTO = si`.

Punto de partida: la página tal como estaba publicada el 15-dic-2026, capturada desde el navegador (no es el archivo fuente del servidor). Antes del primer despliegue, descarga el `index.html` real desde el Administrador de archivos de cPanel y guárdalo como respaldo.
