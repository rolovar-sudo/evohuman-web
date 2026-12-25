// EvoHuman: una multitud en 3D y ocho escenas. La interfaz funciona aunque no haya WebGL.
{
  const $ = id => document.getElementById(id);
  const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const ESC = ['esencia', 'modelo', 'persona', 'organizacion', 'equipos', 'ahora', 'rewire', 'participa'];
  const I = Object.fromEntries(ESC.map((id, k) => [id, k]));
  const E = { i: 0, presion: false, sentido: -1, nec: -1, desde: 0, elem: 0, giro: 0, pilar: 0, pieza: -1, motor: 0, con: false, puerta: 0, dia: 0 };

  /* ---------- Interfaz ---------- */
  const SUENO = PERSONA.findIndex(t => t.id === 'Sueño');
  const NE = ORGANIZACION.length;
  const boton = t => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t.n; b.setAttribute('aria-pressed', false); return b; };
  const botP = PERSONA.map(boton), botO = ORGANIZACION.map(boton), botM = PILARES.map(boton);
  ['Cuerpo', 'Mente', 'Vida'].forEach(g => {
    const d = document.createElement('div'), h = document.createElement('h3'); h.textContent = TXT.grupos[g]; d.append(h);
    PERSONA.forEach((t, k) => { if (t.g === g) d.append(botP[k]); }); $('factores').append(d);
  });
  botO.forEach(b => { const li = document.createElement('li'); li.append(b); $('elementos').append(li); });

  // Los pilares van bajo su grupo: dirigir, trabajar, evolucionar
  TXT.grupoPilar.forEach((g, j) => {
    const h = document.createElement('h3'), suyos = botM.filter((b, k) => PILARES[k].g === j); h.textContent = g;
    h.style.setProperty('--n', suyos.length); h.style.setProperty('--f', botM.indexOf(suyos[0]) + 1); $('pilares').append(h, ...suyos);
  });

  // Referencias: se numeran en el orden en que aparecen en la página
  const cita = [...new Set(['platter', 'maslow', 'tay', ...[...PERSONA, ...ORGANIZACION].flatMap(t => t.dice.map(d => d[0])), ...Object.keys(REF)])];
  const sube = c => `<a class="sube" href="${REF[c][4]}" target="_blank" rel="noopener" aria-label="${TXT.referencia} ${cita.indexOf(c) + 1}: ${REF[c][0]}">${cita.indexOf(c) + 1}</a>`;
  document.querySelectorAll('cite[data-ref]').forEach(x => { x.outerHTML = sube(x.dataset.ref); });
  $('refs').innerHTML = cita.map((c, k) => { const [au, ti, re, an, url, no] = REF[c]; return `<li><span>${k + 1}</span><span>${au} <a href="${url}" target="_blank" rel="noopener" lang="en">${ti}</a>. ${re}${an ? ', ' + an : ''}.<small>${no}</small></span></li>`; }).join('');

  const citas = h => h.replace(/\{(\w+)\}/g, (_, c) => sube(c));

  // Panel de un factor o de un elemento
  const tema = (lista, k) => {
    E.pieza = -1; E.motor = 0;
    const n = lista.length, t = lista[k = (k + n) % n], ant = (k + n - 1) % n, sig = (k + 1) % n;
    if (lista === PERSONA) { E.sentido = k; E.desde = performance.now(); } else { E.giro = E.elem = k; }
    const deP = lista === ORGANIZACION ? PILARES.findIndex(p => p.org.includes(t.f)) : -1;
    $('tema').innerHTML = `<span class="donde">${k + 1} ${TXT.de} ${n}${t.g ? ', ' + TXT.grupos[t.g].toLowerCase() : ''}</span>
      <h3 id="t7">${t.n}</h3><p>${t.que}</p>${t.mas ? `<a class="accion" href="${t.mas}">${TXT.explicacion}</a>` : ''}${lista === ORGANIZACION ? `<button type="button" class="enlace" ${deP < 0 ? `data-pieza="${MODELO.findIndex(m => m.id === 'cimiento')}"` : `data-pilar="${deP}"`}>${deP < 0 ? TXT.cimiento : `${TXT.pilar}: ${PILARES[deP].n}`}</button>` : ''}${t.hmp ? `<p>${TXT.platter}${sube('platter')}</p>` : ''}
      ${t.atiende ? `<h4>${TXT.necesidad}</h4><p>${NECESIDADES[t.nec].n}. ${t.atiende}${sube('maslow')}</p><button type="button" class="enlace" data-panel="p-maslow">${TXT.verNecesidades}</button>` : ''}
      <h4>${TXT.gana}</h4><p class="gana">${t.gana}</p>
      <h4>${TXT.cambia}</h4><ul>${t.cambia.map(x => `<li>${x}</li>`).join('')}</ul>
      <h4>${TXT.evidencia}</h4><dl class="estudios">${t.dice.map(([c, x]) => `<div><dt>${REF[c][0]}${REF[c][3] ? ', ' + REF[c][3] : ''}${sube(c)}</dt><dd>${x}</dd></div>`).join('')}</dl>
      <div class="paso"><button type="button" data-ir="${ant}">${TXT.anterior}<br>${lista[ant].n}</button><button type="button" data-ir="${sig}">${TXT.siguiente}<br>${lista[sig].n}</button></div>
      <button type="button" class="enlace" data-panel="p-referencias">${TXT.verReferencias}</button>`;
    $('tema').querySelectorAll('[data-ir]').forEach(b => b.addEventListener('click', () => { tema(lista, +b.dataset.ir); $('p-tema').querySelector('.cerrar').focus({ preventScroll: true }); }));
    pinta(); if (!$('p-tema').open) $('p-tema').showModal(); $('p-tema').scrollTop = 0;
  };
  // Panel de un pilar: une los factores de la persona con los elementos de la organización
  const pilar = k => {
    const n = PILARES.length, t = PILARES[k = (k + n) % n], ant = (k + n - 1) % n, sig = (k + 1) % n; E.pilar = k; E.pieza = -1; E.motor = 0;
    $('tema').innerHTML = `<span class="donde">${TXT.grupoPilar[t.g]}, ${k + 1} ${TXT.de} ${n}</span>
      <h3 id="t7">${t.n}</h3><p>${t.que}</p>
      <h4>${TXT.pregunta}</h4><p class="gana">${t.pregunta}</p>
      <h4>${TXT.disena}</h4><p>${t.disena}</p>
      <h4>${TXT.ejemplo}</h4><p>${t.ejemplo}</p>
      <h4>${TXT.falla}</h4><p>${t.falla}</p>
      <h4>${TXT.motor}</h4><dl class="estudios">${t.motor.map((x, j) => `<div><dt>${TXT.variables[j]}</dt><dd>${x}</dd></div>`).join('')}</dl>
      <h4>${TXT.evidencia}</h4><dl class="estudios">${t.dice.map(([c, x]) => `<div><dt>${REF[c][0]}${REF[c][3] ? ', ' + REF[c][3] : ''}${sube(c)}</dt><dd>${x}</dd></div>`).join('')}</dl>
      <h4>${TXT.elementos}</h4><div class="lazos">${t.org.map(f => { const j = ORGANIZACION.findIndex(o => o.f === f); return `<button type="button" data-elemento="${j}">${ORGANIZACION[j].n}</button>`; }).join('')}</div>
      <h4>${TXT.cerebro}</h4><p>${TXT.delPlatter}${sube('platter')}</p><div class="lazos">${t.nec.map(id => { const j = PERSONA.findIndex(o => o.id === id); return `<button type="button" data-factor="${j}">${PERSONA[j].n}</button>`; }).join('')}</div>
      <div class="paso"><button type="button" data-pilar="${ant}">${TXT.anterior}<br>${PILARES[ant].n}</button><button type="button" data-pilar="${sig}">${TXT.siguiente}<br>${PILARES[sig].n}</button></div>
      <button type="button" class="enlace" data-pieza="0">${TXT.verModelo}</button>`;
    pinta(); if (!$('p-tema').open) $('p-tema').showModal(); $('p-tema').scrollTop = 0; $('p-tema').querySelector('.cerrar').focus({ preventScroll: true });
  };
  // El modelo a fondo: cada pieza se lee en el panel y se enciende en la figura de gente
  const lazo = (dato, j, n) => `<button type="button" data-${dato}="${j}">${n}</button>`;
  const HUECOS = {
    piezas: () => `<ol class="indice">${MODELO.map((m, j) => j ? `<li><button type="button" data-pieza="${j}">${m.n}<small>${m.l}</small></button></li>` : '').join('')}</ol>`,
    ciclos: () => `<div class="ciclos" id="ciclos"><div><button type="button" data-ciclo="0">${TXT.desgaste}</button><button type="button" data-ciclo="1">${TXT.renovacion}</button></div><ol aria-live="polite"></ol></div>`,
    pilares: () => TXT.grupoPilar.map((g, i) => `<h4>${g}</h4><div class="lazos">${PILARES.map((p, j) => p.g === i ? lazo('pilar', j, p.n) : '').join('')}</div>`).join(''),
    politicas: () => { const j = ORGANIZACION.findIndex(o => o.f === 'p11'); return `<div class="lazos">${lazo('elemento', j, ORGANIZACION[j].n)}</div>`; },
    factores: () => ['Cuerpo', 'Mente', 'Vida'].map(g => `<h4>${TXT.grupos[g]}</h4><div class="lazos">${PERSONA.map((p, j) => p.g === g ? lazo('factor', j, p.n) : '').join('')}</div>`).join('')
  };
  let reloj = 0;
  const ciclo = c => {
    clearInterval(reloj); E.motor = c ? 1 : -1; E.desde = performance.now();
    const caja = $('ciclos'), ol = caja.querySelector('ol'); caja.classList.toggle('gasta', !c);
    caja.querySelectorAll('button').forEach((b, j) => b.setAttribute('aria-pressed', j === c));
    ol.innerHTML = CICLOS[c].map(x => `<li>${x}</li>`).join('');
    let p = 0; const marca = () => [...ol.children].forEach((li, j) => li.classList.toggle('ya', j <= p)); if (quieto) p = 3; marca();
    if (!quieto) reloj = setInterval(() => { if (++p > 3) clearInterval(reloj); else marca(); }, 1500);
  };
  const pieza = k => {
    const n = MODELO.length, t = MODELO[k = (k + n) % n]; clearInterval(reloj);
    ve(I[t.ve]); E.sentido = -1; E.pieza = k; E.motor = 0; E.desde = performance.now();
    const paso = j => `<button type="button" data-pieza="${j}">${j < k ? TXT.anterior : TXT.siguiente}<br>${MODELO[j].n}</button>`;
    $('tema').innerHTML = `<span class="donde">${k ? `${TXT.modelo}, ${k} ${TXT.de} ${n - 1}` : TXT.modelo}</span><h3 id="t7">${t.n}</h3>${citas(t.h).replace(/\[(\w+)\]/g, (_, h) => HUECOS[h]())}
      ${k ? `<div class="paso">${paso(k - 1)}${k < n - 1 ? paso(k + 1) : ''}</div>${k > 1 ? `<button type="button" class="enlace" data-pieza="0">${TXT.completo}</button><br>` : ''}` : ''}
      <button type="button" class="enlace" data-panel="p-referencias">${TXT.verReferencias}</button>`;
    if (t.id === 'motor') ciclo(0);
    pinta(); if (!$('p-tema').open) $('p-tema').showModal(); $('p-tema').scrollTop = 0; $('p-tema').querySelector('.cerrar').focus({ preventScroll: true });
  };
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-pieza],[data-ciclo]'); if (!b) return;
    if (b.dataset.ciclo) ciclo(+b.dataset.ciclo); else { abierto()?.id !== 'p-tema' && abierto()?.close(); pieza(+b.dataset.pieza); }
  });
  // Los lazos entre pilares, elementos y factores llevan también a su pantalla
  $('tema').addEventListener('click', e => {
    const b = e.target.closest('[data-pilar],[data-elemento],[data-factor]'); if (!b) return;
    const d = b.dataset;
    if (d.pilar) { ve(I.modelo); pilar(+d.pilar); } else if (d.elemento) { ve(I.organizacion); tema(ORGANIZACION, +d.elemento); } else { ve(I.persona); tema(PERSONA, +d.factor); }
  });
  botM.forEach((b, k) => {
    b.addEventListener('click', () => pilar(k));
    b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { E.pilar = k; pinta(); } });
    b.addEventListener('focus', () => { E.pilar = k; pinta(); });
  });
  botP.forEach((b, k) => b.addEventListener('click', () => tema(PERSONA, k)));
  botO.forEach((b, k) => {
    b.addEventListener('click', () => tema(ORGANIZACION, k));
    b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { E.giro = E.elem = k; pinta(); } });
    b.addEventListener('focus', () => { E.giro = E.elem = k; pinta(); });
  });
  // Las necesidades de Maslow: al recorrerlas se enciende su nivel en la pirámide de gente
  NECESIDADES.forEach((t, k) => {
    const li = document.createElement('li'), d = document.createElement('div');
    li.innerHTML = `<h4>${k + 1}. ${t.n}</h4><p>${t.que}</p>`;
    PERSONA.forEach((f, j) => { if (f.nec !== k) return; const b = document.createElement('button'); b.type = 'button'; b.textContent = f.n; b.addEventListener('click', () => { $('p-maslow').close(); tema(PERSONA, j); }); d.append(b); });
    li.append(d); li.insertAdjacentHTML('beforeend', `<small>${TXT.pone}: ${t.org}.</small>`);
    li.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') E.nec = k; }); li.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') E.nec = -1; });
    li.addEventListener('focusin', () => { E.nec = k; }); $('niveles').append(li);
  });
  $('p-maslow').addEventListener('scroll', e => {
    if (matchMedia('(hover:hover)').matches) return;
    const tope = e.target.getBoundingClientRect().top + 150; E.nec = [...$('niveles').children].findIndex(li => { const c = li.getBoundingClientRect(); return c.top <= tope && c.bottom > tope; });
  }, { passive: true });
  $('p-tema').addEventListener('close', () => { clearInterval(reloj); E.sentido = E.pieza = -1; E.motor = 0; pinta(); });
  const pinta = () => {
    ESC.forEach((id, k) => { $(id).classList.toggle('activa', k === E.i); });
    document.querySelectorAll('#ruta a').forEach((a, k) => k === E.i ? a.setAttribute('aria-current', 'step') : a.removeAttribute('aria-current'));
    const r = $('ruta'), act = r.children[E.i]; if (r.scrollWidth > r.clientWidth) r.scrollTo({ left: act.offsetLeft - (r.clientWidth - act.offsetWidth) / 2, behavior: quieto ? 'auto' : 'smooth' });
    document.body.classList.toggle('claro', E.i === I.organizacion || E.i === I.rewire || (E.i === I.persona && E.sentido === SUENO));
    botP.forEach((b, k) => b.setAttribute('aria-pressed', k === E.sentido)); botO.forEach((b, k) => b.setAttribute('aria-pressed', k === E.elem)); botM.forEach((b, k) => b.setAttribute('aria-pressed', k === E.pilar));
    [...$('dias').children].forEach((b, k) => b.setAttribute('aria-pressed', k === E.dia)); $('dice-dia').textContent = TXT.dias[E.dia];
    $('dice-pilar').textContent = PILARES[E.pilar].l;
    $('dice-elemento').textContent = ORGANIZACION[E.elem].l;
    $('con').setAttribute('aria-pressed', E.con); $('contra').setAttribute('aria-pressed', !E.con);
  };
  const ve = k => {
    k = Math.max(0, Math.min(ESC.length - 1, k)); if (k === E.i) return;
    E.i = k; E.sentido = -1; E.presion = false; if (k === I.ahora) E.con = false; if (k === I.rewire) E.dia = 0;
    voz(0); pinta();
    if (location.hash !== '#' + ESC[k]) history.replaceState(null, '', '#' + ESC[k]);
  };
  const lee = () => { const k = ESC.indexOf(location.hash.slice(1)); if (k >= 0) ve(k); };
  addEventListener('hashchange', lee);
  document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); ve(ESC.indexOf(a.hash.slice(1))); }));

  // El selector de idioma conserva la pantalla en la que estás
  document.querySelectorAll('.idiomas a').forEach(a => a.addEventListener('click', () => { a.hash = ESC[E.i]; }));

  // Presionar la organización
  let vuelve = 0;
  const voz = n => [...$('voz').children].forEach((x, k) => x.classList.toggle('dice', k === n));
  const presiona = v => {
    if (E.i !== I.esencia || v === E.presion) return;
    E.presion = v; document.body.classList.toggle('presion', v); clearTimeout(vuelve);
    voz(v ? 1 : 2); $('aviso').textContent = v ? TXT.cierran : TXT.crecen;
    if (!v) vuelve = setTimeout(() => voz(0), 3200);
  };
  const bp = $('presiona');
  bp.addEventListener('pointerdown', e => { bp.setPointerCapture(e.pointerId); presiona(true); });
  ['pointerup', 'pointercancel', 'blur'].forEach(t => bp.addEventListener(t, () => presiona(false)));
  bp.addEventListener('contextmenu', e => e.preventDefault());
  bp.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); presiona(true); } });
  bp.addEventListener('keyup', () => presiona(false));

  const pasaDia = d => { E.dia = Math.max(0, Math.min(4, E.dia + d)); pinta(); };
  $('dias').addEventListener('click', e => { const k = [...$('dias').children].indexOf(e.target); if (k >= 0) { E.dia = k; pinta(); } });
  const gira = d => { E.giro += d; E.elem = ((E.giro % NE) + NE) % NE; pinta(); };
  const pasaPilar = d => { E.pilar = (E.pilar + d + PILARES.length) % PILARES.length; pinta(); };
  $('con').addEventListener('click', () => { E.con = true; pinta(); });
  $('contra').addEventListener('click', () => { E.con = false; pinta(); });
  document.querySelectorAll('.puertas button').forEach((b, k) => { ['pointerenter', 'focus'].forEach(t => b.addEventListener(t, () => E.puerta = k + 1)); ['pointerleave', 'blur'].forEach(t => b.addEventListener(t, () => E.puerta = 0)); });

  // Moverse: rueda, teclado y dedo. El arrastre horizontal gira la organización
  const abierto = () => document.querySelector('dialog[open]');
  let freno = 0;
  addEventListener('wheel', e => {
    if (abierto() || e.ctrlKey) return;
    const d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : 0, n = performance.now();
    if (Math.abs(d) < 12) return;
    if (n - freno > 1100) { freno = n; ve(E.i + Math.sign(d)); }
  }, { passive: true });
  addEventListener('keydown', e => {
    if (abierto() || e.target.closest('input,textarea,select')) return;
    if (e.key === 'ArrowDown' || e.key === 'PageDown') ve(E.i + 1);
    else if (e.key === 'ArrowUp' || e.key === 'PageUp') ve(E.i - 1);
    else if (e.key === 'ArrowRight') E.i === I.modelo ? pasaPilar(1) : E.i === I.organizacion ? gira(1) : E.i === I.rewire && E.dia < 4 ? pasaDia(1) : ve(E.i + 1);
    else if (e.key === 'ArrowLeft') E.i === I.modelo ? pasaPilar(-1) : E.i === I.organizacion ? gira(-1) : E.i === I.rewire && E.dia > 0 ? pasaDia(-1) : ve(E.i - 1);
  });
  const cv = $('lienzo'); let arr = null, extra = 0, inercia = 0;
  cv.addEventListener('pointerdown', e => {
    cv.setPointerCapture(e.pointerId); arr = { x: e.clientX, y: e.clientY, u: e.clientX, eje: 0 };
    if (E.i === I.esencia) arr.t = setTimeout(() => { if (arr && !arr.eje) presiona(true); }, 160);
  });
  cv.addEventListener('pointermove', e => {
    if (!arr) return;
    const dx = e.clientX - arr.x, dy = e.clientY - arr.y;
    if (!arr.eje && !E.presion && Math.hypot(dx, dy) > 9) arr.eje = Math.abs(dx) > Math.abs(dy) ? 1 : 2;
    if (arr.eje === 1) { inercia = (e.clientX - arr.u) * .0055; extra += inercia; }
    arr.u = e.clientX;
  });
  const suelta = e => {
    if (!arr) return; clearTimeout(arr.t); presiona(false);
    const dx = e.clientX - arr.x, dy = e.clientY - arr.y;
    if (e.type === 'pointerup') {
      if (arr.eje === 2 && Math.abs(dy) > 50) ve(E.i - Math.sign(dy));
      if (E.i === I.modelo && arr.eje === 1 && Math.abs(dx) > 40) pasaPilar(-Math.sign(dx));
      if (E.i === I.organizacion && arr.eje === 1 && Math.abs(dx) > 40) gira(-Math.sign(dx));
      if (E.i === I.rewire && arr.eje === 1 && Math.abs(dx) > 40) pasaDia(-Math.sign(dx));
    }
    arr = null;
  };
  cv.addEventListener('pointerup', suelta); cv.addEventListener('pointercancel', suelta);

  // Paneles
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-panel]');
    if (b) { abierto()?.close(); if (b.dataset.interes) $('f-interes').value = b.dataset.interes; if (b.dataset.panel === 'p-maslow') { E.nec = -1; E.desde = performance.now(); } $(b.dataset.panel).showModal(); $(b.dataset.panel).scrollTop = 0; return; }
    if (e.target.matches('.cerrar')) e.target.closest('dialog').close();
    if (e.target.matches('dialog') && e.clientX < e.target.getBoundingClientRect().left) e.target.close();
  });
  const form = $('form-solicitud'), est = $('estado');
  const di = (c, t) => { est.className = 'estado ancho ' + c; est.textContent = t; };
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (!form.nombre.value.trim() || !form.apellido.value.trim() || !form.correo.value || !form.correo.validity.valid) return di('error', TXT.datos);
    if (!/(^|\.)evohumanscience\.com$/.test(location.hostname)) return di('', TXT.previa);
    const b = form.querySelector('.accion'); b.disabled = true; di('', TXT.enviando);
    try {
      const r = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      const d = await r.json(); if (!r.ok || !d.ok) throw new Error(d.error);
      form.reset(); di('', TXT.recibido);
    } catch (err) { di('error', TXT.fallo); }
    finally { b.disabled = false; }
  });

  // Newsletter: el formulario es de Brevo y pide confirmar por correo
  const news = $('form-news'), enNews = (c, t) => { $('estado-news').className = 'estado ancho ' + c; $('estado-news').textContent = t; };
  const recuerda = v => { try { localStorage.setItem('newsletter', v); } catch {} }; // para que gracias/ abra en el mismo idioma
  news.addEventListener('submit', async e => {
    e.preventDefault();
    if (!news.EMAIL.value || !news.EMAIL.validity.valid) return enNews('error', TXT.correoMal);
    if (!/(^|\.)evohumanscience\.com$/.test(location.hostname)) return enNews('', TXT.previa);
    const b = news.querySelector('.accion'); b.disabled = true; enNews('', TXT.enviando); recuerda(document.documentElement.lang);
    let r;
    try { r = await fetch(news.action + '?isAjax=1', { method: 'POST', body: new FormData(news) }); }
    catch { b.disabled = false; return news.submit(); } // si el navegador no deja enviarlo desde aquí, va por la página de Brevo
    try {
      const d = await r.json(); if (!r.ok || !d.success) throw 0;
      news.reset(); enNews('', TXT.suscrito);
    } catch { enNews('error', TXT.noSuscrito); }
    b.disabled = false;
  });
  pinta(); lee();
  if (new URLSearchParams(location.search).get('suscripcion') === 'confirmada') location.replace('gracias/'); // destino anterior del correo de Brevo

  /* ---------- Mundo: una multitud de pie que se reorganiza con cada idea ---------- */
  const BG = ['#FF7A45', '#FFC9AE', '#EEF1EC', '#0E3B30', '#FFFFFF', '#D5D8D4', '#13201B', '#FF7A45'];
  let ren;
  try { ren = new THREE.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' }); }
  catch (err) { const f = () => { document.body.style.background = BG[E.i]; requestAnimationFrame(f); }; f(); }
  if (ren) {
    const C = h => new THREE.Color(h), V = (x, y, z) => new THREE.Vector3(x, y, z), TAU = Math.PI * 2;
    ren.shadowMap.enabled = true; ren.shadowMap.type = THREE.PCFSoftShadowMap;
    const esc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(28, 1, .1, 80), mundo = new THREE.Group(); esc.add(mundo);
    esc.background = C(BG[0]); esc.fog = new THREE.Fog(BG[0], 12, 26);

    // Luz de estudio
    {
      const s = new THREE.Scene(), caja = (w, h, x, y, z, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(i, i, i), side: 2 })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
      s.background = C('#8a8a8a'); caja(7, 7, -3, 6, 3, 4); caja(3, 7, 7, 1, 2, 2.2); caja(9, 3, 0, -6, 1, .3);
      esc.environment = new THREE.PMREMGenerator(ren).fromScene(s, .04).texture;
    }
    const sol = new THREE.DirectionalLight('#fff', 1.75); sol.position.set(-6, 8, 3.5); sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048);
    Object.assign(sol.shadow.camera, { left: -11, right: 11, top: 9, bottom: -9, near: 1, far: 26 }); sol.shadow.bias = -.0005; sol.shadow.normalBias = .03; sol.shadow.radius = 4; esc.add(sol);

    // Suelo vivo
    const suelo = new THREE.Mesh(new THREE.PlaneGeometry(60, 44, 110, 80).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ roughness: .95, envMapIntensity: .62 }));
    suelo.receiveShadow = true; suelo.frustumCulled = false; mundo.add(suelo);

    // La figura del logo, 420 veces
    const N = 420, mat = new THREE.MeshStandardMaterial({ roughness: .42, envMapIntensity: .8 });
    const cuerpo = new THREE.InstancedMesh(new THREE.CapsuleGeometry(.1, .24, 6, 18).translate(0, .22, 0), mat, N);
    const cabeza = new THREE.InstancedMesh(new THREE.SphereGeometry(.1, 20, 14).translate(0, .57, 0), mat, N);
    const NC = 96, cubos = new THREE.InstancedMesh(new THREE.BoxGeometry(.34, .34, .34).translate(0, .17, 0), new THREE.MeshStandardMaterial({ color: '#13201B', roughness: .3, metalness: .3 }), NC);
    [cuerpo, cabeza, cubos].forEach(m => { m.castShadow = m.receiveShadow = true; m.frustumCulled = false; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); mundo.add(m); });
    let sem = 11; const az = () => (sem = sem * 16807 % 2147483647) / 2147483647;
    const G = Array.from({ length: N }, () => ({ x: 0, y: 0, z: 0, v: 0, f: az() * TAU, t: .88 + az() * .3, r: az(), r2: az(), chispa: az() < .09, luz: 0, s: 1 }));
    const Q = Array.from({ length: NC }, () => ({ x: 0, y: 6, z: 0, f: az(), s: 0 }));

    // Formaciones: cada idea es una manera de estar juntos
    const giraA = (r, a) => [Math.cos(a) * r, Math.sin(a) * r];
    const nube = (k, n, r) => giraA(r * Math.sqrt((k + .5) / n), k * 2.399963);
    const reja = (k, col, p, fil) => [((k % col) - (col - 1) / 2) * p, (Math.floor(k / col) - (fil - 1) / 2) * p];
    const anillos = (k, r0, paso, sep) => { let r = r0, i = k; for (;;) { const n = Math.floor(TAU * r / sep); if (i < n) return giraA(r, i / n * TAU + r); i -= n; r += paso; } };
    let lejos = 4;                            // separación de los tres grupos finales
    let pasoDia = 2.75, zigzag = .9;
    const conecta = k => k < 380 ? Math.floor(k / 76) <= E.dia : Math.floor((k - 380) / 10) < E.dia;
    const PASO = 1.47, PISO = .62;            // el modelo: distancia entre columnas y altura de una persona
    const DESDE = [84, 35, 10, 1, 0], nivel = k => k < 165 ? DESDE.findIndex(d => k >= d) : -1;   // la persona del centro queda en la cima
    const F = {
      vivo: (k, g) => { const p = nube(k, N, 1); return [p[0] * 9.4 + (g.r - .5) * .35, p[1] * 5.6 + .4 + (g.r2 - .5) * .35]; },
      presion: k => { const p = reja(k, 30, .29, 14); return [p[0], p[1] + .6]; },
      persona: k => {
        if (!k) return [0, 0];
        if (E.sentido === 9 && k < 15) return giraA(1.25, k / 14 * TAU + .2);                                   // conexión: llega su gente
        if (E.sentido === 10 && k < 29) return [((k - 1) % 7 - 3) * .62, -1.5 - Math.floor((k - 1) / 7) * .7];   // propósito: a quién le sirve
        return giraA(20 + (k % 7), k * 2.4);
      },
      // Maslow: una pirámide de gente, cinco niveles de base cuadrada
      maslow: k => { const n = nivel(k); if (n < 0) return giraA(20 + (k % 7), k * 2.4); const L = 9 - n * 2, q = k - DESDE[n]; return [(q % L - (L - 1) / 2) * .46, (Math.floor(q / L) - (L - 1) / 2) * .46, n * .66]; },
      // El modelo: un cimiento de gente, ocho columnas y un techo
      modelo: k => {
        if (k < 120) return [(k % 30 - 14.5) * .41, (Math.floor(k / 30) - 1.5) * .4];
        if ((k -= 120) < 192) { const c = k % 8, q = Math.floor(k / 8), m = q % 6; return [(c - 3.5) * PASO + (m % 3 - 1) * .27, (Math.floor(m / 3) - .5) * .34, (1 + Math.floor(q / 6)) * PISO]; }
        k -= 192; return [(k % 36 - 17.5) * .335, (Math.floor(k / 36) - 1) * .4, 5 * PISO];
      },
      // Liderazgo: alguien en el centro y todos alrededor, a la misma altura
      p0: k => k ? anillos(k - 1, 1.15, .5, .46) : [0, 0],
      // Claridad: todos en la misma dirección
      p1: k => { const f = Math.floor(k / 20), c = k % 20 - 9.5; return [(f - 10) * .56 - Math.abs(c) * .3 + 1.4, c * .42]; },
      // Conexión: círculos pequeños
      p2: k => { const c = Math.floor(k / 12), a = nube(c, 35, 5.1), p = giraA(.44, k % 12 / 12 * TAU + c); return [a[0] * 1.35 + p[0], a[1] * .95 + p[1]]; },
      // Diseño del trabajo: grupos con aire entre ellos
      p3: k => { const b = Math.floor(k / 20), q = k % 20; return [(b % 7 - 3) * 2 + (q % 5 - 2) * .3, (Math.floor(b / 7) - 1) * 2.3 + (Math.floor(q / 5) - 1.5) * .34]; },
      // Entorno: caminos que serpentean
      p4: k => { const f = k % 6, u = (Math.floor(k / 6) / 69 - .5) * 13; return [u, (f - 2.5) * .95 + Math.sin(u * .95) * .75]; },
      // Cambio: una espiral que avanza
      p5: k => { const a = Math.sqrt(k + 6) * 1.02; return giraA(.27 * a, a * 1.0 + 0); },
      // Humanos con IA: cada cubo rodeado de gente
      p6: k => { const c = k % 35, a = [(c % 7 - 3) * 1.75, (Math.floor(c / 7) - 2) * 1.35], p = giraA(.52, Math.floor(k / 35) / 12 * TAU); return [a[0] + p[0], a[1] + p[1]]; },
      // Seguridad psicológica: herraduras abiertas hacia quien habla
      p7: k => { const c = k % 30, q = Math.floor(k / 30), o = [(c % 6 - 2.5) * 2.05, (Math.floor(c / 6) - 2) * 1.45]; if (!q) return [o[0], o[1] + .1]; const p = giraA(.62, Math.PI * (.95 + (q - 1) / 12 * 1.1)); return [o[0] + p[0], o[1] + p[1] * .85]; },
      // Reconocimiento y justicia: parejas a la misma distancia
      p8: k => { const p = reja(Math.floor(k / 2), 21, .66, 10); return [p[0] + (k % 2 - .5) * .26, p[1] * .95]; },
      // Carga y descanso: esfuerzo, pausa, esfuerzo
      p9: k => { const b = Math.floor(k / 60), q = k % 60; return [(b - 3) * 2.05 + (q % 4 - 1.5) * .27, (Math.floor(q / 4) - 7) * .37]; },
      // Aprendizaje: cada fila es más ancha que la anterior
      p10: k => { const f = Math.floor((Math.sqrt(8 * k + 1) - 1) / 2), c = k - f * (f + 1) / 2; return [(f - 14) * .4, (c - f / 2) * .24]; },
      // Políticas: un marco que sostiene
      p11: k => { const m = k % 3, q = Math.floor(k / 3), a = 5.4 - m * .5, b = 2.5 - m * .42, L = 4 * (a + b); let u = (q + .5) / 140 * L; if (u < 2 * a) return [u - a, -b]; u -= 2 * a; if (u < 2 * b) return [a, u - b]; u -= 2 * b; if (u < 2 * a) return [a - u, b]; return [-a, b - (u - 2 * a)]; },
      // Despliegue: una meta adelante, tres frentes y nueve equipos que se abren hacia el fondo
      p12: k => {
        const z0 = 3.3, z1 = 1.75, z2 = .55, frente = m => (m - 1) * 3.9, equipo = e => (e - 4) * 1.3;
        if (k < 6) { const p = giraA(k ? .34 : 0, k / 5 * TAU); return [p[0], z0 + p[1]]; }
        if ((k -= 6) < 39) { const q = k % 13, p = q ? giraA(q < 5 ? .24 : .48, q < 5 ? q / 4 * TAU : (q - 5) / 8 * TAU) : [0, 0]; return [frente(Math.floor(k / 13)) + p[0], z1 + p[1]]; }
        if ((k -= 39) < 51) { const m = k < 5 ? 1 : k % 2 * 2, u = m === 1 ? .32 + k / 4 * .3 : .13 + Math.floor((k - 5) / 2) / 22 * .72; return [frente(m) * u, z0 + (z1 - z0) * u]; }
        if ((k -= 51) < 45) { const e = Math.floor(k / 5), a = frente(Math.floor(e / 3)), u = .45 + k % 5 / 4 * .45; return [a + (equipo(e) - a) * u, z1 + (z2 - z1) * u]; }
        k -= 45; const e = k % 9, q = Math.floor(k / 9); return [equipo(e) + (q % 3 - 1) * .3, z2 - Math.floor(q / 3) * .33];
      },
      // Salud y vitalidad: el pulso de toda la organización
      p13: k => {
        const q = Math.floor(k / 3), X = [-6.6, -2.7, -1.9, -.9, .3, 1.1, 1.9, 6.6], Z = [.7, .7, -.1, 2.5, -2, 1.5, .7, .7], L = X.slice(1).map((x, j) => Math.hypot(x - X[j], Z[j + 1] - Z[j]));
        let u = (q + .5) / 140 * L.reduce((a, b) => a + b), j = 0; while (u > L[j]) u -= L[j++];
        const dx = (X[j + 1] - X[j]) / L[j], dz = (Z[j + 1] - Z[j]) / L[j], lado = (k % 3 - 1) * .3; return [X[j] + dx * u - dz * lado, Z[j] + dz * u + dx * lado];
      },
      // Equipos: 42 cuñas de diez, todas hacia el mismo lado
      equipos: k => { const e = Math.floor(k / 10), q = k % 10, f = q < 1 ? 0 : q < 3 ? 1 : q < 6 ? 2 : 3, c = q - f * (f + 1) / 2 - f / 2, fila = Math.floor(e / 7); return [(e % 7 - 3) * 2.15 + (fila % 2 - .5) * 1.05 + .55 - f * .36, (fila - 2.5) * 1.55 + c * .36]; },
      // Rewire: cinco círculos que se van conectando, uno por día
      rewire: k => {
        const cx = d => (d - 2) * pasoDia, cz = d => (d % 2 ? -1 : 1) * zigzag;
        if (k < 380) { const d = Math.floor(k / 76), q = k % 76, [r, n, j] = q < 30 ? [1.15, 30, q] : q < 52 ? [.85, 22, q - 30] : q < 66 ? [.55, 14, q - 52] : [.27, 10, q - 66], p = giraA(r, j / n * TAU); return [cx(d) + p[0], cz(d) + p[1]]; }
        const e = Math.floor((k - 380) / 10), q = (k - 380) % 10, dx = cx(e + 1) - cx(e), dz = cz(e + 1) - cz(e), L = Math.hypot(dx, dz), u = (1.32 + (Math.floor(q / 2) + .5) / 5 * (L - 2.64)) / L, w = (q % 2 - .5) * .26;
        return [cx(e) + dx * u - dz / L * w, cz(e) + dz * u + dx / L * w];
      },
      // Contra: la masa negra ocupa el centro y la gente se aparta
      contra: (k, g) => { const p = nube(k, N, 1), a = Math.atan2(p[1], p[0]), r = 3.5 + Math.hypot(p[0], p[1]) * 3.3; return [Math.cos(a) * r * 1.25 + (g.r - .5) * .2, Math.sin(a) * r * .82 + .3]; },
      con: (k, g) => { const p = nube(k, N, 1); return [p[0] * 8 + (g.r - .5) * .2, p[1] * 5 + .3]; },
      // Tres grupos: quienes siguen, quienes escuchan a una persona, y dos mitades que se juntan
      puertas: k => { const c = k % 3, n = Math.floor(k / 3), p = c === 1 ? (n ? nube(n + 9, 150, 1.6) : [0, 0]) : c ? [(n % 14 - 6.5) * .22, (Math.floor(n / 14) - 4.5) * .3] : nube(n, 140, 1.5); return [p[0] + (c - 1) * lejos, p[1] * .9 + .2]; }
    };
    { // Espiral con separación constante entre personas
      const pts = []; let a = 2.2; for (let k = 0; k < N; k++) { const r = .2 * a; pts.push(giraA(r, a)); a += .4 / r; } F.p5 = k => pts[k];
    }
    const FC = {
      contra: k => { const p = [(k % 8 - 3.5) * .347, (Math.floor(k / 8) % 4 - 1.5) * .347]; return [p[0], Math.floor(k / 32) * .347, p[1] + .3]; },
      con: k => { const p = nube(k, NC, 1); return [p[0] * 7.6 + .2, 0, p[1] * 4.7 + .55]; },
      p6: k => k < 35 ? [(k % 7 - 3) * 1.75, 0, (Math.floor(k / 7) - 2) * 1.35] : null
    };

    // fondo, suelo, gente, acento
    const PAL = {
      vivo: ['#FF7A45', '#FF7A45', '#FF7F4C', '#FFFFFF'], gris: ['#C3C7C4', '#C3C7C4', '#8D9591', '#8D9591'],
      persona: ['#EEF1EC', '#EEF1EC', '#EEF1EC', '#FF7A45'], noche: ['#122A3A', '#17364A', '#17364A', '#FF7A45'],
      rewire: ['#13201B', '#1B2C25', '#FF7A45', '#FFFFFF'],
      equipo: ['#FFFFFF', '#FFFFFF', '#FF7A45', '#0E3B30'],
      modelo: ['#FFC9AE', '#FFC9AE', '#1A5143', '#FF5A1F'],
      org: ['#0E3B30', '#124639', '#FF7A45', '#FFFFFF'], contra: ['#D5D8D4', '#D5D8D4', '#A9B0AB', '#A9B0AB'], con: ['#FFC9AE', '#FFC9AE', '#FF7A45', '#FFFFFF']
    };
    for (const k in PAL) PAL[k] = PAL[k].map(C);
    const pal = PAL.vivo.map(c => c.clone());

    let W = 0, Ht = 0, lejosM = 16, huecoM = 0, pieM = 128;
    const mide = () => { W = innerWidth; Ht = innerHeight; ren.setPixelRatio(Math.min(devicePixelRatio || 1, W < 760 ? 2 : 1.75)); ren.setSize(W, Ht, false); cam.aspect = W / Ht; pasoDia = cam.aspect < .8 ? 1.75 : cam.aspect < 1.4 ? 2.1 : 2.75; zigzag = cam.aspect < 1.4 ? 1.5 : .9; lejos = cam.aspect < .8 ? 2.9 : Math.min(6.4, 2.7 * cam.aspect);
      // Los nombres de los pilares caen justo debajo de su columna
      pieM = Ht - $('pilares').getBoundingClientRect().top + 7;
      const m = Math.max(20, Math.min(56, W * .034)), libre = Math.max(120, Ht - pieM - $('modelo').querySelector('h2').getBoundingClientRect().bottom - 10); // que el techo no toque el título
      lejosM = Math.max(W > 760 ? 4.05 * Ht / (.4987 * libre) : 0, 8 * PASO * Ht / (.4987 * (W - 2 * m)), W > 760 ? 16.4 : 0); $('pilares').style.setProperty('--paso', PASO * Ht / (.4987 * lejosM) + 'px');
      huecoM = ($('pilares').getBoundingClientRect().bottom + $('dice-pilar').getBoundingClientRect().top) / 2; }; // en el celular, el modelo va entre la lista y la frase
    addEventListener('resize', mide); mide();

    // Cámara por escena: distancia, altura, x del encuadre, corte vertical (dónde cae el centro)
    const CAM = { vivo: [10.5, 3.3, 0, .27], presion: [10.5, 3.3, 0, .2], persona: [4.7, .9, .23, .2], org: [16, 6, 0, .235], equipos: [14, 5.2, 0, .24], ahora: [13.5, 4, 0, .24], rewire: [17, 7, 0, .16], puertas: [17, 5, 0, .22] };
    const CAMm = { vivo: [16, 5, 0, .23], presion: [21, 7, 0, .14], persona: [9.4, 1.3, 0, .04], org: [32, 15, 0, .2], equipos: [27, 12, 0, .12], ahora: [24, 8, 0, .15], rewire: [40, 19, 0, .1], puertas: [36, 14, 0, .16] };
    const est = { c: 0, p: 0, a: 0, w: 0, rot: 0, dist: 10.5, alto: 3.3, sx: 0, sy: .21, acuesta: 0, m: 0 };
    const sua = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
    // El modelo a fondo: cuánto se enciende cada persona de la figura según la pieza que se lee
    const PERFIL = [3, 4, 1, 2, 3, 2, 2, 1], GRIS = C('#8D9591');
    const luzM = (k, g) => {
      const col = k >= 120 && k < 312, c = (k - 120) % 8, piso = Math.floor((k - 120) / 48);
      if (E.pieza < 0) return col && c === E.pilar ? 1 : 0;
      const l = MODELO[E.pieza].luz;
      if (l === 'techo') return k >= 312 ? 1 : 0;
      if (l === 'cimiento') return k < 120 ? 1 : 0;
      if (l === 'columnas') return col ? 1 : 0;
      if (l === 'niveles') return col && piso < PERFIL[c] ? 1 : 0;
      const sube = quieto ? .5 : Math.pow(Math.max(0, Math.sin(T * 1.9 - g.y * 1.5)), 2);
      if (l === 'motor') return est.m < 0 ? (col ? 1 + est.m * .9 : 0) : col ? 1 : sube * est.m;
      return sube * .85;
    };
    let T = 0, ult = performance.now(), amp = 1, primera = true;

    // El cursor es cuidado: la gente cercana crece. Un toque manda una ola a todos.
    const rayo = new THREE.Raycaster(), plano = new THREE.Plane(V(0, 1, 0), -.25), aqui = V(99, 0, 99), nd = new THREE.Vector2(9, 9), olas = [];
    addEventListener('pointermove', e => nd.set(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2));
    document.addEventListener('pointerleave', () => nd.set(9, 9));
    const ola = (x, z, f) => { olas.push({ x, z, t: T, f }); if (olas.length > 5) olas.shift(); };
    cv.addEventListener('pointerup', e => { nd.set(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2); if (e.pointerType !== 'mouse') setTimeout(() => nd.set(9, 9), 500); apunta(); if (aqui.x < 90) ola(aqui.x, aqui.z, .35); });
    const apunta = () => { if (nd.x > 2) return aqui.set(99, 0, 99); rayo.setFromCamera(nd, cam); if (!rayo.ray.intersectPlane(plano, aqui) || aqui.length() > 16) aqui.set(99, 0, 99); else mundo.worldToLocal(aqui); };
    const alt = (x, z) => amp * (.2 * Math.sin(.62 * x + T * .55) + .17 * Math.sin(.8 * z - T * .45 + .5 * x) + .08 * Math.sin(1.3 * x - .9 * z + T * .8));
    const salto = (x, z) => { let y = 0; for (const o of olas) { const e = T - o.t, d = Math.hypot(x - o.x, z - o.z) - e * 5.2; if (d < 0 && d > -1.5) y += Math.sin(-d / 1.5 * Math.PI) * o.f * Math.exp(-e * .75); } return y; };

    const m4 = new THREE.Matrix4(), q1 = new THREE.Quaternion(), eu = new THREE.Euler(), P = V(0, 0, 0), S = V(1, 1, 1), K = C('#fff');
    let antes = false;

    const cuadro = ahora => {
      requestAnimationFrame(cuadro);
      if (document.hidden) { ult = ahora; return; }
      const dt = Math.min(.05, (ahora - ult) / 1000); ult = ahora; if (!quieto) T += dt;
      const ya = quieto || primera, ap = l => ya ? 1 : 1 - Math.exp(-dt * l), va = (k, m, l) => est[k] += (m - est[k]) * ap(l);
      const i = E.i, movil = W / Ht < .8, noche = i === I.persona && E.sentido === SUENO, forma = ORGANIZACION[E.elem].f, lee = !!document.querySelector('dialog.tema[open]'), piramide = i === I.persona && $('p-maslow').open,
        lejosP = W > 760 ? Math.max(11.5, 11 * Ht / (W - Math.min(580, W * .62))) : Math.min(75, 7.5 * Ht / Math.max(40, Ht * .3 - 112)), // que la pirámide quepa entera junto al panel
        seg = (ahora - E.desde) / 1000;
      if (antes && !E.presion && i === I.esencia && !quieto) ola(0, .5, .6); antes = E.presion;
      va('c', E.presion ? 1 : 0, 6); va('p', i === I.persona && !piramide ? 1 : 0, 3); va('a', i === I.ahora ? 1 : 0, 3); va('w', i === I.ahora && E.con ? 1 : 0, 3); va('acuesta', noche ? 1 : 0, 4); va('m', E.motor * (quieto ? 1 : .15 + .85 * sua(0, 5.5, seg)), 3);
      amp += ((i === I.esencia && !E.presion ? 1 : i === I.ahora && E.con ? .7 : i === I.participa ? .4 : 0) - amp) * ap(4);

      const des = i === I.esencia ? (E.presion ? PAL.gris : PAL.vivo) : i === I.persona ? (noche ? PAL.noche : PAL.persona) : i === I.modelo ? PAL.modelo : i === I.organizacion ? PAL.org : i === I.equipos ? PAL.equipo : i === I.ahora ? (E.con ? PAL.con : PAL.contra) : i === I.rewire ? PAL.rewire : PAL.vivo;
      pal.forEach((c, k) => c.lerp(des[k], ap(4)));
      esc.background.copy(pal[0]); esc.fog.color.copy(pal[0]); suelo.material.color.copy(pal[1]); document.body.style.backgroundColor = '#' + pal[0].getHexString();

      const nom = i === I.esencia ? (E.presion ? 'presion' : 'vivo') : i === I.persona ? 'persona' : i === I.modelo ? 'modelo' : i === I.organizacion ? 'org' : i === I.equipos ? 'equipos' : i === I.ahora ? 'ahora' : i === I.rewire ? 'rewire' : 'puertas';
      const bajo = movil && Ht < 700, L = i === I.modelo ? [lejosM * (!lee ? 1 : W > 760 ? W / (W - Math.min(580, W * .62)) : 1.15), lejosM * .16, 0, W > 760 ? .5 - pieM / Ht - .9 / lejosM : (lee ? 48 + Ht * .15 + W * .103 : huecoM + W * .118) / Ht - .5] : bajo && i === I.persona ? [12, 1.6, 0, .07] : bajo && i === I.participa ? [38, 14, 0, .16] : i === I.rewire && !movil && W / Ht < 1.4 ? [25, 10, 0, .16] : (movil ? CAMm : CAM)[nom];
      va('dist', piramide ? lejosP : lee && movil ? (i === I.persona ? 17 : i === I.modelo ? L[0] : 44) : L[0], 2.6); va('alto', piramide ? lejosP * .21 : L[1], 2.6); va('sx', lee && W > 760 ? -Math.min(.31, 290 / W) : L[2], 2.6); va('sy', lee ? (movil ? (W > 760 ? .06 : piramide ? -.24 : i === I.modelo ? L[3] : -.27) : piramide ? .27 : i === I.persona ? .16 : .06) : L[3], 2.6);
      esc.fog.near = est.dist * 1.02; esc.fog.far = est.dist + 12;
      cam.position.set(0, est.alto, est.dist); cam.lookAt(0, .3, 0); cam.setViewOffset(W, Ht, -est.sx * W, -est.sy * Ht, W, Ht); cam.updateMatrixWorld();
      if (!arr) { extra += inercia; inercia *= .93; extra *= Math.exp(-dt * 1.6); }
      va('rot', i === I.organizacion && forma === 'p5' ? est.rot + dt * 1.2 : 0, 2.6); mundo.rotation.y = est.rot + extra * (i === I.persona ? .15 : .6); mundo.updateMatrixWorld();
      apunta();

      // Suelo
      const a = suelo.geometry.attributes.position; for (let k = 0; k < a.count; k++) a.setY(k, alt(a.getX(k), a.getZ(k)) * Math.max(0, 1 - Math.hypot(a.getX(k), a.getZ(k)) / 22)); a.needsUpdate = true; suelo.geometry.computeVertexNormals();

      // Gente
      const f = i === I.esencia ? F[nom] : i === I.persona ? (piramide ? F.maslow : F.persona) : i === I.modelo ? F.modelo : i === I.organizacion ? F[forma] : i === I.equipos ? F.equipos : i === I.ahora ? (E.con ? F.con : F.contra) : i === I.rewire ? F.rewire : F.puertas;
      G.forEach((g, k) => {
        const o = f(k, g), dx = o[0] - g.x, dz = o[1] - g.z, l = E.presion ? 7 : 1.7 + g.r * 2, x0 = g.x, z0 = g.z;
        g.x += dx * ap(l); g.z += dz * ap(l); g.y += ((o[2] || 0) - g.y) * ap(l);
        const paso = Math.hypot(g.x - x0, g.z - z0) / Math.max(dt, .001); g.v += (Math.min(1, paso * .45) - g.v) * ap(8);
        const cerca = i === I.persona || E.presion ? 0 : Math.max(0, 1 - Math.hypot(g.x - aqui.x, g.z - aqui.z) / 1.5); g.luz += (cerca - g.luz) * ap(cerca > g.luz ? 9 : 2);
        let s = piramide ? (nivel(k) < 0 ? 0 : 1) : g.t + (.8 - g.t) * est.c, ancho = 1, y = g.y + alt(g.x, g.z) + (i === I.persona ? 0 : salto(g.x, g.z)), rz = quieto ? 0 : Math.sin(T * 1.3 + g.f) * .05 * (1 - est.c) * (1 - est.p) + Math.sin(T * 13 + g.f) * .12 * g.v, x = g.x;
        y += Math.abs(Math.sin(T * 9 + g.f)) * .1 * g.v; s *= 1 + g.luz * .4;
        if (i === I.modelo) {
          const gasta = Math.max(0, -est.m), crece = Math.max(0, est.m);   // el desgaste encoge a la gente y hunde el techo
          rz = rz * .4 + gasta * (g.r - .5) * .55; y -= g.y * gasta * .27; s = .98 * (1 + g.luz * .15) * (1 - gasta * (.2 + g.r2 * .16));
          if (crece && !quieto) y += Math.max(0, Math.sin(T * 1.9 - g.y * 1.5)) * .07 * crece;
        }
        if (i === I.ahora && !E.con) { rz -= Math.sign(g.x) * .16 * est.a; s *= 1 - .16 * est.a; }
        if (i === I.participa && E.puerta === k % 3 + 1) { s *= 1.12; if (!quieto) y += Math.max(0, Math.sin(T * 5 - Math.hypot(g.x - lejos * (E.puerta - 2), g.z - .2) * 2.4)) * .2; }
        if (i === I.rewire && k < 380 && Math.floor(k / 76) === E.dia) { s *= 1.25; if (!quieto) y += Math.max(0, Math.sin(T * 3.2 - g.f * .3)) * .07; }
        if (i === I.equipos && !quieto) y += Math.max(0, Math.sin(T * 3.4 - Math.floor(k / 10) * .55)) ** 2 * .16; // cada equipo se mueve a una
        if (k === 0 && i === I.persona && !piramide) {
          s += (1.7 - s) * est.p;
          if (!quieto) {
            const que = E.sentido < 0 ? '' : PERSONA[E.sentido].id;
            if (que === 'Alimentación') { ancho = 1 + .12 * Math.sin(Math.min(seg, 1) * Math.PI); s *= 1 + .1 * sua(0, .8, seg); }
            if (que === 'Movimiento') { const b = Math.abs(Math.sin(seg * 5)); y += b * .22; ancho = 1.08 - b * .1; }
            if (que === 'Prevención') s *= 1 + Math.pow(Math.max(0, Math.sin(seg * 6.2)), 6) * .07;
            if (que === 'Concentración') { rz = 0; s *= 1 + .06 * sua(0, 1.4, seg); }
            if (que === 'Juego') { const b = Math.abs(Math.sin(seg * 3)); y += b * .16; x += Math.sin(seg * 3) * .3; rz = -Math.sin(seg * 3) * .3; }
            if (que === 'Descanso') rz = -.2 * sua(0, 1.6, seg) + Math.sin(seg * .9) * .04;
            if (que === 'Tiempo interior') { rz = 0; const b = Math.sin(seg * 1.1); ancho = 1 + b * .05; s *= 1 + b * .02; }
            if (que === 'Estrés') { x += Math.sin(seg * 46) * .02 * Math.max(0, 1 - seg / 1.8); s *= 1 - .2 * Math.max(0, 1 - seg / 2.2); }
            if (que === 'Finanzas') { const b = 1 - sua(.8, 2.6, seg); s *= 1 - .22 * b; ancho = 1 + .16 * b; }
          }
          if (est.acuesta > .001) { rz = rz * (1 - est.acuesta) - Math.PI / 2 * est.acuesta; y += .17 * est.acuesta; x -= .55 * est.acuesta; }
        }
        g.s += (s - g.s) * ap(14);
        P.set(x, y, g.z); q1.setFromEuler(eu.set(0, 0, rz)); S.set(g.s * ancho, g.s, g.s * ancho); m4.compose(P, q1, S); cuerpo.setMatrixAt(k, m4); cabeza.setMatrixAt(k, m4);
        const n = piramide ? nivel(k) : -1, blanco = piramide ? (n < 0 ? 0 : E.nec < 0 ? (quieto ? 1 : .15 + .85 * sua(.7 + n * .5, 1.4 + n * .5, seg)) : n === E.nec ? 1 : .22) : i === I.persona ? (k === 0 ? 1 : k < 29 && E.sentido > 8 ? .55 : 0) : i === I.equipos ? (k % 10 ? g.luz : 1) : i === I.rewire ? (conecta(k) ? 1 : g.luz) : i === I.modelo ? luzM(k, g) : i === I.organizacion ? (forma === 'p0' ? k === 0 : forma === 'p7' ? k < 30 : forma === 'p12' ? k < 45 : g.chispa) ? 1 : g.luz : i === I.participa && k % 3 ? (k === 1 || k % 3 === 2 && Math.floor(k / 3) % 14 > 6 ? 1 : g.luz) : Math.max(g.chispa ? 1 : 0, g.luz);
        K.copy(pal[2]).lerp(pal[3], blanco); if (i === I.modelo && est.m < 0) K.lerp(GRIS, -est.m * .6); cuerpo.setColorAt(k, K); cabeza.setColorAt(k, K);
      });
      [cuerpo, cabeza].forEach(m => { m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; });

      // Cubos
      const fc = i === I.ahora ? (E.con ? FC.con : FC.contra) : i === I.organizacion && forma === 'p6' ? FC.p6 : null; let hay = false;
      Q.forEach((c, k) => {
        const o = fc && fc(k), l = 2 + c.f * 2.4, on = !!o;
        if (o) { if (c.s < .02) { c.x = o[0]; c.z = o[2]; c.y = 5 + c.f * 2; } const d = Math.hypot(o[0] - c.x, o[2] - c.z); c.x += (o[0] - c.x) * ap(l); c.z += (o[2] - c.z) * ap(l); c.y += (o[1] + Math.min(1.1, d * .5) - c.y) * ap(l + 1); }
        c.s += ((on ? 1 : 0) - c.s) * ap(6); if (c.s > .01) hay = true;
        P.set(c.x, c.y + alt(c.x, c.z), c.z); q1.identity(); S.setScalar(Math.max(.0001, c.s)); m4.compose(P, q1, S); cubos.setMatrixAt(k, m4);
      });
      cubos.visible = hay; cubos.instanceMatrix.needsUpdate = true;
      ren.render(esc, cam); primera = false;
    };
    requestAnimationFrame(cuadro);
  }
}
