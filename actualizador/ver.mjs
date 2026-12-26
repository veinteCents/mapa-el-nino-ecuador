import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';
import { lineas, interpretar, datosJs } from './leer.mjs';
const B = 'https://www.gestionderiesgos.gob.ec/wp-content/uploads/2026/12/SitRep_No_';
for (const f of ['163_Lluvias_29082026_al_23122026_15h47', '164_Lluvias_29082026_al_24122026_13h20', '165_Lluvias_29082026_al_24122026_15h07', '166_Lluvias_29082026_al_25122026_16h19']) {
  try {
    const u = B + f + '.pdf', doc = await getDocument({ data: new Uint8Array(await (await fetch(u)).arrayBuffer()), verbosity: 0 }).promise;
    const L = await lineas(doc), d = interpretar(L);
    console.log('R|' + d.n, d.corte, JSON.stringify(d.total), 'avisos:' + d.avisos.join(','));
    if (d.n === 166) console.log(datosJs(d, u).split('\n').map(x => 'D|' + x).join('\n'));
    // Contraprueba: con una columna de verdad cambiada debe negarse
    for (const l of L) for (const c of l.c) c.s = c.s.replace('Personas heridas', 'Personas evacuadas');
    try { interpretar(L); console.log('R|MAL: aceptó una columna cambiada'); } catch (e) { console.log('R|rechaza bien: ' + e.message); }
  } catch (e) { console.log('R|ERROR ' + f + ' ' + e.message); }
}
