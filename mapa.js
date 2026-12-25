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
    b.malla = new T.Mesh(geo, new T.MeshStandardMaterial({ map: b.tex, alphaTest: .5, roughness: 1 })); E.add(b.malla);
    // Pared del borde, para que el país se vea como una maqueta
    const v = [];
    for (const [a, c, d, f] of b.borde) {
      const A = [b.x(a), b.alt(a, c), b.z(c)], B = [b.x(d), b.alt(d, f), b.z(f)];
      v.push(...A, A[0], BASE, A[2], ...B, ...B, A[0], BASE, A[2], B[0], BASE, B[2]);
    }
    const w = new T.BufferGeometry(); w.setAttribute('position', new T.Float32BufferAttribute(v, 3)); w.computeVertexNormals();
    E.add(new T.Mesh(w, new T.MeshStandardMaterial({ color: 0xb59c78, side: T.DoubleSide, roughness: 1 })));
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
    G.add(palo, bola); E.add(G);
    const t = document.createElement('button'); t.textContent = p.n; t.onclick = () => APP.elegir(p.n); $('nombres').append(t);
    return { p, G, bola, t, v: new T.Vector3() };
  });

  let giro = -.12, zoom = 1, W = 0, H = 0, ini = 0, pend = false;
  const pide = () => { if (!pend) { pend = true; requestAnimationFrame(pinta); } };
  function pinta(ahora) {
    pend = false; if (!W) return;
    const an = W / H, d = Math.max(4.1 / Math.tan(16 * Math.PI / 180) / an, 3.75 / Math.tan(16 * Math.PI / 180)) / zoom * .98, inc = .95;
    const s = APP.sel && zoom > 1 ? pines.find(x => x.p.n === APP.sel).G.position : null, cx = s ? s.x : -.35, cz = s ? s.z : .1;
    cam.position.set(cx + Math.sin(giro) * Math.cos(inc) * d, Math.sin(inc) * d, cz + Math.cos(giro) * Math.cos(inc) * d);
    cam.lookAt(cx, 0, cz); cam.updateMatrixWorld();
    if (!ini) ini = ahora;
    let mueve = false;
    for (const q of pines) {
      // Aparecen por orden: rojos, naranjas y verdes
      const t = quieto ? 1 : Math.max(0, Math.min(1, (ahora - ini - 500 - q.p.k * 650) / 600));
      if (t < 1) mueve = true;
      const on = ver[q.p.k] && t > 0, g = 1 - (1 - t) ** 3; q.G.visible = on; q.on = on && t === 1;
      q.G.scale.setScalar((q.p.n === APP.sel ? 1.45 : 1) * Math.max(.001, g));
      q.bola.getWorldPosition(q.v); q.v.project(cam); q.sx = (q.v.x + 1) / 2 * W; q.sy = (1 - q.v.y) / 2 * H;
    }
    R.render(E, cam);
    // Nombres sin encimarse: primero el elegido y los más afectados
    const puestos = pines.filter(q => q.on).map(q => [q.sx - 9, q.sy - 9, q.sx + 9, q.sy + 9, q]);
    for (const q of [...pines].sort((a, b) => (b.p.n === APP.sel) - (a.p.n === APP.sel) || b.p.per - a.p.per)) {
      q.w ||= q.t.offsetWidth; q.h ||= q.t.offsetHeight; let ok = null;
      if (q.on) for (const tapa of [false, true]) { if (ok) break; for (let [x, y] of [[q.sx - q.w / 2, q.sy - q.h - 13], [q.sx + 14, q.sy - q.h / 2], [q.sx - q.w - 14, q.sy - q.h / 2], [q.sx - q.w + 8, q.sy - q.h - 13], [q.sx - q.w / 2, q.sy + 13], [q.sx - q.w - 8, q.sy + 9]]) {
        x = Math.max(5, Math.min(W - q.w - 5, x));
        const r = [x, y, x + q.w, y + q.h, q];
        if (x < 4 || y < $('pista').offsetHeight + 9 || r[2] > W - 4 || r[3] > H - 66 || puestos.some(o => !(tapa && o[4] && q.p.k < o[4].p.k) && r[0] < o[2] && r[2] > o[0] && r[1] < o[3] && r[3] > o[1])) continue;
        ok = r; break;
      } }
      q.t.style.visibility = ok ? 'visible' : 'hidden'; q.t.setAttribute('aria-pressed', q.p.n === APP.sel);
      if (ok) { q.t.style.transform = `translate(${ok[0]}px,${ok[1]}px)`; ok[4] = null; puestos.push(ok); }
    }
    if (mueve) pide();
  }
  APP.cambio = () => { bloques.forEach(b => b.pinta()); pide(); };
  const medir = new ResizeObserver(() => { W = caja.clientWidth; H = caja.clientHeight; R.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); pines.forEach(q => q.w = q.h = 0); pide(); });
  medir.observe(caja);
  document.fonts?.ready.then(() => { pines.forEach(q => q.w = q.h = 0); pide(); });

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

  let ag = null;
  lienzo.addEventListener('pointerdown', e => { ag = { x: e.clientX, y: e.clientY, g: giro, m: false }; lienzo.setPointerCapture(e.pointerId); });
  lienzo.addEventListener('pointermove', e => { if (!ag) return; if (Math.abs(e.clientX - ag.x) > 5) ag.m = true; if (ag.m) { giro = ag.g - (e.clientX - ag.x) * .007; pide(); } });
  lienzo.addEventListener('pointerup', e => {
    if (ag && !ag.m) {
      const r = lienzo.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      const c = pines.filter(q => q.on).map(q => [Math.hypot(q.sx - x, q.sy - y), q]).sort((a, b) => a[0] - b[0])[0];
      const n = c && c[0] < 28 ? c[1].p.n : provinciaEn(x, y);
      if (n) APP.elegir(n);
    }
    ag = null;
  });
  lienzo.addEventListener('pointercancel', () => ag = null);
  const z = k => { zoom = Math.max(.8, Math.min(3, zoom * k)); pide(); };
  $('mas').onclick = () => z(1.3); $('menos').onclick = () => z(1 / 1.3);
  $('izq').onclick = () => { giro -= .35; pide(); }; $('der').onclick = () => { giro += .35; pide(); };
  $('espera').hidden = true; $('espera').style.display = 'none';
} catch (e) { console.error(e); fallo(); }
