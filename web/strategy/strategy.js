// El documento está cifrado en datos.bin y la clave va en el enlace, detrás de #: el navegador nunca la envía al servidor.
(async () => {
  const $ = id => document.getElementById(id), baja = $('baja');
  addEventListener('hashchange', () => { if (/^#[a-z2-7]{26}$/i.test(location.hash)) location.reload(); });
  const clave = location.hash.slice(1).toLowerCase();
  if (!/^[a-z2-7]{26}$/.test(clave)) { baja.textContent = 'Esta página se abre solo con su enlace completo.'; return; }

  let doc;
  try {
    // Cloudflare guarda los .bin cuatro horas: el minuto en la dirección trae siempre la última versión
    const r = await fetch(`datos.bin?t=${Math.floor(Date.now() / 60000)}`);
    if (!r.ok) throw new Error('red');
    const b = await r.arrayBuffer();
    const llave = await crypto.subtle.importKey('raw', await crypto.subtle.digest('SHA-256', new TextEncoder().encode('strategy:' + clave)), 'AES-GCM', false, ['decrypt']);
    doc = JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12) }, llave, b.slice(12))));
  } catch (e) {
    baja.textContent = e.name === 'OperationError' ? 'Este enlace no abre el documento. Revisa que esté completo.' : 'No se pudo cargar. Revisa tu conexión y vuelve a abrir el enlace.';
    return;
  }
  document.body.className = '';
  baja.textContent = `Documento maestro. Actualizado el ${doc.actualizado}.`;
  const main = $('contenido');
  main.innerHTML = doc.html;

  // Los saltos internos no tocan la dirección: ahí vive la clave.
  const ir = id => { const d = $(id); if (!d) return; d.scrollIntoView(); d.tabIndex = -1; d.focus({ preventScroll: true }); };
  const NOMBRES = { vision: 'Visión', horizontes: 'Horizontes', lineas: 'Líneas', detalle: 'Detalle', instituto: 'Instituto', mercado: 'Mercado', modelo: 'Ingresos', hoy: 'Hoy', plan: 'Plan', riesgos: 'Riesgos', inversion: 'Inversión', fuentes: 'Fuentes' };
  const nav = $('indice');
  nav.innerHTML = [...main.querySelectorAll('section[id]')].map(s => `<a href="#${s.id}">${NOMBRES[s.id] || s.querySelector('h2').textContent}</a>`).join('');
  nav.hidden = false;
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (a) { e.preventDefault(); ir(a.getAttribute('href').slice(1)); }
  });
  const ve = new IntersectionObserver(es => es.forEach(x => {
    if (!x.isIntersecting) return;
    nav.querySelectorAll('a').forEach(a => {
      const si = a.getAttribute('href') === '#' + x.target.id;
      a.toggleAttribute('aria-current', si);
      if (si) nav.scrollTo({ left: a.offsetLeft - nav.clientWidth / 2 + a.offsetWidth / 2 });
    });
  }), { rootMargin: '-30% 0px -65%' });
  main.querySelectorAll('section[id]').forEach(s => ve.observe(s));

  // Plan: lo vencido se calcula al abrir, no al publicar.
  const hoy = new Date().toLocaleDateString('sv');
  const filas = [...main.querySelectorAll('.plan li')];
  filas.forEach(l => { if (l.dataset.fecha < hoy && !['hecho', 'aparcado'].includes(l.dataset.estado)) { l.dataset.estado = 'vencida'; l.querySelector('.estado').textContent = 'vencida'; } });
  main.querySelectorAll('.filtro button').forEach(b => b.addEventListener('click', () => {
    main.querySelectorAll('.filtro button').forEach(x => x.setAttribute('aria-pressed', x === b));
    filas.forEach(l => { l.hidden = b.dataset.quien && l.dataset.quien !== b.dataset.quien; });
    main.querySelectorAll('.grupo').forEach(g => { g.hidden = !g.querySelector('li:not([hidden])'); });
  }));
  let cerradas = [];
  addEventListener('beforeprint', () => { cerradas = [...main.querySelectorAll('details:not([open])')]; cerradas.forEach(d => { d.open = true; }); });
  addEventListener('afterprint', () => cerradas.forEach(d => { d.open = false; }));
})();
