// Arma y cifra la página de /strategy/. Este repositorio es público: ni el texto, ni el plan, ni la clave van aquí.
// Uso: node herramientas/strategy.mjs <carpeta>   (en el proyecto: /mnt/project-files/evohuman-strategy)
//   documento.html   secciones; <!--PLAN--> marca dónde va el plan
//   plan.json        acciones y cambios
//   clave.txt        26 letras a-z y 2-7; viaja en el enlace, detrás de #
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { createCipheriv, createDecipheriv, createHash, randomBytes } from 'node:crypto';
import path from 'node:path';

const carpeta = process.argv[2];
if (!carpeta) { console.error('Falta la carpeta del documento.'); process.exit(1); }
const lee = n => readFileSync(path.join(carpeta, n), 'utf8');
const clave = lee('clave.txt').trim();
if (!/^[a-z2-7]{26}$/.test(clave)) throw new Error('clave.txt no es válida');
const plan = JSON.parse(lee('plan.json'));

const e = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const fecha = (f, o) => new Intl.DateTimeFormat('es', { timeZone: 'UTC', ...o }).format(new Date(f + 'T00:00:00Z'));
const corta = f => fecha(f, { day: 'numeric', month: 'short' }).replace('.', '');
const larga = f => fecha(f, { day: 'numeric', month: 'long', year: 'numeric' });
const ESTADOS = ['por hacer', 'en curso', 'espera', 'hecho', 'aparcado'];
const QUIEN = ['Rolando', 'Agente', 'Aliado', 'Por definir'];
const vistos = new Set();
for (const a of plan.acciones) {
  if (!/^[A-Z]\d{2,3}$/.test(a.id) || vistos.has(a.id)) throw new Error(`Id repetido o no válido: ${a.id}`);
  vistos.add(a.id);
  for (const c of ['linea', 'que', 'hecho']) if (!a[c]) throw new Error(`${a.id}: falta ${c}`);
  if (!ESTADOS.includes(a.estado)) throw new Error(`${a.id}: estado «${a.estado}»`);
  if (!QUIEN.includes(a.quien)) throw new Error(`${a.id}: quien «${a.quien}»`);
  if (!/^\d{4}-\d\d-\d\d$/.test(a.fecha) || isNaN(new Date(a.fecha))) throw new Error(`${a.id}: fecha «${a.fecha}»`);
}
for (const f of [plan.actualizado, ...plan.cambios.map(c => c.fecha)]) if (isNaN(new Date(f))) throw new Error(`Fecha no válida: ${f}`);

const acciones = [...plan.acciones].sort((a, b) => a.fecha.localeCompare(b.fecha) || a.id.localeCompare(b.id));
const finDeMes = f => new Date(Date.UTC(+f.slice(0, 4), +f.slice(5, 7), 0)).toISOString().slice(0, 10);
// soloMes: ni el texto ni los atributos dejan ver el día
const dia = a => a.soloMes ? { ver: fecha(a.fecha, { month: 'short' }).replace('.', ''), iso: a.fecha.slice(0, 7), vence: finDeMes(a.fecha) } : { ver: corta(a.fecha), iso: a.fecha, vence: a.fecha };
const trimestre = f => `${['Enero a marzo', 'Abril a junio', 'Julio a septiembre', 'Octubre a diciembre'][Math.floor((+f.slice(5, 7) - 1) / 3)]} de ${f.slice(0, 4)}`;
const grupos = Map.groupBy(acciones, a => trimestre(a.fecha));
const cuenta = s => acciones.filter(a => a.estado === s).length;
const seccion = `<section id="plan" class="plan">
<h2>${e(plan.titulo || 'El plan, acción por acción')}</h2>
<p class="entrada">${acciones.length} tareas: ${cuenta('hecho')} hechas, ${cuenta('en curso')} en curso, ${cuenta('espera')} en espera y ${cuenta('aparcado')} en pausa.${plan.entrada ? ' ' + e(plan.entrada) : ''}</p>
<div class="filtro" role="group" aria-label="Ver tareas de"><button type="button" data-quien="" aria-pressed="true">Todas</button>${QUIEN.filter(q => acciones.some(a => a.quien === q)).map(q => `<button type="button" data-quien="${q}" aria-pressed="false">${q}</button>`).join('')}</div>
${[...grupos].map(([t, as]) => `<div class="grupo"><h3>${t}</h3><ul>${as.map(a => `<li data-quien="${a.quien}" data-fecha="${dia(a).vence}" data-estado="${a.estado}"><time datetime="${dia(a).iso}">${dia(a).ver}</time><div><p class="que">${e(a.que)}</p><p class="hecho">Listo cuando: ${e(a.hecho[0].toLowerCase() === a.hecho[0] || /^(Rolando|EEG)/.test(a.hecho) ? a.hecho : a.hecho[0].toLowerCase() + a.hecho.slice(1))}.</p></div><p class="de"><b>${a.quien}</b>${e(a.linea)}, ${a.id}</p><p class="estado">${a.estado}</p></li>`).join('')}</ul></div>`).join('\n')}
<div class="cambios"><h3>Últimos cambios</h3><dl>${plan.cambios.slice(0, 8).map(c => `<dt>${larga(c.fecha)}</dt><dd>${e(c.texto)}</dd>`).join('')}</dl></div>
</section>`;

const documento = lee('documento.html');
if (!documento.includes('<!--PLAN-->')) throw new Error('documento.html no tiene la marca <!--PLAN-->');
const claro = Buffer.from(JSON.stringify({ actualizado: larga(plan.actualizado), html: documento.replace('<!--PLAN-->', () => seccion) }));

const archivo = path.join(import.meta.dirname, '..', 'web', 'strategy', 'datos.bin');
const llave = createHash('sha256').update(`strategy:${clave}`).digest();
const abrir = b => { const d = createDecipheriv('aes-256-gcm', llave, b.subarray(0, 12)); d.setAuthTag(b.subarray(-16)); return Buffer.concat([d.update(b.subarray(12, -16)), d.final()]); };
let igual = false;
if (existsSync(archivo)) try { igual = abrir(readFileSync(archivo)).equals(claro); } catch { /* otra clave: se cifra de nuevo */ }
if (igual) console.log('Sin cambios.');
else {
  const iv = randomBytes(12), c = createCipheriv('aes-256-gcm', llave, iv);
  writeFileSync(archivo, Buffer.concat([iv, c.update(claro), c.final(), c.getAuthTag()])); // iv, texto y sello al final, como los espera el navegador
  console.log(`Listo: ${acciones.length} acciones.`);
}
