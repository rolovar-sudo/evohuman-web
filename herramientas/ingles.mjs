// Arma web/en/index.html a partir de web/index.html, para que las dos versiones compartan estructura y estilos.
// Uso: node herramientas/ingles.mjs   (después de cualquier cambio en web/index.html)
// Si un texto en español cambió o no tiene traducción, se detiene y dice cuál.
import { readFileSync, writeFileSync } from 'node:fs';
import { TEXTOS, PAISES, IGUALES } from './textos-ingles.mjs';

const raiz = new URL('../web/', import.meta.url), es = readFileSync(new URL('index.html', raiz), 'utf8');
let en = es;
const cambia = (a, b) => { if (!en.includes(a)) throw new Error('No está en index.html: ' + a); en = en.replaceAll(a, () => b); };

// Mapa: nombres y lista de países, en orden alfabético inglés
const lista = Object.keys(PAISES).sort((a, b) => a.localeCompare(b, 'es')).join(', ');
cambia(lista, Object.values(PAISES).sort((a, b) => a.localeCompare(b, 'en')).join(', '));
for (const [a, b] of Object.entries(PAISES)) cambia(`<title>${a}</title>`, `<title>${b}</title>`);

for (const [a, b] of TEXTOS) cambia(a, b);

// Rutas: el inglés vive en /en/
for (const f of ['favicon.svg', 'apple-touch-icon.png', 'three.min.js', 'contenido.js', 'mundo.js']) en = en.replace(new RegExp(`(href|src)="${f.replaceAll('.', '\\.')}`, 'g'), `$1="../${f}`);
cambia('action="solicitud.php"', 'action="../solicitud.php"');
en = en.replace(/<script src="\.\.\/contenido\.js(\?v=\w+)?"><\/script>/, (m, v = '') => `${m}\n<script src="textos.js${v}"></script>`);

// Ningún texto visible puede quedar igual que en español, salvo los de IGUALES
const textos = h => h.replace(/<style>[\s\S]*?<\/style>|<script[\s\S]*?<\/script>|<!--[\s\S]*?-->/g, '').split(/<[^>]*>/).map(t => t.trim()).filter(t => /\p{L}{2}/u.test(t));
const viejos = new Set(textos(es)), faltan = [...new Set(textos(en))].filter(t => viejos.has(t) && !IGUALES.includes(t) && !Object.entries(PAISES).some(([a, b]) => a === b && a === t));
if (faltan.length) throw new Error('Sin traducir:\n' + faltan.join('\n'));
writeFileSync(new URL('en/index.html', raiz), en);
console.log('web/en/index.html listo');
