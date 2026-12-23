// Interfaz de los dos diagnósticos. Todo se calcula aquí: ninguna respuesta sale del navegador.
{
  const $ = document.getElementById('app'), U = D.ui, CLAVE = 'evohuman-diagnostico-2';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const vacio = () => ({ tipo: null, i: 0, r: [], rol: null, causas: [], fase: 'portada' });
  let S = vacio();
  try { S = { ...S, ...JSON.parse(sessionStorage.getItem(CLAVE)) }; } catch (e) {}

  const P = D.persona, O = D.organizacion;
  const preguntas = { persona: [...P.factores, ...P.motor].map(x => x.p), organizacion: [...O.piezas.flatMap(x => [x.p, x.x]), O.puerta] };
  const factor = i => PERSONA.find(x => x.id === P.factores[i].fac);
  const alto = v => `--h:${[26, 42, 58, 78, 100][v]}%`;

  function ir(cambios) {
    Object.assign(S, cambios);
    try { sessionStorage.setItem(CLAVE, JSON.stringify(S)); } catch (e) {}
    document.body.className = S.fase === 'portada' ? '' : S.tipo;
    ({ portada, rol, pregunta, causa, resultado })[S.fase]();
    scrollTo(0, 0);
    const h = $.querySelector('h1'); h.tabIndex = -1; h.focus({ preventScroll: true });
  }
  const pinta = html => { $.innerHTML = html; };
  const alPulsar = (sel, f) => $.querySelectorAll(sel).forEach((b, k) => { b.onclick = () => f(k, b); });
  const empezar = tipo => ir({ ...vacio(), tipo, fase: tipo === 'persona' ? 'pregunta' : 'rol' });

  function portada() {
    const T = D.portada, puerta = t => `<button type="button"><b>${T[t][0]}</b><small>${T[t][1]}</small><i></i></button>`;
    pinta(`<section class="portada"><div><h1>${T.titulo}</h1><p class="intro">${T.texto}</p><p class="privado">${T.privado}</p></div><div class="puertas">${puerta('persona')}${puerta('organizacion')}</div></section>`);
    alPulsar('.puertas button', k => empezar(['persona', 'organizacion'][k]));
  }
  function rol() {
    const T = O.rol;
    pinta(`<section class="pregunta"><h1>${T.titulo}</h1><p class="sub">${T.texto}</p><div class="opciones">${T.opciones.map(o => `<button type="button">${o}</button>`).join('')}</div><div class="avance"><button type="button" class="atras">${U.atras}</button></div></section>`);
    alPulsar('.opciones button', k => ir({ rol: k, fase: 'pregunta' }));
    alPulsar('.atras', () => ir({ fase: 'portada' }));
  }
  function pregunta() {
    const L = preguntas[S.tipo], i = S.i;
    pinta(`<section class="pregunta"><p class="marco">${D[S.tipo].marco}:</p><h1>${L[i]}</h1>
      <div class="escala">${D.escala.map((e, v) => `<button type="button" aria-pressed="${S.r[i] === v}"><span class="cu" style="--h:${[34, 44, 54, 64, 76][v]}%"></span><span>${e}</span></button>`).join('')}</div>
      ${S.tipo === 'organizacion' ? `<button type="button" class="nose">${U.nose}</button>` : ''}
      <div class="avance"><button type="button" class="atras">${U.atras}</button><div class="fila" aria-hidden="true">${L.map((_, k) => S.r[k] === undefined ? `<i class="no" style="--h:16%"></i>` : S.r[k] === null ? '<i class="no" style="--h:42%"></i>' : `<i style="${alto(S.r[k])}"></i>`).join('')}</div><p>${i + 1} ${U.de} ${L.length}</p></div></section>`);
    const responde = v => {
      const r = [...S.r]; r[i] = v;
      if (i + 1 < L.length) return ir({ r, i: i + 1 });
      const pend = S.tipo === 'persona' ? leerPersona(r).focos.length : 0;
      ir({ r, causas: [], fase: pend ? 'causa' : 'resultado' });
    };
    pregunta.responde = responde;
    alPulsar('.escala button', responde);
    alPulsar('.nose', () => responde(null));
    alPulsar('.atras', () => i ? ir({ i: i - 1 }) : ir({ fase: S.tipo === 'persona' ? 'portada' : 'rol' }));
  }
  function causa() {
    const { focos } = leerPersona(S.r), k = S.causas.length, T = P.causa;
    pinta(`<section class="pregunta"><h1>${T.titulo.replace('{f}', P.enFrase[focos[k]])}</h1><p class="sub">${T.texto}</p><div class="opciones">${T.opciones.map(o => `<button type="button">${o}</button>`).join('')}</div><div class="avance"><button type="button" class="atras">${U.atras}</button></div></section>`);
    alPulsar('.opciones button', v => { const causas = [...S.causas, v]; ir({ causas, fase: causas.length < focos.length ? 'causa' : 'resultado' }); });
    alPulsar('.atras', () => k ? ir({ causas: S.causas.slice(0, -1) }) : ir({ fase: 'pregunta' }));
  }

  const evidencia = dice => { const [c, h] = dice[0], R = REF[c]; return `<h4>${U.evidencia}</h4><p>${h}</p><small><a href="${R[4]}" target="_blank" rel="noopener">${R[0]}${R[3] ? ', ' + R[3] : ''}</a>. ${R[5]}</small>`; };
  const figura = (n, v, pie, foco) => `<div class="${foco ? 'foco' : ''}"><small>${pie}</small><span class="cu${v === null ? ' vacio' : ''}" style="${v === null ? '--h:26%' : `--h:${[26, 34, 43, 52, 62][v]}%`}"></span><b lang="${document.documentElement.lang}">${n}</b></div>`;
  const tabla = () => `<section><details><summary>${U.tabla}</summary><table>${preguntas[S.tipo].map((p, k) => `<tr><td>${p}</td><td>${S.r[k] === null ? U.nose : D.escala[S.r[k]]}</td></tr>`).join('')}</table></details></section>`;
  // Newsletter en Brevo: solo viaja el correo. La persona confirma desde el mensaje que recibe.
  const BREVO = 'https://8cfcf2f1.sibforms.com/serve/MUIFANpRtTVQtkKGd3ubCTaF88zOGrSDWqJG2MOgSMMPVYPFPT1iAo4QKzJkbFleasJwcfYO4KTl--Gv6wo68qWy4xNuFcJYoAn7Mw7ppbQuV0s8CTis8JO2MKgJ_CeUyHB7mgDir0yMVsmrk9OsHxY-VyaW_fzg3Jidr0mBjIHHvNxmnpwBNtEAGVMkrco5A7HRBckd87rWhYsUaw==', B = D.boletin;
  const boletin = () => `<section class="nopdf"><h2>${B.titulo}</h2><p>${B.texto}</p><form class="boletin" action="${BREVO}" method="post" novalidate>
      <label for="b-correo">${B.correo}</label><div><input id="b-correo" name="EMAIL" type="email" autocomplete="email" maxlength="160" required><button class="accion">${B.boton}</button></div>
      <input class="trampa" name="email_address_check" tabindex="-1" autocomplete="off" aria-hidden="true"><input type="hidden" name="locale" value="en"><input type="hidden" name="html_type" value="simple">
      <p class="alcance">${B.acepta}</p><p class="estado" role="status"></p></form></section>`;
  function conectaBoletin() {
    const f = $.querySelector('.boletin'), di = t => { f.querySelector('.estado').textContent = t; }, b = f.querySelector('button');
    f.onsubmit = async e => {
      e.preventDefault();
      if (!f.EMAIL.checkValidity()) { di(B.revisa); return f.EMAIL.focus(); }
      if ('previa' in document.body.dataset) return di(B.previa);
      b.disabled = true; di(B.enviando);
      let r;
      try { r = await fetch(BREVO + '?isAjax=1', { method: 'POST', body: new FormData(f) }); } catch (x) { return f.submit(); } // sin respuesta: envío normal
      const j = await r.json().catch(() => null);
      if (r.ok && !j) return f.submit(); // respuesta que no entendemos: envío normal, y Brevo muestra el resultado
      const bien = r.ok && !(j.errors && Object.keys(j.errors).length) && j.success !== false;
      di(bien ? B.listo : B.error); b.disabled = false;
      if (bien) f.EMAIL.value = '';
    };
  }
  const cierre = T => `${boletin()}<section class="nopdf"><h2>${T.cierre[0]}</h2><p>${T.cierre[1]}</p><div class="acciones">
      <button type="button" class="accion otro">${U.otro[S.tipo]}</button>
      <button type="button" class="enlace copiar">${U.compartir}</button>${self === top ? `<button type="button" class="enlace guardar">${U.guardar}</button>` : ''}<button type="button" class="enlace repetir">${U.otraVez}</button></div><p class="copia" role="status"></p></section>`;
  const siguiente = T => {
    conectaBoletin();
    alPulsar('.otro', () => empezar(S.tipo === 'persona' ? 'organizacion' : 'persona'));
    alPulsar('.repetir', () => empezar(S.tipo));
    alPulsar('.guardar', () => print());
    alPulsar('.copiar', async () => {
      const url = location.href.split('#')[0] + '#' + S.tipo, p = $.querySelector('.copia');
      try { await navigator.clipboard.writeText(`${T.comparte} ${url}`); p.textContent = U.copiado; } catch (e) { p.textContent = U.nocopia + url; }
    });
  };

  function resultado() { S.tipo === 'persona' ? resultadoPersona() : resultadoOrganizacion(); }

  function resultadoPersona() {
    const R = leerPersona(S.r), [tit, txt] = P.lecturas[R.motor];
    const foco = (i, k) => {
      const F = P.factores[i], f = factor(i), trabajo = S.causas[k] === 0;
      const yo = `<h4>${U.probar}</h4><p class="grande">${F.yo}</p>`, tr = `<h4>${U.conversar}</h4><p class="grande">${F.tr}</p>`;
      return `<div><h3>${f.n}</h3><p class="que">${trabajo ? P.porTrabajo : f.que}</p>${trabajo ? tr + yo : yo + tr}${evidencia(f.dice)}</div>`;
    };
    pinta(`<section class="lectura"><h1>${tit}</h1><p>${txt}</p></section>
      <section class="grafico"><h2>${P.figuras}</h2><p>${P.figurasTexto}</p><div class="gente" style="--n:12;--m:4">${R.f.map((v, i) => figura(factor(i).n, v, D.escala[v], R.focos.includes(i))).join('')}</div></section>
      <div class="hoja">
        ${R.ayuda ? `<section class="aviso"><p>${P.ayuda}</p></section>` : ''}
        <section><h2>${P.motorTitulo}</h2><dl class="motor">${P.motor.map((m, k) => { const v = S.r[12 + k]; return `<div><dt>${m.n}</dt><dd>${v <= 1 ? m.baja : v === 2 ? m.media : m.alta}</dd><dd class="barra" aria-hidden="true">${[0, 1, 2, 3, 4].map(x => `<i class="${x <= v ? 'si' : ''}"></i>`).join('')}</dd></div>`; }).join('')}</dl></section>
        <section>${R.focos.length ? `<h2>${P.focos}</h2><p>${P.focosTexto}</p><div class="focos">${R.focos.map(foco).join('')}</div>` : `<h2>${P.sinFocos[0]}</h2><p>${P.sinFocos[1]}</p>`}</section>
        ${tabla()}<section><p class="alcance">${P.alcance}</p></section>${cierre(P)}
      </div>`);
    siguiente(P);
  }

  function resultadoOrganizacion() {
    const R = leerOrganizacion(S.r);
    const foco = i => {
      const z = O.piezas[i], dice = z.dice || ORGANIZACION.find(x => x.f === z.org).dice;
      return `<div><h3>${z.n}</h3><h4>${U.senal}</h4><p>${z.s}</p><h4>${U.pregunta}</h4><p class="grande">${z.q}</p><h4>${U.paso}</h4><p>${z.c}</p><h4>${U.dato}</h4><p>${z.d}</p>${evidencia(dice)}</div>`;
    };
    pinta(`<section class="lectura">${R.nivel === null ? `<h1>${O.falta[0]}</h1><p>${O.falta[1]}</p>` : `<p class="marco">${O.lectura.replace('{n}', R.nivel)}</p><h1>${O.niveles[R.nivel - 1][0]}</h1><p>${O.niveles[R.nivel - 1][1]}</p>`}</section>
      <section class="grafico"><h2>${O.figuras}</h2><p>${O.figurasTexto}</p><div class="gente" style="--n:9;--m:3">${R.piezas.map((v, i) => figura(O.piezas[i].n, v === null ? null : v - 1, v === null ? U.sinDato : `${U.nivel} ${v}`, R.focos.includes(i))).join('')}</div></section>
      <div class="hoja">
        ${R.puerta ? `<section class="aviso"><h2>${O.puertaTitulo}</h2><p>${O.puertaTexto}</p></section>` : ''}
        <section>${R.focos.length ? `<h2>${O.focos}</h2><p>${O.focosTexto}</p><div class="focos">${R.focos.map(foco).join('')}</div>` : `<h2>${O.sinFocos[0]}</h2><p>${O.sinFocos[1]}</p>`}</section>
        ${R.encajes.length ? `<section><h2>${O.encajeTitulo}</h2><dl class="lista">${R.encajes.map(e => `<div><dt>${O.encajes[e][0]}</dt><dd>${O.encajes[e][1]}</dd></div>`).join('')}</dl></section>` : ''}
        ${R.nosabe ? `<section><h2>${O.nosabe.titulo}</h2><p>${R.nosabe === 1 ? O.nosabe.uno : O.nosabe.varios.replace('{n}', R.nosabe)}</p></section>` : ''}
        <section><h2>${O.contraste[0]}</h2><p>${O.contraste[1][S.rol] || O.contraste[1][2]}</p></section>
        ${tabla()}<section><p class="alcance">${O.alcance}</p></section>${cierre(O)}
      </div>`);
    siguiente(O);
  }

  addEventListener('keydown', e => {
    if (S.fase === 'pregunta' && /^[1-5]$/.test(e.key) && !e.metaKey && !e.ctrlKey && !e.altKey) pregunta.responde(e.key - 1);
  });
  // Un enlace compartido (#persona, #organizacion) entra directo a ese diagnóstico, salvo que ya haya uno en curso
  const pide = location.hash.slice(1);
  if ((pide === 'persona' || pide === 'organizacion') && S.tipo !== pide) empezar(pide); else ir({});
}
