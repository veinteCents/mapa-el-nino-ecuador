// Mapa 3D: relieve real, provincias teñidas por nivel y un punto por provincia.
const $ = i => document.getElementById(i);
const fallo = () => { $('espera').textContent = 'Este dispositivo no pudo abrir el mapa en 3D. Las cifras de cada provincia están en la lista de más abajo.'; $('espera').hidden = false; };
try {
  const T = await import('./three.module.min.js');
  const lienzo = $('lienzo'), caja = $('mapa'), { P, NIV, ver } = APP;
  const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const R = new T.WebGLRenderer({ canvas: lienzo, antialias: true, alpha: true });
  R.setPixelRatio(Math.min(devicePixelRatio, 2));
  const E = new T.Scene(), cam = new T.PerspectiveCamera(32, 1, .1, 100);
  E.add(new T.HemisphereLight(0xffffff, 0x8a7a6a, 1.5));
  const sol = new T.DirectionalLight(0xfff3dd, 2.6); sol.position.set(-5, 5, -3); E.add(sol);

  const ALT = .1 / 1000, BASE = -.16;
  const nivel = Object.fromEntries(P.map(p => [p.n, p]));
  // Cada bloque pasa de grados a unidades del mapa; Galápagos va acercado
  const bloques = [
    { g: GEO.cont, borde: GEO.borde, x: lo => lo + 78.6, z: la => -(la + 1.75), e: 1, es: n => n !== 'Galápagos' },
    { g: GEO.gal, borde: GEO.bordeG, x: lo => (lo + 90.45) * .85 - 3.35, z: la => -(la + .45) * .85 - 2.35, e: .85, es: n => n === 'Galápagos' }
  ];
  for (const b of bloques) {
    b.G = new T.Group(); E.add(b.G);
    const g = b.g, bin = atob(g.d), by = Uint8Array.from(bin, c => c.charCodeAt(0));
    b.h = new Uint16Array(by.buffer);
    const [x0, y0, x1, y1] = g.b;
    b.alt = (lo, la) => {
      const i = Math.max(0, Math.min(g.w - 1.001, (lo - x0) / (x1 - x0) * (g.w - 1))), j = Math.max(0, Math.min(g.h - 1.001, (y1 - la) / (y1 - y0) * (g.h - 1)));
      const a = i | 0, c = j | 0, u = i - a, v = j - c, H = b.h, w = g.w;
      return ((H[c * w + a] * (1 - u) + H[c * w + a + 1] * u) * (1 - v) + (H[(c + 1) * w + a] * (1 - u) + H[(c + 1) * w + a + 1] * u) * v) * ALT;
    };
    const geo = new T.PlaneGeometry(1, 1, g.w - 1, g.h - 1), p = geo.attributes.position;
    for (let j = 0, k = 0; j < g.h; j++) for (let i = 0; i < g.w; i++, k++)
      p.setXYZ(k, b.x(x0 + (x1 - x0) * i / (g.w - 1)), b.h[k] * ALT, b.z(y1 - (y1 - y0) * j / (g.h - 1)));
    geo.computeVertexNormals();
    // Dibujo del suelo: tono de altura + tinte del nivel + límites
    const e = 230, cv = document.createElement('canvas'); cv.width = (x1 - x0) * e; cv.height = (y1 - y0) * e;
    b.cv = cv; b.tex = new T.CanvasTexture(cv); b.tex.colorSpace = T.SRGBColorSpace; b.tex.anisotropy = 4;
    b.suelo = document.createElement('canvas'); b.suelo.width = g.w; b.suelo.height = g.h;
    const s = b.suelo.getContext('2d'), im = s.createImageData(g.w, g.h);
    for (let k = 0; k < b.h.length; k++) { const t = Math.min(1, b.h[k] / 4200); im.data.set([238 - 34 * t + (t > .93 ? 45 : 0), 229 - 52 * t + (t > .93 ? 70 : 0), 208 - 48 * t + (t > .93 ? 90 : 0), 255], k * 4); }
    s.putImageData(im, 0, 0);
    b.pinta = () => {
      const c = cv.getContext('2d'), X = lo => (lo - x0) * e, Y = la => (y1 - la) * e;
      c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.clearRect(0, 0, cv.width, cv.height);
      const via = r => { c.beginPath(); for (const a of r) { a.forEach(([lo, la], i) => i ? c.lineTo(X(lo), Y(la)) : c.moveTo(X(lo), Y(la))); c.closePath(); } };
      const lista = Object.entries(GEO.prov).filter(([n]) => b.es(n));
      c.fillStyle = c.strokeStyle = '#000'; c.lineWidth = 2;
      for (const [, q] of lista) { via(q.r); c.fill(); c.stroke(); }
      c.globalCompositeOperation = 'source-atop'; c.drawImage(b.suelo, 0, 0, cv.width, cv.height);
      for (const [n, q] of lista) { const v = nivel[n]; if (!ver[v.k]) continue; via(q.r); c.globalAlpha = n === APP.sel ? .8 : .36; c.fillStyle = NIV[v.k].c; c.fill(); }
      c.globalAlpha = 1; c.strokeStyle = '#fff'; c.lineWidth = 4;
      for (const [, q] of lista) { via(q.r); c.stroke(); }
      if (APP.sel && b.es(APP.sel)) { via(GEO.prov[APP.sel].r); c.strokeStyle = '#10242d'; c.lineWidth = 9; c.stroke(); }
      b.tex.needsUpdate = true;
    };
    b.pinta();
    b.malla = new T.Mesh(geo, new T.MeshStandardMaterial({ map: b.tex, alphaTest: .5, roughness: 1 })); b.G.add(b.malla);
    // Pared del borde, para que el país se vea como una maqueta
    const v = [];
    for (const [a, c, d, f] of b.borde) {
      const A = [b.x(a), b.alt(a, c), b.z(c)], B = [b.x(d), b.alt(d, f), b.z(f)];
      v.push(...A, A[0], BASE, A[2], ...B, ...B, A[0], BASE, A[2], B[0], BASE, B[2]);
    }
    const w = new T.BufferGeometry(); w.setAttribute('position', new T.Float32BufferAttribute(v, 3)); w.computeVertexNormals();
    b.G.add(new T.Mesh(w, new T.MeshStandardMaterial({ color: 0xb59c78, side: T.DoubleSide, roughness: 1 })));
  }

  // Puntos: más altos y grandes cuanto más grave, para no depender solo del color
  const alto = [.62, .42, .26], radio = [.135, .11, .09];
  const pines = P.map(p => {
    const b = bloques.find(x => x.es(p.n)), [lo, la] = GEO.prov[p.n].c, G = new T.Group();
    G.position.set(b.x(lo), b.alt(lo, la), b.z(la));
    const palo = new T.Mesh(new T.CylinderGeometry(.018, .018, alto[p.k], 8), new T.MeshStandardMaterial({ color: 0x10242d }));
    palo.position.y = alto[p.k] / 2;
    const bola = new T.Mesh(new T.SphereGeometry(radio[p.k], 24, 16), new T.MeshStandardMaterial({ color: NIV[p.k].c, emissive: NIV[p.k].c, emissiveIntensity: .35, roughness: .35 }));
    bola.position.y = alto[p.k] + radio[p.k] * .6;
    G.add(palo, bola); b.G.add(G);
    const t = document.createElement('button'); t.textContent = p.n; t.style.setProperty('--c', NIV[p.k].c); t.onclick = () => APP.elegir(p.n); $('nombres').append(t);
    const l = document.createElementNS('http://www.w3.org/2000/svg', 'line'); $('guias').append(l);
    return { p, G, t, l, y: alto[p.k] + radio[p.k] * .6, v: new T.Vector3() };
  });

  let giro = -.12, zoom = 1, W = 0, H = 0, ini = 0, pend = false, arriba = 0;
  // En el celular, Galápagos va abajo a la izquierda para que el país ocupe todo el ancho
  const VISTA = { ancha: { x: -.35, z: .1, w: 4.02, h: 3.68, inc: .95, gal: [0, 0] }, alta: { x: .5, z: .6, w: 3.12, h: 4.8, inc: 1.2, gal: [1.75, 5.85] } };
  let C0 = VISTA.ancha; const centro = { x: C0.x, z: C0.z };
  function vista() {
    const v = W / H < .9 ? VISTA.alta : VISTA.ancha; if (v === C0) return;
    C0 = v; zoom = 1; giro = -.12; centro.x = v.x; centro.z = v.z; bloques[1].G.position.set(v.gal[0], 0, v.gal[1]); E.updateMatrixWorld(true);
  }
  let botones = [0, 0, 0, 0];
  const pide = () => { if (!pend) { pend = true; requestAnimationFrame(pinta); } };
  function camara() {
    const inc = C0.inc, tan = Math.tan(16 * Math.PI / 180), d = Math.max(C0.w / tan / (W / H), C0.h / tan) / zoom;
    cam.position.set(centro.x + Math.sin(giro) * Math.cos(inc) * d, Math.sin(inc) * d, centro.z + Math.cos(giro) * Math.cos(inc) * d);
    cam.lookAt(centro.x, 0, centro.z); cam.updateMatrixWorld();
  }

  // Nombres: cada uno busca el hueco libre más cercano a su punto. Si queda lejos, una línea los une.
  const ANG = Array.from({ length: 16 }, (_, i) => [Math.cos(i * Math.PI / 8), Math.sin(i * Math.PI / 8)]);
  const LEJOS = [0, 8, 18, 30, 44, 60, 78, 98, 120, 145, 172, 200];
  const caja4 = (q, o) => [q.sx + o[0], q.sy + o[1], q.sx + o[0] + q.w, q.sy + o[1] + q.h];
  const choca = (a, b, m = 2) => a[0] < b[2] + m && a[2] > b[0] - m && a[1] < b[3] + m && a[3] > b[1] - m;
  const cruza = (a, b, c, d) => { const s = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]); return s(a, b, c) * s(a, b, d) < 0 && s(c, d, a) * s(c, d, b) < 0; };
  const punta = (q, r) => [Math.max(r[0], Math.min(r[2], q.sx)), Math.max(r[1], Math.min(r[3], q.sy))];
  const enLinea = (a, b, r) => r[0] < a[0] && a[0] < r[2] && r[1] < a[1] && a[1] < r[3] || cruza(a, b, [r[0], r[1]], [r[2], r[3]]) || cruza(a, b, [r[2], r[1]], [r[0], r[3]]);
  // Costo de poner un nombre ahí; Infinity si no cabe
  function costo(q, o, hechos, vivos) {
    const r = caja4(q, o);
    if (r[0] < 4 || r[1] < arriba || r[2] > W - 4 || r[3] > H - 4 || choca(r, botones, 4)) return Infinity;
    for (const v of vivos) if (choca(r, [v.sx - 8, v.sy - 8, v.sx + 8, v.sy + 8], 1)) return Infinity;
    const p = punta(q, r), a = [q.sx, q.sy], l = Math.hypot(p[0] - a[0], p[1] - a[1]); let c = l + l * l / 60;
    for (const h of hechos) {
      if (h === q) continue;
      const rh = caja4(h, h.o);
      if (choca(r, rh)) return Infinity;
      const b = [h.sx, h.sy], ph = punta(h, rh);
      if (enLinea(a, p, rh) || enLinea(b, ph, r)) c += 300;
      if (cruza(a, p, b, ph)) c += 300;
    }
    for (const v of vivos) if (v !== q) { // la línea no debe pasar por otro punto
      const dx = p[0] - a[0], dy = p[1] - a[1], t = Math.max(0, Math.min(1, ((v.sx - a[0]) * dx + (v.sy - a[1]) * dy) / (dx * dx + dy * dy || 1)));
      if (Math.hypot(a[0] + dx * t - v.sx, a[1] + dy * t - v.sy) < 9) c += 200;
    }
    return c;
  }
  function busca(q, hechos, vivos) {
    let m = Infinity, mejor = null;
    for (const d of LEJOS) {
      if (d > m) break;
      for (const [x, y] of ANG) {
        const o = [x * (11 + d + q.w / 2) - q.w / 2, y * (11 + d + q.h / 2) - q.h / 2], c = costo(q, o, hechos, vivos);
        if (c < m) { m = c; mejor = o; }
      }
    }
    return [mejor, m];
  }
  let semilla = 7; const azar = () => (semilla = semilla * 16807 % 2147483647) / 2147483647;
  function reparte(vivos) {
    const cerca = q => vivos.filter(v => Math.hypot(v.sx - q.sx, v.sy - q.sy) < 60).length;
    let orden = [...vivos].sort((a, b) => cerca(b) - cerca(a)), min = Infinity, sol;
    const t0 = performance.now();
    for (let k = 0; k < 24 && (k < 8 || performance.now() - t0 < 160); k++) {
      const hechos = [];
      for (const q of orden) { q.o = busca(q, hechos, vivos)[0]; if (q.o) hechos.push(q); }
      // Recoloca cada nombre sabiendo dónde quedaron los demás
      let total = Infinity;
      for (let v = 0; v < 6; v++) {
        let t = 0;
        for (const q of orden) { const [o, c] = busca(q, vivos.filter(x => x !== q && x.o), vivos); q.o = o; t += o ? c : 5000; }
        if (t < min) { min = t; sol = vivos.map(q => q.o); }
        if (t > total - 1) break;
        total = t;
      }
      orden = [...vivos].sort((a, b) => cerca(b) + azar() * 6 - cerca(a) - azar() * 6);
    }
    vivos.forEach((q, i) => q.o = sol[i]);
  }
  function nombres() {
    arriba = $('pista').offsetHeight + 14; const c = document.querySelector('.ctl'); botones = [c.offsetLeft, c.offsetTop, c.offsetLeft + c.offsetWidth, c.offsetTop + c.offsetHeight];
    const vivos = [];
    for (const q of pines) {
      q.w ||= q.t.offsetWidth; q.h ||= q.t.offsetHeight;
      q.G.parent.localToWorld(q.v.copy(q.G.position)); q.v.y += q.y; q.v.project(cam); q.sx = (q.v.x + 1) / 2 * W; q.sy = (1 - q.v.y) / 2 * H;
      q.dentro = ver[q.p.k] && q.sx > 6 && q.sx < W - 6 && q.sy > arriba - 6 && q.sy < H - 6 && !(q.sx > botones[0] && q.sy > botones[1]);
      if (q.dentro) vivos.push(q); else q.o = null;
    }
    // Al mover el mapa, cada nombre sigue pegado a su punto mientras quepa
    let mal = 0;
    for (const q of vivos) if (!q.o || costo(q, q.o, vivos.filter(v => v.o), vivos) === Infinity) { q.o = null; q.o = busca(q, vivos.filter(v => v.o), vivos)[0]; if (!q.o) mal++; }
    if (mal || nuevo) { reparte(vivos); nuevo = false; }
    for (const q of pines) {
      const si = q.on && q.o; q.t.style.visibility = si ? 'visible' : 'hidden'; q.t.setAttribute('aria-pressed', q.p.n === APP.sel);
      let guia = false;
      if (si) {
        const r = caja4(q, q.o), [x, y] = punta(q, r);
        q.t.style.transform = `translate(${r[0]}px,${r[1]}px)`;
        if (guia = Math.hypot(x - q.sx, y - q.sy) > 15) for (const [k, v] of Object.entries({ x1: q.sx, y1: q.sy, x2: x, y2: y })) q.l.setAttribute(k, v);
      }
      q.l.style.display = guia ? '' : 'none';
    }
  }
  let nuevo = true;
  function pinta(ahora) {
    pend = false; if (!W) return;
    camara();
    if (!ini) ini = ahora;
    let mueve = false;
    for (const q of pines) {
      // Aparecen por orden: rojos, naranjas y verdes
      const t = quieto ? 1 : Math.max(0, Math.min(1, (ahora - ini - 500 - q.p.k * 650) / 600));
      if (t < 1) mueve = true;
      const on = ver[q.p.k] && t > 0; q.G.visible = on; q.on = on && t === 1;
      q.G.scale.setScalar((q.p.n === APP.sel ? 1.3 : 1) * Math.max(.001, 1 - (1 - t) ** 3));
    }
    nombres();
    R.render(E, cam);
    if (mueve) pide();
  }
  APP.cambio = () => { bloques.forEach(b => b.pinta()); nuevo = true; pide(); };
  const medir = new ResizeObserver(() => { W = caja.clientWidth; H = caja.clientHeight; R.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); vista(); pines.forEach(q => q.w = q.h = 0); nuevo = true; pide(); });
  medir.observe(caja);
  document.fonts?.ready.then(() => { pines.forEach(q => q.w = q.h = 0); nuevo = true; pide(); });

  // Tocar el suelo de una provincia también la abre
  const rayo = new T.Raycaster();
  function provinciaEn(x, y) {
    rayo.setFromCamera(new T.Vector2(x / W * 2 - 1, 1 - y / H * 2), cam);
    for (const b of bloques) for (const t of rayo.intersectObject(b.malla)) {
      const [x0, y0, x1, y1] = b.g.b, lo = x0 + t.uv.x * (x1 - x0), la = y0 + t.uv.y * (y1 - y0);
      for (const [n, q] of Object.entries(GEO.prov)) if (b.es(n) && q.r.some(a => {
        let d = false;
        for (let i = 0, j = a.length - 1; i < a.length; j = i++) if ((a[i][1] > la) !== (a[j][1] > la) && lo < (a[j][0] - a[i][0]) * (la - a[i][1]) / (a[j][1] - a[i][1]) + a[i][0]) d = !d;
        return d;
      })) return n;
    }
    return null;
  }

  // Punto del mapa que está debajo de un punto de la pantalla
  const plano = new T.Plane(new T.Vector3(0, 1, 0), 0);
  const suelo = (x, y) => { camara(); rayo.setFromCamera(new T.Vector2(x / W * 2 - 1, 1 - y / H * 2), cam); return rayo.ray.intersectPlane(plano, new T.Vector3()); };
  const corre = (p, x, y) => { // deja el punto p debajo del dedo
    const q = suelo(x, y); if (!p || !q) return;
    centro.x = Math.max(-3.4, Math.min(3, centro.x + p.x - q.x)); centro.z = Math.max(-2.9, Math.min(4.2, centro.z + p.z - q.z));
  };
  function acerca(nz, x = W / 2, y = H / 2) {
    const p = suelo(x, y); zoom = Math.max(1, Math.min(5, nz)); corre(p, x, y);
    if (zoom < 1.02) { zoom = 1; centro.x = C0.x; centro.z = C0.z; }
    caja.style.setProperty('--toque', zoom > 1 ? 'none' : 'pan-y'); pide();
  }
  const aqui = e => { const r = caja.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };

  // Un dedo: gira el mapa; si está acercado, lo mueve. Dos dedos: acercan y mueven.
  // En el celular el giro tiene tope, para que ninguna provincia se salga de la pantalla
  const gira = g => { giro = C0 === VISTA.alta ? Math.max(-.34, Math.min(.3, g)) : g; pide(); };
  let ag = null, dos = null;
  caja.addEventListener('pointerdown', e => { if (dos || !e.isPrimary || e.target.closest('.ctl')) return; const [x, y] = aqui(e); ag = { x, y, g: giro, m: false, p: zoom > 1 ? suelo(x, y) : null }; });
  caja.addEventListener('pointermove', e => {
    if (!ag || dos || !e.isPrimary) return;
    const [x, y] = aqui(e);
    if (Math.abs(x - ag.x) > 6 || ag.p && Math.abs(y - ag.y) > 6) { if (!ag.m) caja.setPointerCapture(e.pointerId); ag.m = true; }
    if (ag.m) { if (ag.p) corre(ag.p, x, y); else gira(ag.g - (x - ag.x) * .007); pide(); }
  });
  caja.addEventListener('pointerup', e => {
    if (ag && !ag.m && !dos && e.isPrimary && e.target === lienzo) {
      const [x, y] = aqui(e);
      const c = pines.filter(q => q.on).map(q => [Math.hypot(q.sx - x, q.sy - y), q]).sort((a, b) => a[0] - b[0])[0];
      const n = c && c[0] < 24 ? c[1].p.n : provinciaEn(x, y);
      if (n) APP.elegir(n);
    }
    ag = null;
  });
  caja.addEventListener('pointercancel', () => ag = null);
  const par = e => { const [a, b] = e.touches, [x, y] = aqui(a), [u, v] = aqui(b); return { d: Math.max(20, Math.hypot(x - u, y - v)), x: (x + u) / 2, y: (y + v) / 2 }; };
  // En la caja entera, para que sirva aunque un dedo caiga sobre un nombre
  caja.addEventListener('touchstart', e => { if (e.touches.length === 2) { e.preventDefault(); ag = null; const t = par(e); dos = { d: t.d, z: zoom, p: suelo(t.x, t.y) }; } }, { passive: false });
  caja.addEventListener('touchmove', e => {
    if (!dos || e.touches.length < 2) return;
    e.preventDefault(); const t = par(e);
    zoom = Math.max(1, Math.min(5, dos.z * t.d / dos.d)); corre(dos.p, t.x, t.y); pide();
  }, { passive: false });
  const fin = e => { if (dos && e.touches.length < 2) { dos = null; ag = null; acerca(zoom); } };
  caja.addEventListener('touchend', fin); caja.addEventListener('touchcancel', fin);
  for (const t of ['gesturestart', 'gesturechange']) caja.addEventListener(t, e => e.preventDefault(), { passive: false }); // Safari
  caja.addEventListener('wheel', e => { if (e.ctrlKey) { e.preventDefault(); acerca(zoom * Math.exp(-e.deltaY * .01), ...aqui(e)); } }, { passive: false });
  $('mas').onclick = () => acerca(zoom * 1.4); $('menos').onclick = () => acerca(zoom / 1.4);
  $('izq').onclick = () => gira(giro - .35); $('der').onclick = () => gira(giro + .35);
  $('espera').hidden = true; $('espera').style.display = 'none';
} catch (e) { console.error(e); fallo(); }
