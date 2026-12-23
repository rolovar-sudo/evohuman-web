// Comprueba las reglas de lectura y que los textos en español e inglés tengan la misma forma.
// Uso: node herramientas/probar-diagnostico.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const lee = r => readFileSync(new URL('../web/' + r, import.meta.url), 'utf8');
const carga = (...a) => vm.runInNewContext(a.map(lee).join('\n') + '\n;({D,PERSONA,ORGANIZACION,REF,leerPersona,leerOrganizacion})', {});
const es = carga('contenido.js', 'diagnostico/textos.js', 'diagnostico/calculo.js');
const en = carga('contenido.js', 'en/textos.js', 'en/diagnostico/textos.js', 'diagnostico/calculo.js');
const forma = o => Array.isArray(o) ? o.map(forma) : typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, forma(v)])) : typeof o;
assert.equal(JSON.stringify(forma(es.D)), JSON.stringify(forma(en.D)));
for (const T of [es, en]) {
  T.D.persona.factores.forEach((f, i) => assert.equal(T.PERSONA[i].id, f.fac));
  T.D.organizacion.piezas.forEach(z => { const dice = z.dice || T.ORGANIZACION.find(x => x.f === z.org).dice; assert.ok(T.REF[dice[0][0]], z.n); });
  assert.equal(T.D.organizacion.piezas.length, 9);
}
const P = r => JSON.parse(JSON.stringify(es.leerPersona(r))), O = r => JSON.parse(JSON.stringify(es.leerOrganizacion(r))), ll = (n, v) => Array(n).fill(v);
// Persona
assert.equal(P([...ll(12, 4), 3, 3, 3]).motor, 'renueva');
assert.equal(P([...ll(12, 4), 1, 4, 1]).motor, 'gasta');
assert.equal(P([...ll(12, 4), 4, 4, 1]).motor, 'fragil');
assert.deepEqual(P([...ll(12, 3), 3, 3, 3]).focos, []);
assert.deepEqual(P(ll(15, 0)).focos, [2, 8]);
assert.equal(P(ll(15, 0)).ayuda, true);
assert.equal(P(ll(15, 2)).ayuda, false);
{ const r = ll(15, 3); r[5] = 1; r[2] = 2; r[0] = 2; assert.deepEqual(P(r).focos, [5, 2]); }
// Organización
assert.equal(O(ll(19, 4)).nivel, 5);
assert.equal(O(ll(19, 0)).nivel, 1);
{ const r = ll(19, 4); r[18] = 1; const x = O(r); assert.equal(x.nivel, 1); assert.equal(x.piezas[8], 1); assert.equal(x.focos[0], 8); }
{ const r = ll(19, 4); r[5] = 0; const x = O(r); assert.equal(x.piezas[2], 2); assert.equal(x.nivel, 3); assert.ok(x.encajes.includes('proposito') && x.encajes.includes('ia')); }
{ const r = ll(19, null); assert.equal(O(r).nivel, null); assert.deepEqual(O(r).encajes, []); assert.deepEqual(O(r).focos, []); }
{ const r = ll(19, 3); r[1] = null; assert.equal(O(r).piezas[0], 4); assert.equal(O(r).nosabe, 1); }
{ const r = ll(19, 4); r[10] = 0; r[11] = 0; const x = O(r); assert.equal(x.piezas[5], 1); assert.deepEqual(x.focos, [5]); }
{ const r = ll(19, 4); r[14] = 0; r[15] = 0; assert.equal(O(r).piezas[7], 1); assert.deepEqual(O(r).encajes, []); }
console.log('Diagnósticos: todo en orden');
