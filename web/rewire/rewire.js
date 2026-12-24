// Página de Rewire: el formulario de la lista de espera y la multitud que se ordena al avanzar por los cinco días.
(() => {
  const $ = id => document.getElementById(id);

  /* ---------- Lista de espera ---------- */
  const form = $('form-lista'), D = form.dataset, di = (c, t) => { $('estado').className = 'estado ancho ' + c; $('estado').textContent = t; };
  const EN = document.documentElement.lang === 'en', recuerda = () => { try { localStorage.setItem('rewire', EN ? 'en' : 'es'); } catch {} };
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const mal = [form.FIRSTNAME, form.LASTNAME, form.EMAIL].find(c => !c.value.trim() || !c.validity.valid);
    if (mal) { mal.focus(); return di('error', D.mal); }
    if (!/(^|\.)evohumanscience\.com$/.test(location.hostname)) return di('', D.previa);
    const b = form.querySelector('.accion'); b.disabled = true; di('', D.enviando); recuerda();
    let r;
    try { r = await fetch(form.action + '?isAjax=1', { method: 'POST', body: new FormData(form) }); }
    catch { b.disabled = false; return form.submit(); } // si el navegador no deja enviarlo desde aquí, va por la página de Brevo
    try {
      const d = await r.json(); if (!r.ok || !d.success) throw 0;
      form.reset(); di('', D.recibido);
    } catch { di('error', D.fallo); }
    b.disabled = false;
  });
  // El correo de Brevo trae aquí, siempre en español, a quien confirma: pasa al inglés si se apuntó en inglés
  if (new URLSearchParams(location.search).get('lista') === 'confirmada') {
    let idioma; try { idioma = localStorage.getItem('rewire'); } catch {}
    if (idioma === 'en' && !EN) return location.replace('../en/rewire/?lista=confirmada');
    $('invita').hidden = form.hidden = true; $('listo').hidden = false;
    document.querySelector('.fija').hidden = true;
    addEventListener('load', () => { $('lista').scrollIntoView({ behavior: 'instant' }); $('listo').focus({ preventScroll: true }); });
  }
  // El botón fijo sobra mientras se ve el de la portada o el formulario
  const vistos = new Set(), ojo = new IntersectionObserver(l => { l.forEach(x => x.isIntersecting ? vistos.add(x.target) : vistos.delete(x.target)); document.querySelector('.fija').classList.toggle('no', vistos.size > 0); });
  [document.querySelector('.hero .accion'), form].forEach(x => ojo.observe(x));

  /* ---------- La multitud ---------- */
  const cv = $('lienzo'), velo = $('velo'), viaje = $('viaje'), quieto = matchMedia('(prefers-reduced-motion: reduce)');
  let ren;
  try { ren = new THREE.WebGLRenderer({ canvas: cv, antialias: true }); } catch { cv.hidden = true; return; }
  const C = h => new THREE.Color(h), TAU = Math.PI * 2, GENTE = C('#1F6552'), HILO = C('#FF7A45'), FONDO = '#0E3B30';
  const sua = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
  ren.shadowMap.enabled = true; ren.shadowMap.type = THREE.PCFSoftShadowMap;
  const LEJOS = 18, esc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(14, 1, .1, 80);
  esc.background = C(FONDO); esc.fog = new THREE.Fog(FONDO, 17.5, 22.4);
  { // Luz de estudio
    const s = new THREE.Scene(), caja = (w, h, x, y, z, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(i, i, i), side: 2 })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
    s.background = C('#8a8a8a'); caja(7, 7, -3, 6, 3, 4); caja(3, 7, 7, 1, 2, 2.2); caja(9, 3, 0, -6, 1, .3);
    esc.environment = new THREE.PMREMGenerator(ren).fromScene(s, .04).texture;
  }
  const sol = new THREE.DirectionalLight('#fff', 1.75); sol.castShadow = true; sol.shadow.mapSize.set(2048, 1024);
  Object.assign(sol.shadow.camera, { left: -9, right: 9, top: 5, bottom: -5, near: -10, far: 30 });
  sol.shadow.bias = -.0005; sol.shadow.normalBias = .03; sol.shadow.radius = 4; sol.position.set(-6, 8, 3.5); esc.add(sol, sol.target);
  const suelo = new THREE.Mesh(new THREE.PlaneGeometry(120, 60).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#04382A', roughness: 1, envMapIntensity: .42 }));
  suelo.receiveShadow = true; esc.add(suelo);

  // Siete filas; la cuarta termina unida por el cable
  let sem = 7; const az = () => (sem = sem * 16807 % 2147483647) / 2147483647, P = .56, R = 8.4, Z0 = -2.3, FB = 3, G = [];
  for (let f = 0; f < 7; f++) for (let x = -R; x < R; x += P) G.push({ x: x + f % 2 * P / 2, z: Z0 + f * P, dx: (az() - .5) * P * 1.7, dz: (az() - .5) * P * 1.7, ds: (az() - .5) * .22, inc: (az() - .5) * .6, fa: az() * TAU, ve: .6 + az() * .8, pide: f === FB ? .02 + az() * .8 : az() < .1 ? -1 : 2 });
  const mat = new THREE.MeshStandardMaterial({ roughness: .42, envMapIntensity: .8 });
  const cuerpo = new THREE.InstancedMesh(new THREE.CapsuleGeometry(.1, .24, 8, 20).translate(0, .22, 0), mat, G.length), cabeza = new THREE.InstancedMesh(new THREE.SphereGeometry(.1, 22, 16).translate(0, .57, 0), mat, G.length);
  for (const h of [cuerpo, cabeza]) { h.castShadow = h.receiveShadow = true; h.frustumCulled = false; esc.add(h); }
  const cable = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshStandardMaterial({ color: HILO, roughness: .5, envMapIntensity: .8 })); cable.castShadow = true; cable.frustumCulled = false; esc.add(cable);
  const tiende = (o, T) => {
    const pts = [], d = 1 - o;
    for (let x = -R; x <= R; x += .1) pts.push(new THREE.Vector3(x + d * .62 * Math.sin(x * 5.2 + .25 * Math.sin(T)), .3 + d * .12 * Math.sin(x * 3.1 + T) + salto(x, o, T), Z0 + FB * P + d * (.75 * Math.cos(x * 5.2 + .7) + .45 * Math.sin(x * 1.9 + .3 * Math.sin(T)))));
    cable.geometry.dispose(); cable.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 420, .032, 7);
  };
  const salto = (x, o, T) => o * .15 * Math.max(0, Math.sin(T * 1.6 - x * .9)); // cuando hay orden, el impulso pasa de una persona a otra

  let W = 0, H = 0, orden = 0;
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), eu = new THREE.Euler(), v = new THREE.Vector3(), es = new THREE.Vector3(), col = new THREE.Color();
  const mide = () => { W = cv.clientWidth; H = cv.clientHeight; ren.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75)); ren.setSize(W, H, false); };
  const dibuja = ms => {
    const caj = viaje.getBoundingClientRect(), vh = innerHeight, movil = W <= 860;
    if (caj.bottom < 0) return;                                   // ya la tapan las secciones claras
    const entra = sua(vh, movil ? vh * .3 : vh * .25, caj.top), meta = Math.min(1, Math.max(0, (vh * .5 - caj.top) / (caj.height - vh)));
    orden += (meta - orden) * (quieto.matches ? 1 : .08);
    const T = quieto.matches ? 1.2 : ms / 1000, o = sua(0, .92, orden), d = 1 - o;
    G.forEach((g, k) => {
      m4.compose(v.set(g.x + d * (g.dx + .12 * Math.sin(T * g.ve + g.fa)), salto(g.x, o, T), g.z + d * (g.dz + .1 * Math.cos(T * g.ve + g.fa * 2))), q.setFromEuler(eu.set(0, 0, d * (g.inc + .1 * Math.sin(T * g.ve + g.fa * 3)))), es.setScalar(1 + d * g.ds));
      cuerpo.setMatrixAt(k, m4); cabeza.setMatrixAt(k, m4);
      const c = g.pide < 0 ? 1 - sua(.3, .8, o) : g.pide > 1 ? 0 : sua(g.pide, g.pide + .15, o);
      col.copy(GENTE).lerp(HILO, c); cuerpo.setColorAt(k, col); cabeza.setColorAt(k, col);
    });
    for (const h of [cuerpo, cabeza]) h.instanceMatrix.needsUpdate = h.instanceColor.needsUpdate = true;
    tiende(o, T);
    // Portada: la gente abajo, de lado a lado. Días: a la derecha en computadora, en una franja arriba en el celular
    const franja = Math.max(vh * .3, Math.min(H, caj.top));
    const cy = movil ? H * .8 + (vh * .175 - H * .8) * entra : H * (.84 - .2 * entra), cx = movil ? W * .5 : W * (.5 + .26 * entra);
    cam.aspect = W / H; cam.fov = movil ? 20 + 18 * entra : 14 - 3.5 * entra;
    cam.position.set(0, 4.6, LEJOS); cam.lookAt(0, .3, 0);
    cam.setViewOffset(W, H, W / 2 - cx, H / 2 - cy, W, H);
    velo.style.opacity = movil ? 0 : entra;
    cv.style.clipPath = movil ? `inset(0 0 ${Math.max(0, H - franja)}px 0)` : '';
    ren.render(esc, cam);
  };
  mide(); addEventListener('resize', () => { mide(); dibuja(performance.now()); });
  if (quieto.matches) { dibuja(0); addEventListener('scroll', () => requestAnimationFrame(dibuja), { passive: true }); }
  else (function paso(ms) { if (!window.PARADO) dibuja(ms || 0); requestAnimationFrame(paso); })();
  window.pintaRewire = dibuja;
})();
