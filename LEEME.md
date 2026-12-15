# evohumanscience.com

Sitio de EvoHuman: comunidad de líderes que delegan lo rutinario a la IA e invierten en su sistema biológico y cognitivo.

- **Dónde vive:** hosting cPanel de GoDaddy, detrás de Cloudflare. Es un solo `index.html` estático (estilos y JS dentro) más `solicitud.php`, que envía el formulario por correo a hola@evohumanscience.com.
- **Cómo se publica:** `.github/workflows/desplegar.yml` sube `web/` por FTPS en cada push a `main`. No corre hasta que existan los secretos y la variable `WEB_LISTO = si`.
- **`original/`**: copia de la página tal como estaba publicada el 15-dic-2026, capturada desde el navegador (no es el archivo fuente del servidor). Antes del primer despliegue, descarga el `index.html` real desde el Administrador de archivos de cPanel y guárdalo como respaldo.

## Reglas de contenido
- Ninguna cifra de resultados que no venga de una medición real, con el número de participantes (n).
- Ningún testimonio sin una persona real que lo haya autorizado.
- Instrumentos: HRV en reposo, sueño, PSS-10, WHO-5. El EEG es una capa experiencial, no un resultado prometido.
- NyrvoOS no aparece en este sitio.
