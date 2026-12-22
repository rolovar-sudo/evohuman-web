// Reglas de lectura de los dos diagnósticos. Sin interfaz, para poder probarlas con node (herramientas/probar-diagnostico.mjs).
// Las respuestas van de 0 (casi nunca) a 4 (casi siempre); null = no sé o no aplica.

// Orden para desempatar: primero lo que el cuerpo y la mente necesitan para recuperarse
const DESEMPATE_PERSONA = [2, 8, 6, 9, 0, 1, 4, 3, 11, 10, 7, 5];
// Orden para desempatar: el cimiento va primero; luego el diseño del trabajo, que es el pilar con más respaldo
const DESEMPATE_ORG = [7, 2, 0, 1, 5, 3, 4, 6];

function leerPersona(r) { // r: 12 factores y 3 del motor (demanda, recursos, recuperación)
  const f = r.slice(0, 12), [dem, rec, rep] = r.slice(12);
  const motor = dem >= 3 && rec >= 3 && rep >= 3 ? 'renueva' : dem + rec + rep <= 5 || (dem <= 1 && rep <= 1) ? 'gasta' : 'fragil';
  const focos = DESEMPATE_PERSONA.filter(i => f[i] < 2 || (f[i] === 2 && f.filter(v => v < 2).length < 2)).sort((a, b) => f[a] - f[b]).slice(0, 2);
  const ayuda = f[8] <= 1 || f[2] === 0 || f.filter(v => v <= 1).length >= 5;
  return { f, motor, focos, ayuda };
}

function leerOrganizacion(r) { // r: 8 percepciones y 8 prácticas alternadas, y la pregunta de entrada del cimiento
  const piezas = [...Array(8).keys()].map(i => {
    const v = [r[2 * i], r[2 * i + 1]].filter(x => x !== null).map(x => x + 1);
    if (!v.length) return null;
    return Math.min(Math.round(v.reduce((a, b) => a + b) / v.length), Math.min(...v) + 1); // la fuente más débil pone el límite
  });
  const puerta = r[16] !== null && r[16] <= 1; // daño grave sin atender
  if (puerta) piezas[7] = 1;
  const con = piezas.filter(x => x !== null);
  let nivel = con.length < 5 ? null : Math.min(Math.round(con.reduce((a, b) => a + b) / con.length), Math.min(...con) + 1);
  if (puerta) nivel = 1;
  const focos = DESEMPATE_ORG.filter(i => piezas[i] !== null && piezas[i] <= 3).sort((a, b) => piezas[a] - piezas[b]).slice(0, 2);
  const alto = x => x !== null && x >= 3, bajo = x => x !== null && x <= 2, encajes = [];
  if (alto(r[0]) && bajo(piezas[1])) encajes.push('seguridad');
  if (alto(r[2]) && bajo(piezas[2])) encajes.push('proposito');
  if (alto(r[0]) && r[1] !== null && r[1] <= 1) encajes.push('lider');
  if (alto(r[12]) && bajo(piezas[2])) encajes.push('ia');
  return { piezas, nivel, puerta, focos, encajes, nosabe: r.filter(x => x === null).length };
}
if (typeof module !== 'undefined') module.exports = { leerPersona, leerOrganizacion };
