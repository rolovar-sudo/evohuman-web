// Arma web/rewire/index.html y web/en/rewire/index.html con los textos de textos-rewire.mjs.
// Uso: node herramientas/rewire.mjs   (después de cualquier cambio en los textos o en esta plantilla)
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { T, DIAS } from './textos-rewire.mjs';

const web = new URL('../web/', import.meta.url), V = '1';
// Formulario «EvoHuman - Lista de espera Rewire» de Brevo. Es una dirección pública, no una clave.
const BREVO = 'https://8cfcf2f1.sibforms.com/serve/MUIFALITjfizVEpLXVxi2DtsDfh2X0TGUd5bEXWM5N9-8LF746MVzbANuig3gyBpL0YFJz6byNyUQtjdSaF1madsjaRDAZFks829uK2G99nwNgOUPlHDnldkKd2T2UWkwYj8AjwDZQ2uktTqtfBkUbVQjqAGNEztmKc8rT4Sg9BfCFXh_13eFFD5zoIva4HQEDtFJ4bPPkCWofE0fw==';
const REF = new Function(readFileSync(new URL('contenido.js', web), 'utf8') + ';return REF')();
const logo = readFileSync(new URL('index.html', web), 'utf8').match(/<svg viewBox="7\.5 3[\s\S]*?<\/svg>/)[0]
  .replace('<circle cx="51"', '<circle class="acento" cx="51"').replace('<rect x="44.5"', '<rect class="acento" x="44.5"');
const persona = '<svg viewBox="0 0 26 76" aria-hidden="true"><circle cx="13" cy="12" r="12"/><rect y="28" width="26" height="48" rx="13"/></svg>';

for (const L of [0, 1]) {
  const t = k => { const v = T[k]; if (!v?.[L]) throw new Error('Falta el texto ' + k); return v[L]; };
  const g = L ? '../../' : '../', dir = L ? 'en/rewire/' : 'rewire/', url = 'https://evohumanscience.com/', casa = '../';
  const estudio = ([k, dice]) => { if (!REF[k]) throw new Error('No está el estudio ' + k); const r = REF[k];
    const autor = L ? r[0].replace(' y otros', ' et al.') : r[0];
    return `<p class="est">${dice[L]} <a href="${r[4]}" target="_blank" rel="noopener">${t('estudio')}: ${autor}, ${r[3]}</a></p>`; };
  const html = `<!DOCTYPE html>
<html lang="${L ? 'en' : 'es'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t('titulo')}</title>
<meta name="description" content="${t('descripcion')}">
<link rel="canonical" href="${url}${dir}">
<link rel="alternate" hreflang="es" href="${url}rewire/">
<link rel="alternate" hreflang="en" href="${url}en/rewire/">
<link rel="alternate" hreflang="x-default" href="${url}rewire/">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}${dir}">
<meta property="og:title" content="${t('titulo')}">
<meta property="og:description" content="${t('cuando')}">
<meta property="og:image" content="${url}rewire/og.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0E3B30">
<link rel="icon" href="${g}favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${g}apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${g}rewire/rewire.css?v=${V}">
</head>
<body>
<canvas id="lienzo" role="img" aria-label="${t('escena')}"></canvas><div id="velo"></div>
<header>
  <a class="marca" href="${casa}" aria-label="${t('portada')}">${logo}</a>
  <nav class="idiomas" aria-label="${t('idioma')}"><a href="${L ? '../../rewire/' : './'}" lang="es" hreflang="es" aria-label="Español"${L ? '' : ' aria-current="true"'}>ES</a><a href="${L ? './' : '../en/rewire/'}" lang="en" hreflang="en" aria-label="English"${L ? ' aria-current="true"' : ''}>EN</a></nav>
</header>
<a class="fija" href="#lista">${t('entrar')}</a>

<main>
<section class="hero" id="inicio">
  <h1>Rewire</h1>
  <div class="intro">
    <p>${t('lema')}</p>
    <p class="cuando">${t('cuando')}</p>
    <p class="ir"><a class="accion" href="#lista">${t('apuntame')}</a><a class="baja" href="#dia-1">${t('verDias')}</a></p>
  </div>
</section>

<div class="viaje" id="viaje">
${DIAS.map((d, i) => `<section class="dia" id="dia-${i + 1}" aria-labelledby="t${i + 1}">
  <p class="num">${t('dia')} ${i + 1}</p>
  <h2 id="t${i + 1}">${d.n[L]}</h2>
  <p class="que">${d.q[L]}</p>
  <div class="temas">
${d.t.map(([n, x, e], k) => `    <details name="dia-${i + 1}"${k ? '' : ' open'}><summary>${n[L]}</summary><div><p>${x[L]}</p>${e ? estudio(e) : ''}</div></details>`).join('\n')}
  </div>
  <p class="sales"><b>${t('sales')}</b> ${d.s[L]}</p>
</section>`).join('\n')}
</div>

<section class="vuelta">
  <h2>${t('vueltaT')}</h2>
  <p class="que">${t('vueltaP')}</p>
  <ol>${T.sesiones.map(([n, x]) => `<li>${persona}<h3>${n[L]}</h3><p>${x[L]}</p></li>`).join('')}</ol>
</section>

<section class="saber">
  <h2>${t('saberT')}</h2>
  <dl>${T.datos.map(([n, x]) => `<div><dt>${n[L]}</dt><dd>${x[L]}</dd></div>`).join('')}</dl>
</section>

<section class="lista" id="lista">
  <div id="invita">
    <h2>${t('listaT')}</h2>
    <p class="cuando">${t('cuando')}</p>
    <p>${t('listaP')}</p>
    <p>${t('listaN')}</p>
  </div>
  <div class="listo" id="listo" tabindex="-1" hidden>
    <h2>${t('listoT')}</h2>
    <p>${t('listoP')}</p>
  </div>
  <form id="form-lista" action="${BREVO}" method="post" novalidate data-mal="${t('datosMal')}" data-enviando="${t('enviando')}" data-recibido="${t('recibido')}" data-fallo="${t('fallo')}" data-previa="${t('previa')}">
    <input type="hidden" name="locale" value="en"><input type="hidden" name="html_type" value="simple">
    <div class="campo"><label for="f-nombre">${t('nombre')}</label><input id="f-nombre" name="FIRSTNAME" required maxlength="80" autocomplete="given-name"></div>
    <div class="campo"><label for="f-apellido">${t('apellido')}</label><input id="f-apellido" name="LASTNAME" required maxlength="80" autocomplete="family-name"></div>
    <div class="campo ancho"><label for="f-correo">${t('correo')}</label><input id="f-correo" type="email" name="EMAIL" required maxlength="160" autocomplete="email"></div>
    <div class="campo"><label for="f-pais">${t('pais')} <small>${t('opcional')}</small></label><input id="f-pais" name="REWIRE_PAIS" maxlength="60" autocomplete="country-name"></div>
    <div class="campo"><label for="f-rol">${t('rol')} <small>${t('opcional')}</small></label><input id="f-rol" name="JOB_TITLE" maxlength="80" autocomplete="organization-title"></div>
    <div class="campo ancho"><label for="f-msj">${t('pregunta')} <small>${t('opcional')}</small></label><textarea id="f-msj" name="REWIRE_CAMBIO" maxlength="500" rows="3"></textarea></div>
    <div class="trampa" aria-hidden="true"><label for="f-sitio">${t('trampa')}</label><input id="f-sitio" type="text" name="email_address_check" tabindex="-1" autocomplete="off"></div>
    <p class="permiso ancho">${t('permiso')}</p>
    <div class="ancho"><button class="accion" type="submit">${t('apuntame')}</button></div>
    <p class="estado ancho" id="estado" role="status"></p>
  </form>
</section>
</main>

<footer>
  <a href="${casa}#modelo">${t('pie')}</a><a href="${casa}diagnostico/">${t('diag')}</a><a href="mailto:hola@evohumanscience.com">hola@evohumanscience.com</a>
</footer>
<script src="${g}three.min.js?v=20261223b"></script>
<script src="${g}rewire/rewire.js?v=${V}"></script>
<!-- Metricool: cuenta las visitas -->
<script>function loadScript(a){var b=document.getElementsByTagName("head")[0],c=document.createElement("script");c.type="text/javascript",c.src="https://tracker.metricool.com/resources/be.js",c.onreadystatechange=a,c.onload=a,b.appendChild(c)}loadScript(function(){beTracker.t({hash:"be5baa44183108897832c2c3dbc425f8"})});</script>
</body>
</html>
`;
  mkdirSync(new URL(dir, web), { recursive: true });
  writeFileSync(new URL(dir + 'index.html', web), html);
}
console.log('web/rewire/ y web/en/rewire/ listos');
