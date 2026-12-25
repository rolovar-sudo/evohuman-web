// Arma web/sueno/index.html y web/en/sleep/index.html con los textos de textos-sueno.mjs.
// Uso: node herramientas/sueno.mjs   (después de cualquier cambio en los textos o en esta plantilla)
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { REFS, T, NOTA, FUERZA, HORAS, TRABAJO, MEDIR, FASES, NOCHES } from './textos-sueno.mjs';

const web = new URL('../web/', import.meta.url), V = '1', url = 'https://evohumanscience.com/';
const REF = new Function(readFileSync(new URL('contenido.js', web), 'utf8') + ';return REF')();
const NOTAS_EN = { uehli: 'Meta-analysis of 27 studies, 268,332 people.', olson: 'Randomized trial at a single technology company. Sleep was measured in about 470 people.', wendsche: 'Meta-analysis of 91 samples, 38,124 people.', boubekri: 'Pilot study with 49 people.' };
const logo = readFileSync(new URL('index.html', web), 'utf8').match(/<svg viewBox="7\.5 3[\s\S]*?<\/svg>/)[0]
  .replace('<circle cx="51"', '<circle class="acento" cx="51"').replace('<rect x="44.5"', '<rect class="acento" x="44.5"');

for (const L of [0, 1]) {
  const orden = [];                                     // las referencias se numeran según aparecen
  const estudio = k => REFS[k] || (REF[k] && [...REF[k].slice(0, 5), [REF[k][5], NOTAS_EN[k]]]);
  const cita = s => s.replace(/ ?\{(\w{2,})\}/g, (_, k) => {
    const r = estudio(k); if (!r) throw new Error('No está el estudio ' + k);
    if (!orden.includes(k)) orden.push(k);
    return `<a class="sube" href="#e-${k}" aria-label="${T.ref[L]} ${orden.indexOf(k) + 1}: ${r[0].replace(' y otros', L ? ' et al.' : ' y otros')}">${orden.indexOf(k) + 1}</a>`;
  });
  const x = v => { if (!v?.[L]) throw new Error('Falta un texto'); return cita(v[L]); };
  const t = k => x(T[k]);
  const g = L ? '../../' : '../', dir = L ? 'en/sleep/' : 'sueno/', casa = '../', prot = g + 'protocolos/';
  const DATOS = { fases: Object.fromEntries(Object.entries(FASES).map(([k, f]) => [k, [x(f[0]), x(f[1])]])), noches: NOCHES.map(n => ({ d: n.d, x: x(n.x) })), duerme: t('duerme') };
  const cuerpo = `<header>
  <a class="marca" href="${casa}" aria-label="${t('portada')}">${logo}</a>
  <nav class="idiomas" aria-label="${t('idioma')}"><a href="${L ? '../../sueno/' : './'}" lang="es" hreflang="es" aria-label="Español"${L ? '' : ' aria-current="true"'}>ES</a><a href="${L ? './' : '../en/sleep/'}" lang="en" hreflang="en" aria-label="English"${L ? ' aria-current="true"' : ''}>EN</a></nav>
</header>

<main>
<section class="hero">
  <canvas id="lienzo" role="img" aria-label="${t('escena')}"></canvas>
  <h1>${t('h1')}</h1>
  <div class="intro"><p>${t('lema')}</p>
  <p class="ir"><a class="accion" href="${prot}#sueno">${t('diario')}</a><a class="baja" href="#noche">${t('recorrer')}</a></p></div>
</section>

<section class="noche" id="noche">
  <div class="cab"><h2>${t('nocheT')}</h2><p>${t('nocheP')}</p></div>
  <div class="casos" role="group" aria-label="${t('grupo')}">${NOCHES.map((n, i) => `<button type="button" data-caso="${i}" aria-pressed="${!i}">${x(n.n)}</button>`).join('')}</div>
  <div class="dibujo"><ul class="filas" aria-hidden="true">${['D', 'R', 'L', 'P'].map(k => `<li>${x(FASES[k][0])}</li>`).join('')}</ul><svg id="figuras" aria-hidden="true"></svg></div>
  <input type="range" id="hora" min="0" max="47" value="8" aria-label="${t('mueve')}">
  <div class="horas" aria-hidden="true"><span>23:00</span><span>1:00</span><span>3:00</span><span>5:00</span><span>7:00</span></div>
  <div class="lee"><p class="reloj" id="reloj"></p><div><h3 id="fase"></h3><p id="que"></p></div><div><p class="total" id="total"></p><p id="caso"></p></div></div>
  <p class="aclara">${t('dibujo')}</p>
</section>

<section class="nota">
  <h2>${t('notaT')}</h2>
  <dl>${NOTA.map(([n, d]) => `<div><dt>${x(n)}</dt><dd>${x(d)}</dd></div>`).join('')}</dl>
  <div class="cuanto"><h2>${t('cuantoT')}</h2><div>${T.cuanto.map(p => `<p>${x(p)}</p>`).join('')}</div></div>
</section>

<section class="tu" id="habitos">
  <div class="cab"><h2>${t('tuT')}</h2><p>${t('tuP')}</p></div>
  <ol>${HORAS.map(([h, n, d, f]) => `<li><time>${h}</time><h3>${x(n)}</h3><p>${x(d)}<small>${x(FUERZA[f])}</small></p></li>`).join('')}</ol>
</section>

<section class="trabajo" id="trabajo">
  <div class="fijo"><h2>${t('trabajoT')}</h2><p>${t('trabajoP')}</p><a class="accion" href="${casa}diagnostico/#organizacion">${t('evalua')}</a></div>
  <ul>${TRABAJO.map(([n, d]) => `<li><h3>${x(n)}</h3><p>${x(d)}</p></li>`).join('')}</ul>
</section>

<section class="medir">
  <h2>${t('medirT')}</h2>
  <div class="tabla">${MEDIR.map(([n, q, d]) => `<div><h3>${x(n)}</h3><p class="mide">${x(q)}</p><p>${x(d)}</p></div>`).join('')}</div>
  <p class="ojo">${t('medirN')}</p>
</section>

<section class="ayuda" id="consulta">
  <div><h2>${t('ayudaT')}</h2><p>${t('ayudaP')}</p><p>${t('ayudaN')}</p></div>
  <ul>${T.ayuda.map(p => `<li>${x(p)}</li>`).join('')}</ul>
</section>

<section class="modulo" id="modulo">
  <div class="cab"><h2>${t('moduloT')}</h2><p>${t('moduloP')}</p></div>
  <dl>${T.modulo.map(([n, d]) => `<div><dt>${x(n)}</dt><dd>${x(d)}</dd></div>`).join('')}</dl>
  <a class="accion" href="${prot}#sueno">${t('diario')}</a>
</section>

<section class="sabemos">
  <div><h2>${t('sabemosT')}</h2><p>${t('sabemosP')}</p><ul>${T.sabemos.map(p => `<li>${x(p)}</li>`).join('')}</ul></div>
  <div><h3>${t('discuteT')}</h3><p>${t('discute')}</p></div>
</section>
`;
  const refs = `<section class="refs" id="estudios"><h2>${t('refsT')}</h2><ol>${orden.map(k => { const [au, ti, re, an, u, no] = estudio(k); if (!no[L]) throw new Error('Falta la nota de ' + k);
    return `<li id="e-${k}">${L ? au.replace(' y otros', ' et al.') : au}. <a href="${u}" target="_blank" rel="noopener" lang="en">${ti}</a>. ${re}, ${an}.<small>${no[L]}</small></li>`; }).join('')}</ol><p class="aclara">${t('aviso')}</p></section>
</main>

<footer><a href="${casa}#persona">${t('persona')}</a><a href="${prot}">${t('prot')}</a><a href="mailto:hola@evohumanscience.com">hola@evohumanscience.com</a></footer>`;
  const html = `<!DOCTYPE html>
<html lang="${L ? 'en' : 'es'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t('titulo')}</title>
<meta name="description" content="${t('descripcion')}">
<link rel="canonical" href="${url}${dir}">
<link rel="alternate" hreflang="es" href="${url}sueno/">
<link rel="alternate" hreflang="en" href="${url}en/sleep/">
<link rel="alternate" hreflang="x-default" href="${url}sueno/">
<meta property="og:type" content="article">
<meta property="og:url" content="${url}${dir}">
<meta property="og:title" content="${t('titulo')}">
<meta property="og:description" content="${t('lema')}">
<meta property="og:image" content="${url}sueno/${L ? 'og-en' : 'og'}.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0E3B30">
<link rel="icon" href="${g}favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${g}apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${g}sueno/sueno.css?v=${V}">
</head>
<body>
${cuerpo}
${refs}
<script>const NOCHE = ${JSON.stringify(DATOS).replace(/</g, '\\u003c')};</script>
<script src="${g}three.min.js?v=20261223b"></script>
<script src="${g}sueno/sueno.js?v=${V}"></script>
<!-- Metricool: cuenta las visitas -->
<script>function loadScript(a){var b=document.getElementsByTagName("head")[0],c=document.createElement("script");c.type="text/javascript",c.src="https://tracker.metricool.com/resources/be.js",c.onreadystatechange=a,c.onload=a,b.appendChild(c)}loadScript(function(){beTracker.t({hash:"be5baa44183108897832c2c3dbc425f8"})});</script>
</body>
</html>
`;
  mkdirSync(new URL(dir, web), { recursive: true });
  writeFileSync(new URL(dir + 'index.html', web), html);
}
console.log('web/sueno/ y web/en/sleep/ listos');
