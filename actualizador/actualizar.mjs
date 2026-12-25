// Busca un informe de lluvias más nuevo. Si existe y sus cifras cuadran, reescribe datos.js. Si no, deja lo que había.
import { readFile, writeFile } from 'node:fs/promises';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';
import { lineas, interpretar, datosJs } from './leer.mjs';
const LISTA = 'https://www.gestionderiesgos.gob.ec/sitrep-eventos-de-lluvias-por-alerta-roja/';
const DATOS = new URL('../datos.js', import.meta.url), REVISADO = new URL('../revisado.js', import.meta.url);
const pide = async u => {
  let e;
  for (let i = 0; i < 3; i++) {
    try { const r = await fetch(u, { headers: { 'user-agent': 'Mozilla/5.0 (compatible; mapa-informativo)' }, signal: AbortSignal.timeout(60000) }); if (r.ok) return r; e = Error(`${r.status} en ${u}`); } catch (x) { e = x; }
    await new Promise(s => setTimeout(s, 5000 * (i + 1)));
  }
  throw e;
};
const viejo = await readFile(DATOS, 'utf8'), actual = +viejo.match(/"?n"?: ?(\d+)/)[1], corte = viejo.match(/CORTE = ["'](.+?)["']/)[1], antes = +viejo.match(/"per":(\d+)/)?.[1] || 0;
try {
  const html = await (await pide(LISTA)).text();
  // Se busca por el texto del enlace ("SITREP Nacional No. 165"): el nombre del archivo no siempre se escribe igual
  const todos = [...html.matchAll(/<a\b[^>]*href=["'](https:\/\/www\.gestionderiesgos\.gob\.ec\/wp-content\/uploads\/[^"']+\.pdf)["'][^>]*>([\s\S]*?)<\/a>/gi)]
    .map(([, url, t]) => ({ url, n: +t.replace(/<[^>]+>|&nbsp;/g, ' ').match(/SITREP\s+Nacional\s+No\W*(\d+)/i)?.[1] })).filter(x => x.n && !/infograf/i.test(x.url));
  if (!todos.length) throw Error('La página oficial no muestra informes');
  const nuevos = [...new Map(todos.filter(x => x.n > actual - (process.env.REPETIR === 'true' ? 1 : 0)).map(x => [x.n, x])).values()].sort((a, b) => b.n - a.n).slice(0, 3);
  let listo = !nuevos.length, error;
  for (const x of nuevos) {
    try {
      const doc = await getDocument({ data: new Uint8Array(await (await pide(x.url)).arrayBuffer()), verbosity: 0 }).promise;
      const d = interpretar(await lineas(doc));
      if (d.n !== x.n) throw Error('El número del informe no coincide');
      if (new Date(d.corte) < new Date(corte) || new Date(d.corte) > Date.now() + 36e5) throw Error('Fecha extraña: ' + d.corte);
      if (d.total.per < antes / 2) throw Error('Las personas afectadas bajaron a menos de la mitad');
      await writeFile(DATOS, datosJs(d, x.url));
      console.log(`Informe ${d.n}, ${d.corte}, ${d.total.per} personas.`, d.avisos.length ? 'Sin leer: ' + d.avisos.join(', ') : 'Completo.');
      listo = true; break;
    } catch (e) { error = e; console.log(`::warning::Informe ${x.n}: ${e.message}`); }
  }
  if (!listo) throw error;
  if (!nuevos.length) console.log(`Sin informe nuevo entre ${todos.length}; el mayor es el ${Math.max(...todos.map(x => x.n))}. Sigue el ${actual}.`);
  await writeFile(REVISADO, `window.REVISADO = ${JSON.stringify(new Date().toISOString())};\n`);
} catch (e) {
  console.log(`::error::No se pudo actualizar; se quedan los datos anteriores. ${e.message}`);
  process.exitCode = 1;
}
