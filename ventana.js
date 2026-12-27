// Ventana de provincia: cifras, lugares afectados y, al tocar un lugar, sus datos y videos.
{
const $ = i => document.getElementById(i), f = n => String(n).replace(/\B(?=(\d{3})+$)/g, '.');
const D = $('ventana'), C = $('contenido'), { P, NIV } = APP;
const fecha = s => { const [a, m, d] = s.split('-'); return `${+d} de ${['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'][m - 1]} de ${a}`; };
const pl = (n, a, b) => `${f(n)} ${n === 1 ? a : b}`;
const cifra = (n, t) => `<div><dt>${t}</dt><dd>${f(n)}</dd></div>`;
const { clave, rios } = APP;
// Une los lugares escritos a mano con los cantones que nombra el último informe.
const LUG = {};
for (const { n } of P) {
  const K = {}, pon = (c, d) => Object.assign(K[clave(c)] ??= { n: APP.canton(c) }, d);
  for (const [c, d] of Object.entries(CANTONES[n] || {})) pon(c, d);
  for (const r of (DESBORDADOS || []).filter(r => r.p === n)) pon(r.c, { rio: rios(DESBORDADOS.filter(x => x.p === n && x.c === r.c)) });
  const L = (LUGARES[n] || []).map(l => { const k = clave(l.c || l.n), d = l.g !== G && K[k]; if (d) delete K[k]; return { ...d, ...l }; });
  LUG[n] = [...L, ...Object.values(K).map(k => ({ ...k, d: [], ...(L[0]?.g && { g: OTROS }) }))];
}
const enGithub = location.hostname.endsWith('github.io');
let prov = null;
const resumen = l => [l.fa && pl(l.fa, 'fallecida', 'fallecidas'), l.v && pl(l.v.length, 'video', 'videos')].filter(Boolean).join(', ') || 'Ver datos';
function pon(html, foco) { C.innerHTML = html; D.scrollTop = 0; if (!D.open) { D.showModal(); document.documentElement.style.overflow = 'hidden'; } (foco ? $(foco) : $('titulo')).focus({ preventScroll: true }); }
function provincia(n, volver) {
  prov = n;
  const p = P.find(x => x.n === n), L = LUG[n], r = APP.porCanton(DESBORDADOS, n), grupos = [...new Set(L.map(l => l.g || ''))];
  $('atras').hidden = true;
  pon(`<h2 id="titulo" tabindex="-1">${n}</h2><div class="nivel" style="--c:${NIV[p.k].c}"><i></i>${NIV[p.k].t}</div>
  <dl class="cif">${cifra(p.per, 'Personas afectadas')}${cifra(p.fa, 'Personas fallecidas')}${cifra(p.viv, 'Viviendas afectadas')}${cifra(p.des, 'Viviendas destruidas')}${cifra(p.ev, 'Emergencias por lluvias')}</dl>
  <p class="nota">Fuente: <a href="${INFORME.url}">Gestión de Riesgos, informe n.º ${INFORME.n}</a>. Última actualización de datos: ${APP.cuando()}.</p>
  ${r.length ? `<p class="ult"><strong>Ríos desbordados:</strong> ${r.join('; ')}.</p>` : ''}
  <h3>Lugares afectados</h3>${L.length ? `<p class="nota">Toca un lugar para ver sus datos y videos.</p>` + grupos.map(g => `${g ? `<h4>${g}</h4>` : ''}<div class="lug">${L.map((l, i) => (l.g || '') === g ? `<button id="l${i}" data-i="${i}"><b>${l.n}</b><small>${resumen(l)}</small></button>` : '').join('')}</div>`).join('') + `<p class="nota">Son los lugares que nombran el informe oficial y la prensa. Puede haber más.</p>`
    : `<p>El informe oficial no detalla qué lugares de ${n} están afectados.</p>`}`, volver);
}
function lugar(i) {
  const l = LUG[prov][i], q = `inundación ${l.b || l.n} ${l.g === 'Sectores de Guayaquil' ? 'Guayaquil' : prov} Ecuador diciembre 2026`;
  const fu = k => k === 'N' ? `<a href="${INFORME.url}">Gestión de Riesgos, informe n.º ${INFORME.n}</a>` : k === 'Y' ? 'Según el video de abajo' : `<a href="${FUENTES[k][1]}">${FUENTES[k][0]}</a>`;
  const datos = (l.fa || l.alb ? `<dl class="cif">${l.fa ? cifra(l.fa, 'Personas fallecidas desde el 29 de agosto') : ''}${l.alb ? cifra(l.alb, 'Personas en albergues') : ''}</dl><p class="nota">${fu('N')}</p>` : '') + (l.rio ? `<p><strong>Ríos desbordados:</strong> ${l.rio}.<small class="nota" style="display:block">${fu('N')}</small></p>` : '') + (l.d.length ? `<ul class="dat">${l.d.map(([t, k]) => `<li>${t}<small>${fu(k)}</small></li>`).join('')}</ul>` : '');
  $('atras').hidden = false; $('atras').textContent = `← ${prov}`; $('atras').onclick = () => provincia(prov, 'l' + i);
  pon(`<h2 id="titulo" tabindex="-1">${l.n}</h2>${datos}<h3>Videos</h3>
  ${l.v ? `<div id="visor"></div><div class="vid">${[...l.v].sort((a, b) => VIDEOS[b][2].localeCompare(VIDEOS[a][2])).map(id => { const [t, c, d] = VIDEOS[id]; return `<a data-v="${id}" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener"><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="24"/><path d="M19 14.5v19l16-9.5z"/></svg><span><b>${t}</b><small>${c}, ${fecha(d)}</small></span></a>`; }).join('')}</div><p class="nota">${enGithub ? 'Se ven aquí mismo. Si uno no carga, ábrelo en YouTube con el enlace que sale debajo.' : 'Se abren en YouTube.'} Algunos muestran también otros lugares.</p>` : `<p>Todavía no encontramos un video reciente de ${l.n}.</p>`}
  <a class="mas" href="https://www.youtube.com/results?search_query=${encodeURIComponent(q)}" target="_blank" rel="noopener">Buscar más en YouTube</a><p class="nota">Fíjate en la fecha: la búsqueda también muestra videos de otros años.</p>`);
}
C.addEventListener('click', e => { const b = e.target.closest('button[data-i]'); if (b) return lugar(+b.dataset.i);
  const a = enGithub && e.target.closest('a[data-v]');
  if (!a || e.ctrlKey || e.metaKey) return;
  e.preventDefault();
  $('visor').innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${a.dataset.v}?autoplay=1" title="${VIDEOS[a.dataset.v][0]}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe><a class="mas" href="${a.href}" target="_blank" rel="noopener">Abrir en YouTube</a>`;
  $('visor').scrollIntoView({ block: 'center' });
});
$('cerrar').onclick = () => D.close();
D.addEventListener('click', e => { if (e.target === D) D.close(); });
D.addEventListener('close', () => { C.innerHTML = ''; document.documentElement.style.overflow = ''; });
APP.abrir = n => provincia(n);
}
