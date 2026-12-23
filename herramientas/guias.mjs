// Cifra las guías para publicarlas en web/guias/datos/. Este repositorio es público: los textos y las claves NO van aquí.
// Uso: node herramientas/guias.mjs <carpeta>   (en el proyecto: /mnt/project-files/guias-evohuman)
//   <carpeta>/claves.json          { "guias": { "foco": "<16 letras a-z y 2-7>" } }
//   <carpeta>/fuentes/foco.html    primera línea: comentario JSON con titulo, h1 y baja; después, el cuerpo
//   <carpeta>/pdf/foco.pdf         opcional
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { createCipheriv, createDecipheriv, createHash, randomBytes } from 'node:crypto';
import path from 'node:path';

const carpeta = process.argv[2];
if (!carpeta) { console.error('Falta la carpeta de las guías.'); process.exit(1); }
const salida = path.join(import.meta.dirname, '..', 'web', 'guias', 'datos');
mkdirSync(salida, { recursive: true });
const sha = t => createHash('sha256').update(t).digest();

function guardar(enlace, parte, claro) {
  const archivo = path.join(salida, sha(`archivo:${parte}:${enlace}`).toString('hex').slice(0, 24) + '.bin');
  const clave = sha(`clave:${parte}:${enlace}`);
  if (existsSync(archivo)) { // si no cambió, no se vuelve a cifrar: así no aparece como cambio en git
    const b = readFileSync(archivo), d = createDecipheriv('aes-256-gcm', clave, b.subarray(0, 12));
    d.setAuthTag(b.subarray(12, 28));
    if (Buffer.concat([d.update(b.subarray(28)), d.final()]).equals(claro)) return;
  }
  const iv = randomBytes(12), c = createCipheriv('aes-256-gcm', clave, iv);
  const cuerpo = Buffer.concat([c.update(claro), c.final()]);
  writeFileSync(archivo, Buffer.concat([iv, c.getAuthTag(), cuerpo]));
  console.log('  cambió:', parte);
}

const { guias } = JSON.parse(readFileSync(path.join(carpeta, 'claves.json'), 'utf8'));
for (const [nombre, clave] of Object.entries(guias)) {
  if (!/^[a-z0-9]{2,30}$/.test(nombre) || !/^[a-z2-7]{16}$/.test(clave)) throw new Error(`Nombre o clave no válidos: ${nombre}`);
  const enlace = `${nombre}-${clave}`;
  const m = readFileSync(path.join(carpeta, 'fuentes', nombre + '.html'), 'utf8').match(/^<!--(\{.*?\})-->\n([\s\S]*)$/);
  if (!m) throw new Error(`${nombre}: falta la primera línea con titulo, h1 y baja`);
  const { titulo, h1, baja } = JSON.parse(m[1]);
  console.log(`${nombre}: https://evohumanscience.com/guias/?g=${enlace}`);
  guardar(enlace, 'guia', Buffer.from(JSON.stringify({ titulo, h1, baja, cuerpo: m[2] })));
  const pdf = path.join(carpeta, 'pdf', nombre + '.pdf');
  if (existsSync(pdf)) guardar(enlace, 'pdf', readFileSync(pdf));
}
