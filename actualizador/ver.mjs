import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';
import { lineas } from './leer.mjs';
const h = await (await fetch('https://www.gestionderiesgos.gob.ec/sitrep-eventos-de-lluvias-por-alerta-roja/')).text();
const us = [...new Set([...h.matchAll(/https:[^"']+\/SitRep_?[^"']+\.pdf/gi)].map(m => m[0]))].filter(u => /No_?-?16[5-9]/.test(u));
console.log(us.join('\n'));
const doc = await getDocument({ data: new Uint8Array(await (await fetch(us[0])).arrayBuffer()), verbosity: 0 }).promise;
const L = await lineas(doc);
const a = L.findIndex(l => /^4\. Detalle de afectaciones/.test(l.c.map(c => c.s).join(' ')));
for (const l of L.slice(Math.max(0, a), a + 75)) console.log('L|' + l.p + '|' + l.y.toFixed(0) + '|' + l.c.map(c => c.x.toFixed(0) + ':' + c.s).join('|'));
