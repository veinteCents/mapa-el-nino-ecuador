// Lee el texto del informe (SitRep) de lluvias de la SNGR y saca las cifras. No descarga ni guarda nada.
export const PROVINCIAS = ['Azuay', 'Bolívar', 'Cañar', 'Carchi', 'Chimborazo', 'Cotopaxi', 'El Oro', 'Esmeraldas', 'Galápagos', 'Guayas', 'Imbabura', 'Loja', 'Los Ríos', 'Manabí', 'Morona Santiago', 'Napo', 'Orellana', 'Pastaza', 'Pichincha', 'Santa Elena', 'Santo Domingo', 'Sucumbíos', 'Tungurahua', 'Zamora Chinchipe'];
export const clave = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\(.*?(\)|$)/g, '').replace(/[^a-z0-9]/g, '');
const deProv = new Map(PROVINCIAS.map(p => [clave(p), p]));
deProv.set('stodomingo', 'Santo Domingo'); deProv.set('santodomingodelostsachilas', 'Santo Domingo');
const prov = s => deProv.get(clave(s || ''));
const num = s => s === '-' ? 0 : /^\d{1,3}(\.\d{3})*(,\d+)?$|^\d+(,\d+)?$/.test(s) ? +s.replace(/\./g, '').replace(',', '.') : NaN;
const limpio = s => s.replace(/[^\p{L}\p{N} .,()'’°-]/gu, '').replace(/\s+/g, ' ').trim();
const nombre = s => limpio(s.replace(/\(.*?(\)|$)/g, '')).replace(/ (De|Del|La|Las|Los|El|Y)(?= )/g, m => m.toLowerCase());
const suma = (l, f) => l.reduce((a, x) => a + f(x), 0);

// Páginas -> líneas {y, c: [{x, s}]}; junta los trozos de texto que están pegados.
export async function lineas(doc) {
  const todas = [];
  for (let i = 1; i <= doc.numPages; i++) {
    const { items } = await (await doc.getPage(i)).getTextContent(), L = [];
    for (const t of items) {
      if (!t.str.trim()) continue;
      const x = t.transform[4], y = t.transform[5];
      let l = L.find(l => Math.abs(l.y - y) < 3);
      if (!l) L.push(l = { y, t: [] });
      l.t.push({ x, f: x + t.width, s: t.str });
    }
    L.sort((a, b) => b.y - a.y);
    for (const l of L) {
      const c = [];
      for (const t of l.t.sort((a, b) => a.x - b.x)) {
        const p = c.at(-1);
        if (p && t.x - p.f < 3) { p.s += (t.x - p.f > 1 ? ' ' : '') + t.s; p.f = t.f; } else c.push({ ...t });
      }
      todas.push({ p: i, y: l.y, c: c.map(q => ({ x: q.x, s: q.s.replace(/\s+/g, ' ').trim() })) });
    }
  }
  return todas;
}
const texto = l => l.c.map(c => c.s).join(' ');
const tramo = (L, desde, hasta) => {
  const a = L.findIndex(l => desde.test(texto(l)));
  if (a < 0) return [];
  const b = L.findIndex((l, i) => i > a && hasta.test(texto(l)));
  return L.slice(a, b < 0 ? undefined : b);
};
const moda = v => { const m = new Map(); for (const x of v) { const k = Math.round(x); m.set(k, (m.get(k) || 0) + 1); } return [...m].sort((a, b) => b[1] - a[1])[0]?.[0]; };
// Celda de una columna. Si el nombre ocupa dos líneas, la fila no tiene texto propio: se juntan la de arriba y la de abajo.
const celda = (T, f, x) => {
  const enX = l => l.c.filter(c => Math.abs(c.x - x) < 4).map(c => c.s);
  const propia = enX(f);
  return (propia.length ? propia : T.filter(l => l.p === f.p && Math.abs(l.y - f.y) < 9 && !/^\d+$/.test(l.c[0].s)).flatMap(enX)).join(' ');
};
const filas = T => T.filter(l => l.c.length > 3 && /^\d+$/.test(l.c[0].s) && prov(l.c[1].s));

const COLUMNAS = ['Nro. de eventos', 'Personas fallecida', 'Personas heridas', 'Personas extraviadas', 'Personas impactadas', 'Personas afectadas', 'Personas damnificadas', 'Familias afectadas', 'Familias damnificadas', 'Viviendas afectadas', 'Viviendas destruidas'];

export function interpretar(L) {
  const todo = L.map(texto).join('\n');
  const n = +todo.match(/SitRep\s*(\d+)/)?.[1], f = todo.match(/hasta el\s*(\d\d)\/(\d\d)\/(\d{4}),?\s*(\d\d):(\d\d)/);
  if (!n || !f) throw Error('No encuentro el número o la fecha del informe');
  const corte = `${f[3]}-${f[2]}-${f[1]}T${f[4]}:${f[5]}:00-05:00`;

  // 4. Cifras por provincia
  const T = tramo(L, /^4\. Detalle de afectaciones por provincias/, /Recurrencia de eventos/);
  const cabeceras = T.slice(0, T.findIndex(l => prov(l.c[1]?.s || ''))).map(l => texto(l).replace(/\s/g, ''));
  const cab = cabeceras.find(t => t.includes('Personasimpactadas') && t.includes('Viviendasdestruidas')) || '';
  // Un título puede venir partido ("Per" en la cabecera y "sonas fallecidas" en otra línea): vale si el resto está en una línea suelta
  const sueltas = cabeceras.filter(t => t !== cab);
  let pos = 0;
  for (const c of COLUMNAS.map(c => c.replace(/\s/g, ''))) {
    let p = cab.indexOf(c, pos), k = c.length;
    while (p !== pos && --k >= 3) if (cab.startsWith(c.slice(0, k), pos) && sueltas.some(t => t.startsWith(c.slice(k)))) p = pos;
    if (p < 0) throw Error('Cambió la columna ' + c);
    pos = p + Math.min(k < 3 ? c.length : k, c.length);
    if (cab[pos] === 's') pos++; // "fallecidas"
  }
  const leeFila = l => {
    const v = l.c.slice(2).map(c => num(c.s));
    if (v.length !== 23 || v.some(Number.isNaN)) throw Error('Fila ilegible: ' + texto(l));
    if (v[4] !== v[5] + v[6]) throw Error('No cuadran las personas: ' + texto(l));
    return { ev: v[0], fa: v[1], per: v[4], viv: v[9], des: v[10] };
  };
  const provincias = filas(T).map(l => ({ n: prov(l.c[1].s), ...leeFila(l) })).sort((a, b) => b.per - a.per);
  if (provincias.length !== 24 || new Set(provincias.map(p => p.n)).size !== 24) throw Error('No están las 24 provincias');
  const lt = T.find(l => /^Total general$/i.test(l.c[1]?.s || ''));
  if (!lt) throw Error('No encuentro la fila del total');
  const total = leeFila(lt);
  for (const k in total) if (suma(provincias, p => p[k]) !== total[k]) throw Error('Las provincias no suman el total de ' + k);

  // Ríos: solo si están todos los que anuncia el título
  const rios = (desde, hasta) => {
    const R = tramo(L, desde, hasta), F = filas(R).filter(l => /^\d{4}-\d\d-\d\d$/.test(l.c.at(-1).s)), k = +R[0]?.c[0].s.match(/^\d+/)?.[0];
    if (!k || F.length !== k) return null;
    const xc = moda(F.map(l => l.c[2].x)), xr = moda(F.map(l => l.c.at(-2).x));
    const r = F.map(l => ({ p: prov(l.c[1].s), c: nombre(celda(R, l, xc)), r: limpio(celda(R, l, xr)) }));
    return r.every(x => x.c && x.r) ? r : null;
  };
  const desbordados = rios(/^\d+ CUERPOS HÍDRICOS DESBORDADOS/, /^\d+ CUERPOS HÍDRICOS CON TENDENCIA|^3\. ?Eventos/);
  const subiendo = rios(/^\d+ CUERPOS HÍDRICOS CON TENDENCIA/, /^Fuente:/);

  // Por cantón: fallecidos y personas en albergues
  const cantones = {}, en = (p, c) => {
    const o = cantones[p] ??= {}, igual = Object.keys(o).find(k => clave(k) === clave(c));
    return o[igual || c] ??= {};
  };
  const F = tramo(L, /^4\.5\.? ?Personas Fallecidas/, /^5\. |^5\.1/), ff = filas(F).filter(l => /^\d{4}-\d\d-\d\d$/.test(l.c.at(-1).s));
  const xf = moda(ff.map(l => l.c[2].x)), fall = ff.map(l => ({ p: prov(l.c[1].s), c: nombre(celda(F, l, xf)), k: num(l.c.at(-2).s) }));
  for (const p of provincias) {
    const l = fall.filter(x => x.p === p.n);
    if (l.every(x => x.c) && suma(l, x => x.k) === p.fa) for (const x of l) en(p.n, x.c).fa = (en(p.n, x.c).fa || 0) + x.k;
  }
  const A = tramo(L, /^5\.1\.? ?Alojamientos Temporales Abiertos/, /^5\.2/), fa = filas(A).filter(l => /^\d{4}-\d\d-\d\d$/.test(l.c.at(-3).s));
  const xa = moda(fa.map(l => l.c[2].x)), alb = fa.map(l => ({ p: prov(l.c[1].s), c: nombre(celda(A, l, xa)), k: num(l.c.at(-1).s) }));
  const ta = A.find(l => l.c[0].s === '-' && l.c.length === 3);
  const albOk = !!ta && alb.length > 0 && alb.every(x => x.c) && suma(alb, x => x.k) === num(ta.c[2].s);
  if (albOk) for (const x of alb) en(x.p, x.c).alb = (en(x.p, x.c).alb || 0) + x.k;
  return { n, corte, total, provincias, desbordados, subiendo, cantones, avisos: [!desbordados && 'ríos desbordados', !subiendo && 'ríos que suben', !albOk && 'albergues', suma(Object.values(cantones).flatMap(o => Object.values(o)), x => x.fa || 0) !== total.fa && 'fallecidos por cantón'].filter(Boolean) };
}

// Escribe datos.js
export function datosJs(d, url) {
  const j = o => JSON.stringify(o, null, 1);
  return `// Lo escribe solo actualizador/actualizar.mjs a partir del informe de la SNGR. No cambiar a mano.
const CORTE = ${JSON.stringify(d.corte)};
const INFORME = ${JSON.stringify({ n: d.n, url, total: d.total })};
// provincia, eventos, personas impactadas, fallecidas, viviendas afectadas, viviendas destruidas
const FILAS = [
${d.provincias.map(p => '  ' + JSON.stringify([p.n, p.ev, p.per, p.fa, p.viv, p.des])).join(',\n')}
];
// Ríos {p: provincia, c: cantón, r: río}; null si no se pudieron leer completos
const DESBORDADOS = ${j(d.desbordados)};
const SUBIENDO = ${j(d.subiendo)};
// fa = fallecidas, alb = personas en albergues
const CANTONES = ${j(d.cantones)};
`;
}
