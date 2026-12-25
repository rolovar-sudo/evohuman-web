// Página de Sueño: la noche que se recorre y la multitud que duerme en la portada.
(() => {
  const $ = id => document.getElementById(id), quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Una noche, en 48 figuras de diez minutos ---------- */
  const svg = $('figuras'), FILA = { D: 0, R: 1, L: 2, P: 3 }, EN = document.documentElement.lang === 'en';
  let caso = 0, k = 8;
  svg.innerHTML = Array.from({ length: 48 }, () => '<g><circle/><rect/></g>').join('');
  const gente = [...svg.children];
  const dura = n => { const h = Math.floor(n / 6), m = n % 6 * 10; return h ? h + ' h' + (m ? ' ' + m + ' min' : '') : m + ' min'; };
  const pinta = () => {
    const d = NOCHE.noches[caso].d, paso = svg.clientWidth / 48, alto = svg.clientHeight / 4, a = Math.min(paso * .74, 13), cuenta = c => [...d].filter(x => x === c).length;
    gente.forEach((g, i) => {
      const f = d[i], fuera = f === '-', c = g.children, cuerpo = Math.min(alto - 34 - a, a * 2.1);
      c[0].setAttribute('r', a / 2); c[0].setAttribute('cy', a / 2);
      for (const [n, v] of [['x', -a / 2], ['y', a * 1.22], ['width', a], ['height', cuerpo], ['rx', a / 2]]) c[1].setAttribute(n, v);
      g.style.transform = `translate(${(i + .5) * paso}px,${(fuera ? 0 : FILA[f]) * alto + alto - a * 1.22 - cuerpo - 4}px)`;
      g.style.opacity = fuera ? 0 : 1;
      g.setAttribute('class', i === k ? 'aqui' : i < k ? 'ya' : '');
    });
    const min = 23 * 60 + k * 10, h = Math.floor(min / 60) % 24, hora = h + ':' + String(min % 60).padStart(2, '0'), f = NOCHE.fases[d[k] === '-' ? 'D' : d[k]];
    $('reloj').textContent = hora; $('fase').textContent = f[0]; $('que').innerHTML = d[k] === '-' ? (EN ? 'You haven’t gone to bed yet.' : 'Todavía no te has acostado.') : f[1];
    $('hora').setAttribute('aria-valuetext', hora + ', ' + f[0]);
    $('total').textContent = NOCHE.duerme.replace('{s}', dura(48 - cuenta('D') - cuenta('-'))).replace('{p}', dura(cuenta('P'))).replace('{r}', dura(cuenta('R')));
    $('caso').innerHTML = NOCHE.noches[caso].x;
  };
  $('hora').addEventListener('input', e => { k = +e.target.value; pinta(); });
  document.querySelector('.casos').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; caso = +b.dataset.caso;
    document.querySelectorAll('.casos button').forEach(x => x.setAttribute('aria-pressed', x === b)); pinta();
  });
  k = +$('hora').value; new ResizeObserver(pinta).observe(svg); pinta();

  /* ---------- La multitud duerme ---------- */
  const cv = $('lienzo'); let ren;
  try { ren = new THREE.WebGLRenderer({ canvas: cv, antialias: true }); } catch { cv.hidden = true; return; }
  const C = h => new THREE.Color(h), FONDO = '#0E3B30', TAU = Math.PI * 2, esc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(16, 1, .1, 80);
  const sua = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
  esc.background = C(FONDO); esc.fog = new THREE.Fog(FONDO, 13, 21);
  ren.shadowMap.enabled = true; ren.shadowMap.type = THREE.PCFSoftShadowMap;
  { // Luz de estudio, baja como de noche
    const s = new THREE.Scene(), caja = (w, h, x, y, z, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(i, i, i), side: 2 })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
    s.background = C('#6d6d6d'); caja(7, 7, -3, 6, 3, 3); caja(3, 7, 7, 1, 2, 1.8);
    esc.environment = new THREE.PMREMGenerator(ren).fromScene(s, .04).texture;
  }
  const luna = new THREE.DirectionalLight('#fff', 1.7); luna.castShadow = true; luna.shadow.mapSize.set(2048, 1024);
  Object.assign(luna.shadow.camera, { left: -10, right: 10, top: 6, bottom: -6, near: -10, far: 30 }); luna.shadow.bias = -.0005; luna.shadow.normalBias = .03; luna.shadow.radius = 4; luna.position.set(-6, 7, 2.5); esc.add(luna, luna.target);
  const suelo = new THREE.Mesh(new THREE.PlaneGeometry(120, 60).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#04382A', roughness: 1, envMapIntensity: .42 })); suelo.receiveShadow = true; esc.add(suelo);

  let sem = 11; const az = () => (sem = sem * 16807 % 2147483647) / 2147483647, G = [];
  for (let f = 2; f < 10; f++) for (let x = -8; x <= 8; x += .96) G.push({ x: x + f % 2 * .48 + (az() - .5) * .16, z: -4.2 + f * .72 + (az() - .5) * .14, fa: az() * TAU, ve: .75 + az() * .35, gi: (az() - .5) * .34 });
  let yo = 0;                                             // quien se acuesta al final
  const mat = new THREE.MeshStandardMaterial({ roughness: .42, envMapIntensity: .8 });
  const cuerpo = new THREE.InstancedMesh(new THREE.CapsuleGeometry(.1, .24, 8, 20).translate(0, .22, 0), mat, G.length), cabeza = new THREE.InstancedMesh(new THREE.SphereGeometry(.1, 22, 16).translate(0, .57, 0), mat, G.length);
  // Cada quien en su colchoneta, con almohada
  const losa = (a, h, l, r) => { const s = new THREE.Shape(), x = a / 2 - r, z = l / 2 - r; s.absarc(x, z, r, 0, TAU / 4); s.absarc(-x, z, r, TAU / 4, TAU / 2); s.absarc(-x, -z, r, TAU / 2, TAU * .75); s.absarc(x, -z, r, TAU * .75, TAU); return new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: true, bevelSize: .012, bevelThickness: .012, bevelSegments: 3, curveSegments: 10 }).rotateX(-Math.PI / 2); };
  const cama = new THREE.InstancedMesh(losa(.82, .035, .36, .06), new THREE.MeshStandardMaterial({ color: '#0F5442', roughness: .9, envMapIntensity: .6 }), G.length), almohada = new THREE.InstancedMesh(losa(.17, .03, .25, .06), new THREE.MeshStandardMaterial({ color: '#DDE9E4', roughness: .9, envMapIntensity: .6 }), G.length);
  for (const h of [cama, almohada]) { h.castShadow = h.receiveShadow = true; h.frustumCulled = false; esc.add(h); }
  for (const h of [cuerpo, cabeza]) { h.castShadow = h.receiveShadow = true; h.frustumCulled = false; esc.add(h); }
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), eu = new THREE.Euler(0, 0, 0, 'YXZ'), v = new THREE.Vector3(), es = new THREE.Vector3(), GENTE = C('#3F8A74'), HILO = C('#FF7A45');
  let W = 0, H = 0, ini = 0, viva = true;
  const mide = () => {
    W = cv.clientWidth; H = cv.clientHeight; ren.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75)); ren.setSize(W, H, false);
    const movil = W < 861, lejos = movil ? 12.5 : 11.5; cam.aspect = W / H; cam.position.set(0, lejos * .42, lejos); cam.lookAt(0, 0, 0);
    cam.setViewOffset(W, H, 0, -H * (movil ? .37 : .4), W, H); cam.updateProjectionMatrix();
    const mx = movil ? .25 : 1.9, mz = -.4; yo = G.reduce((a, g, i) => Math.hypot(g.x - mx, g.z - mz) < Math.hypot(G[a].x - mx, G[a].z - mz) ? i : a, 0);
    G.forEach((g, i) => {
      const e = i === yo ? 1.18 : 1; q.setFromEuler(eu.set(0, g.gi, 0)); es.setScalar(e);
      cama.setMatrixAt(i, m4.compose(v.set(g.x, 0, g.z), q, es)); almohada.setMatrixAt(i, m4.compose(v.set(.27, 0, 0).applyQuaternion(q).multiplyScalar(e).add(es.set(g.x, .045 * e, g.z)), q, es.setScalar(e)));
    }); cama.instanceMatrix.needsUpdate = almohada.instanceMatrix.needsUpdate = true;
    G.forEach((g, i) => { cuerpo.setColorAt(i, i === yo ? HILO : GENTE); cabeza.setColorAt(i, i === yo ? HILO : GENTE); }); cuerpo.instanceColor.needsUpdate = cabeza.instanceColor.needsUpdate = true;
  };
  const dibuja = ms => {
    ini ||= ms; const T = quieto ? 0 : ms / 1000, cae = quieto ? 1 : sua(1.6, 4.2, (ms - ini) / 1000);
    G.forEach((g, i) => {
      const a = i === yo ? cae : 1, sopla = quieto ? 0 : Math.sin(T * g.ve + g.fa) * a, e = i === yo ? 1.18 : 1;
      const c = Math.cos(g.gi * a), d = Math.sin(g.gi * a), alto = (.035 + .1 * a) * e;
      q.setFromEuler(eu.set(0, g.gi * a, -Math.PI / 2 * a));
      cuerpo.setMatrixAt(i, m4.compose(v.set(g.x - .3 * a * e * c, alto, g.z + .3 * a * e * d), q, es.set(e * (1 + sopla * .08), e, e * (1 + sopla * .05))));
      cabeza.setMatrixAt(i, m4.compose(v.set(g.x - .3 * a * e * c, alto + .035 * a, g.z + .3 * a * e * d), q, es.setScalar(e)));
    });
    cuerpo.instanceMatrix.needsUpdate = cabeza.instanceMatrix.needsUpdate = true; ren.render(esc, cam);
  };
  const cuadro = ms => { if (viva && !document.hidden) dibuja(ms); if (!quieto) requestAnimationFrame(cuadro); };
  new ResizeObserver(() => { mide(); if (quieto) dibuja(1); }).observe(cv);
  new IntersectionObserver(l => { viva = l[0].isIntersecting; }).observe(cv);
  mide(); requestAnimationFrame(cuadro);
})();
