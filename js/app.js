{
/* One dot and one line. The dot is the i in "Wei" (and the first stroke of 方 inside 旋).
   Everything that moves on this page is that dot, or the line it stands on. */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), mix = (a, b, p) => a + (b - a) * p;
const smooth = p => p * p * (3 - 2 * p);
const NS = 'http://www.w3.org/2000/svg';
const el = (n, a, p) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); p && p.append(e); return e };
/* The ground colour of each language. The landscape is white laid over it, so changing one value recolours everything. */
const BG = { en: '#ffcf3f', zh: '#7fe0be', hant: '#a9b8ff', jp: '#ff9d8c' };
const still = matchMedia('(prefers-reduced-motion: reduce)');

const top_ = $('.hero'), stage = $('#stage'), ballEl = $('#ball'), eyes = $('#eyes');
let W = 0, H = 0, lang = 'en', now = performance.now(), idle = now;
let set = null, old = null;      // name currently on stage, and the one leaving during a switch
let mode = 'boot';               // boot | load | hop | rest | sweep | valley | case
let anchor = 'hero';
const slow = /[?&]slow\b/.test(location.search);                                    // open the site with ?slow to watch the loading animation
const ptr = { x: null, y: null };

/* ---------------------------------------------------------------- the name */
const gutter = () => clamp(W * .05, 20, 72);

function makeSet(l, hidden) {
  const cjk = l !== 'en', tall = W < 620 && NAME[l].tall, rows = tall || NAME[l].wide;
  const up = cjk ? .87 : .72, fl = cjk ? .098 : .012, lead = .93, m = gutter();
  const em = Math.min((W - 2 * m) / (Math.max(...rows.map(r => r.w)) / 1000), H * (tall ? .5 : cjk ? .42 : .47) / ((rows.length - 1) * lead + up + fl));
  const bottom = Math.round(H * (W < 620 ? .6 : .64)), k = em / 1000;
  const s = { l, em, up, rows: [], gl: [], g: el('g', {}, stage), home: null };
  rows.forEach((r, i) => {
    const y = bottom - (rows.length - 1 - i) * lead * em, base = y - fl * em, id = 'c' + l + i + Math.random().toString(36).slice(2, 7);
    el('rect', { x: 0, y: -H, width: W, height: H + y }, el('clipPath', { id }, s.g));
    const g = el('g', { 'clip-path': `url(#${id})` }, s.g), sw = W < 620 ? 3 : 4;
    s.rows.push({ y, line: el('line', { x1: 0, x2: W, y1: y + sw / 2, y2: y + sw / 2, 'stroke-width': sw }, s.g), sw });
    for (const c of r.g) {
      const sink = (up + fl) * em + 12;
      const o = { row: i, x: m + c.x * k, base, k, l: Math.floor(m + (c.x + c.l) * k), r: Math.ceil(m + (c.x + c.r) * k), sink, y: hidden ? sink : 0, v: 0, t: hidden ? sink : 0, at: 0 };
      o.el = el('path', { d: c.d }, g);
      o.el.addEventListener('pointerenter', () => { if (mode === 'rest' && !still.matches) o.v += 330 });
      o.top = tops(c.d, o);
      s.gl.push(o);
    }
    if (r.dot) s.home = { x: m + r.dot[0] * k, y: base + r.dot[1] * k, r: Math.max(9, r.dot[2] * k), row: i };
  });
  drawSet(s);
  return s;
}
/* topmost inked pixel of every column: the shape the dot can stand on */
const pad = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
function tops(d, o) {
  const w = o.r - o.l + 1, h = Math.ceil(o.k * 1100), out = new Float32Array(w).fill(1e9);
  pad.canvas.width = w; pad.canvas.height = h;
  pad.setTransform(o.k, 0, 0, o.k, o.x - o.l, o.k * 950);
  pad.fill(new Path2D(d));
  const a = pad.getImageData(0, 0, w, h).data;
  for (let x = 0; x < w; x++) for (let y = 0; y < h; y++) if (a[(y * w + x) * 4 + 3] > 110) { out[x] = o.base - o.k * 950 + y; break }
  return out;
}
function drawSet(s) { for (const o of s.gl) o.el.setAttribute('transform', `translate(${o.x.toFixed(1)} ${(o.base + o.y).toFixed(1)}) scale(${o.k.toFixed(5)})`) }
function moveSet(s, dt) {
  for (const o of s.gl) {
    if (o.at && now > o.at) { o.t = o.next; o.at = 0 }
    if (o.t > 0) { o.v = 0; o.y += (o.t - o.y) * Math.min(1, dt * 16) }        // sinking: quick, no bounce
    else { o.v += (-o.y * 260 - o.v * 17) * dt; o.y += o.v * dt }               // rising: a springy pop
  }
  drawSet(s);
}
const press = (x, row, v) => { for (const o of set.gl) if (o.row === row && x >= o.l - 4 && x <= o.r + 4) o.v += v };

/* ---------------------------------------------------------------- the dot */
const b = { x: 0, y: -80, r: 20, vx: 0, vy: 0, sq: 0, sv: 0, open: 0, want: 0, lx: 0, ly: 0, row: 0, blink: now + 3000, air: false, dy: 0, rot: 0 };
let hops = [], hop = null, fx = null;
const squash = v => { b.sv += v };
const go = list => { hops = list; hop = null; mode = 'hop' };

function stepHop() {
  if (!hop) {
    hop = hops.shift();
    if (!hop) { mode = 'rest'; return }
    Object.assign(hop, { x0: b.x, y0: b.y, r0: b.r, t0: now + (hop.wait || 0) });
  }
  const p = clamp((now - hop.t0) / hop.d, 0, 1), q = hop.fall ? p * p : p;
  b.x = mix(hop.x0, hop.x, p); b.y = mix(hop.y0, hop.y, q) - 4 * (hop.h || 0) * p * (1 - p);
  b.r = mix(hop.r0, hop.r ?? hop.r0, p);
  if (p === 1) { const h = hop; hop = null; if (h.soft !== true) squash(-7); h.done && h.done(); if (!hops.length && mode === 'hop') mode = 'rest' }
}
function drawBall(dt) {
  b.sv += (-b.sq * 420 - b.sv * 15) * dt; b.sq = clamp(b.sq + b.sv * dt, -.45, .45);
  const asleep = now - idle > 9000 && mode === 'rest';
  let o = asleep ? 0 : b.want;
  if (now > b.blink) { o = 0; if (now > b.blink + 110) b.blink = now + (Math.random() < .25 ? 160 : 2200 + Math.random() * 2600) }
  b.open += (o - b.open) * Math.min(1, dt * 26);
  let lx = 0, ly = 0;
  if (mode === 'load') { lx = 1; ly = clamp(b.vy / 900, -.8, .8) }
  else if (mode === 'sweep') lx = 1;
  else if (ptr.x !== null) { const dx = ptr.x - b.x, dy = ptr.y + scrollY - b.y, d = Math.hypot(dx, dy) || 1, m = Math.min(1, d / 160); lx = dx / d * m; ly = dy / d * m }
  b.lx += (lx - b.lx) * Math.min(1, dt * 12); b.ly += (ly - b.ly) * Math.min(1, dt * 12);
  eyes.setAttribute('transform', `rotate(${b.rot} 50 50) translate(${b.lx * 13} ${b.ly * 13 + 48}) scale(1 ${Math.max(.001, b.open)}) translate(0 -48)`);
  const r = b.r, sy = 1 + b.sq, sx = 1 - b.sq * .8;
  ballEl.style.transform = `translate(${b.x}px,${b.y + b.dy + b.r * (1 - sy)}px) scale(${r / 50 * sx},${r / 50 * sy})`;
}

/* two small hops on the spot, when the language changes further down the page */
function hopInPlace() {
  if (mode !== 'rest' || still.matches) return;
  idle = now; fx = { t0: now, d: 900, f: p => { const q = p < .62 ? p / .62 : (p - .62) / .38; b.dy = -(p < .62 ? 150 : 46) * 4 * q * (1 - q) } };
}

/* ---------------------------------------------------------------- where the dot belongs */
const box = e => { const r = e.getBoundingClientRect(); return { x: r.left, y: r.top + scrollY, w: r.width, h: r.height } };
const ANCHORS = {
  hero: () => set.home,
  escape: () => perch('escape', .12),
  axeras: () => perch('axeras', .86),
  grass: () => { const r = box($('#grass')), q = clamp(W * .02, 15, 26); return { x: r.x + r.w * .86, y: r.y - q, r: q } },
  graduated: () => { const e = $('#timeline li:last-child'); if (!e) return set.home; const r = box(e), q = clamp(W * .018, 13, 22); return { x: r.x + 11, y: r.y + 8 - q, r: q } },
  contact: () => { const v = valley(), x = v.cx - v.half * .8, r = clamp(W * .024, 17, 28); return { x, y: valleyRest(x, r, v), r } },
};
$$('.stop').forEach((e, i) => { ANCHORS['stop' + i] = () => { const r = box(e); return { x: r.x + r.w / 2, y: r.y + r.h / 2, r: r.w / 2 } } });
function perch(p, at) { const r = box($(`[data-p=${p}] .pic`)), s = clamp(W * .02, 15, 26); return { x: r.x + r.w * at, y: r.y - s, r: s } }

function chooseAnchor() {
  let best = null, score = 1e9;
  for (const k in ANCHORS) { const y = ANCHORS[k]().y - scrollY; if (y > 40 && y < H - 60 && Math.abs(y - H * .42) < score) { score = Math.abs(y - H * .42); best = k } }
  if (!best || best === anchor) return;
  const a = ANCHORS[best](), from = b.y - scrollY;
  anchor = best; fx = null; b.dy = b.rot = 0;
  if (still.matches) { Object.assign(b, { x: a.x, y: a.y, r: a.r }); if (best === 'contact') { const v = valley(); b.x = v.cx; b.y = valleyRest(v.cx, b.r, v) } mode = best === 'contact' ? 'valley' : 'rest'; b.vx = 0; return }
  if (from < -30) { b.y = scrollY - 40; b.x = mix(b.x, a.x, .7) }
  if (from > H + 30) { b.y = scrollY + H + 40; b.x = mix(b.x, a.x, .7) }
  go([{ x: a.x, y: a.y, r: a.r, h: clamp(H * .16, 60, 150), d: 620, done: () => { if (best === 'contact') { mode = 'valley'; b.vx = 60 } } }]);
}

/* ---------------------------------------------------------------- the valley: the last horizon sags into a smile, the dot rolls in it */
let wink = 0, winking = false;
function valley() { const q = box($('.view')), half = Math.min(W * .37, q.h * .74), deep = half * .3; return { cx: W / 2, half, deep, y: q.y + q.h * .68, top: q.y, h: q.h } }
const valleyY = (x, v) => { const u = (x - v.cx) / v.half; return v.y + v.deep * (Math.abs(u) < 1 ? Math.cos(u * Math.PI) : -1 + .55 * (1 - Math.cos((Math.abs(u) - 1) * 2.1))) };
const valleyRest = (x, r, v) => { let c = 1e9; for (let d = -r; d <= r; d += r / 6) c = Math.min(c, valleyY(x + d, v) - Math.sqrt(Math.max(0, r * r - d * d))); return c };
function stepValley(dt) {
  const v = valley(), m = (valleyY(b.x + 2, v) - valleyY(b.x - 2, v)) / 4;
  if (!still.matches) {
    b.vx += 1500 * m / (1 + m * m) * dt; b.vx *= Math.exp(-dt * .62);
    b.x += b.vx * dt; if (Math.abs(b.x - v.cx) > v.half * .96) { b.x = v.cx + Math.sign(b.x - v.cx) * v.half * .96; b.vx *= -.4 }
    if (Math.abs(b.vx) > 70) b.rot += b.vx * dt / b.r * 57.3; else b.rot += (Math.round(b.rot / 360) * 360 - b.rot) * Math.min(1, dt * 5);
  }
  b.r = clamp(W * .024, 17, 28); b.y = valleyRest(b.x, b.r, v);
}

/* ---------------------------------------------------------------- background: one landscape from top to bottom
   Painted only in translucent white, and by cutting shapes out of it. So every shade belongs to the current
   ground colour, in any language, even halfway through a switch. */
const cv = $('#back'), cx = cv.getContext('2d');
let backKey = '';
/* One time of day per language: noon, early morning, night, dusk. x, y, radius; the last number turns the sun into a crescent. */
const SUN = { en: [.8, .27, .15, 0], zh: [.9, .5, .2, 0], hant: [.9, .27, .1, 1], jp: [.95, .42, .28, 0] };
const SUN_TALL = { ...SUN, zh: [.76, .42, .17, 0], hant: [.74, .27, .1, 1], jp: [.62, .5, .27, 0] };
const STARS = [[.08, .19, 3], [.27, .13, 2], [.44, .2, 3], [.6, .12, 2], [.72, .3, 2.5], [.35, .3, 2], [.97, .42, 3], [.16, .36, 2]];
const sun = { x: 0, y: 0, r: 0, c: 0, px: 0 };
const white = a => `rgba(255,255,255,${a})`;
const rnd = n => { const v = Math.sin(n * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v) };
const cutOut = (a, f) => { cx.save(); cx.globalCompositeOperation = 'destination-out'; cx.fillStyle = `rgba(0,0,0,${a})`; f(); cx.restore() };
const disc = (x, y, r) => { cx.moveTo(x + r, y); cx.arc(x, y, r, 0, 7) };
/* a disc with a second disc bitten out of it, cut from the sky */
const moon = (x, y, r, bx, by) => cutOut(1, () => { cx.beginPath(); cx.rect(x - r * 4, y - r * 4, r * 8, r * 8); disc(x + bx, y + by, r); cx.clip('evenodd'); cx.beginPath(); disc(x, y, r); cx.fill() });

function drawBack(dt) {
  if (mode === 'case' && !dlg.hidden) return;
  const dpr = Math.min(devicePixelRatio || 1, 2), vh = innerHeight, sy = scrollY;
  if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(vh * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(vh * dpr); backKey = '' }
  const t = (W < 620 ? SUN_TALL : SUN)[lang], k = still.matches || !sun.r ? 1 : Math.min(1, dt * 4.5);
  sun.x += (t[0] * W - sun.x) * k; sun.y += (t[1] * H - sun.y) * k; sun.r += (t[2] * Math.min(H, W * 1.3) - sun.r) * k; sun.c += (t[3] - sun.c) * k;
  const look = ptr.x === null || still.matches ? 0 : (ptr.x / W - .5) * 2; sun.px += (look - sun.px) * Math.min(1, dt * 5);
  wink += ((winking ? 1 : 0) - wink) * Math.min(1, dt * (still.matches ? 1e3 : 14));
  const g1 = box($('[data-p=escape]')), g2 = box($('[data-p=axeras]')), g3 = box($('.work')), v = valley(), line = set.rows.at(-1).y;
  const key = [sy, W, vh, lang, sun.x | 0, sun.y | 0, sun.r | 0, sun.c.toFixed(2), sun.px.toFixed(3), wink.toFixed(2), line, g1.y, v.y, ptr.x, ptr.y, !still.matches && g3.y < sy + vh && g3.y + g3.h + 100 > sy ? now >> 5 : 0].join();
  if (key === backKey) return; backKey = key;
  cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, W, vh);
  cx.translate(0, -sy);                                                                      // from here on, page coordinates
  const seen = (a, b) => b > sy && a < sy + vh, pad = H * .17, layers = h => clamp(Math.round(h / (H * .62)), 1, 7);
  const c1 = [g1.y - pad, g1.y + g1.h + pad * .8], c2 = [g2.y - pad, g2.y + g2.h + pad * .8], c3 = [g3.y - H * .16, g3.y + g3.h - H * .06], out = v.top - H * .01;
  const ground = (a, z, seed) => { if (seen(a, z)) strata(a, z, layers(z - a), seed, sy, vh) };
  ground(line + H * .3, c1[0] + 200, 1); ground(c1[1] - 60, c2[0] + 200, 40); ground(c2[1] - 60, c3[0] + 120, 60); ground(c3[1] - 20, out + 200, 80);
  if (seen(...c1)) blocks(c1[0], c1[1], sy, vh);
  if (seen(...c2)) tiles(c2[0], c2[1], sy);
  if (seen(c3[0] - 60, c3[1] + 60)) meadow(c3[0], c3[1]);
  if (line > sy) noon(line, sy);
  if (seen(out, v.top + v.h + 400)) farSide(v, out, sy, vh);
}
/* layers of ground, each one a shade lighter, with a few round stones */
function strata(y0, y1, n, seed, sy, vh) {
  const shade = 1 - Math.pow(.6, 1 / n);
  for (let i = 0; i < n; i++) {
    const at = mix(y0, y1, (i + .1) / n), drift = still.matches ? 0 : (sy + vh / 2 - at) * .05 * (i % 3 + 1), a = H * (.035 + .035 * rnd(seed + i)), f = (W < 620 ? 3.4 : 5.4) * (.8 + .5 * rnd(seed + i + 9)), ph = rnd(seed + i + 20) * 6;
    const y = x => at - drift + Math.sin((x - sun.px * 14 * (i % 3 + 1)) / W * f + ph) * a;
    cx.beginPath(); cx.moveTo(0, y1); for (let x = 0; x <= W + 14; x += 14) cx.lineTo(x, y(x)); cx.lineTo(W, y1); cx.fillStyle = white(shade); cx.fill();
    const m = W < 620 ? 3 : 6;
    for (let j = 0; j < m; j++) {
      const s = seed * 7 + i * 31 + j, x = (j + .15 + .7 * rnd(s)) / m * W, r = (j % 3 === 0 ? 34 : 12) * (.5 + rnd(s + 3)) * clamp(W / 1100, .6, 1.2), py = y(x) + r + 26 + rnd(s + 5) * (y1 - y0) / n * .55;
      if (j % 2) cutOut(.5, () => { cx.beginPath(); disc(x, py, r); cx.fill() }); else { cx.beginPath(); disc(x, py, r); cx.fillStyle = white(.2); cx.fill() }
    }
  }
}
/* Virtual Escape is a platformer: its cave is cut in steps, with platforms, spikes and a ladder */
function blocks(t, e, sy, vh) {
  const w = clamp(W / 13, 46, 112), n = Math.ceil(W / w), up = i => Math.round(rnd(i + 3) * 3) * w * .42, h = e - t, shift = still.matches ? 0 : (sy + vh / 2 - (t + e) / 2);
  const path = () => { cx.beginPath(); cx.moveTo(0, t + up(0)); for (let i = 0; i < n; i++) { cx.lineTo(i * w, t + up(i)); cx.lineTo((i + 1) * w, t + up(i)) } for (let i = n - 1; i >= 0; i--) { cx.lineTo((i + 1) * w, e - up(i + 50)); cx.lineTo(i * w, e - up(i + 50)) } cx.closePath(); cx.fill() };
  cutOut(1, path); cx.fillStyle = white(.5); path();
  const list = [[.64, .13, .17, .05], [.88, .27, .2, .1], [.6, .9, .22, .07], [-.02, .93, .15, .11], [.93, .7, .1, .04]];
  list.forEach(([x, y, l, p], i) => cutOut(i % 2 ? .55 : 1, () => {
    const X = x * W - sun.px * 60 * p, Y = t + y * h - shift * p, L = Math.max(l * W, w), T = w * .24; cx.fillRect(X, Y, L, T);
    if (i === 2) { cx.beginPath(); const q = w * .2; for (let k = 0; k < 4; k++) { cx.moveTo(X + L * .5 + k * q, Y); cx.lineTo(X + L * .5 + (k + .5) * q, Y - q * 1.3); cx.lineTo(X + L * .5 + (k + 1) * q, Y) } cx.fill() }
    if (i === 1) { const lx = X + w * .25, lw = w * .42, lh = h * .3; cx.fillRect(lx, Y, 5, lh); cx.fillRect(lx + lw, Y, 5, lh); for (let k = 1; k * 22 < lh; k++) cx.fillRect(lx, Y + k * 22, lw, 5) }
  }));
}
/* AXERAS is a tactics game: its ground is a board, and the tiles near the pointer lift */
function tiles(t, e, sy) {
  const w = clamp(W / 20, 34, 64), q = w / 2, n = Math.ceil(W / w) + 1;
  const path = () => { cx.beginPath(); cx.moveTo(-w, t); for (let i = 0; i <= n; i++) cx.lineTo((i - .5) * w, t + (i % 2 ? 0 : q)); const m = Math.round((e - t) / w) * w; for (let i = n; i >= 0; i--) cx.lineTo((i - .5) * w, t + m + (i % 2 ? 0 : q)); cx.closePath(); cx.fill() };
  cutOut(1, path); cx.fillStyle = white(.5); path();
  const rows = Math.round((e - t) / q) - 2, mx = ptr.x ?? -999, my = (ptr.y ?? -999) + sy;
  for (let j = 2; j < rows; j++) for (let i = -1; i < n / 2 + 1; i++) {
    const x = (i * 2 + (j % 2 ? 0 : 1) + .5) * w - w, y = t + j * q + q, near = still.matches ? 0 : clamp(1 - Math.hypot(x - mx, (y - my) * 1.5) / 170, 0, 1);
    const side = Math.abs((x / W - .5) * 2), deep = j / rows, keep = rnd(i * 17 + j * 5 + 2) < .1 + .5 * side * Math.abs(deep - .42);
    if (!keep && near < .05) continue;
    cutOut(keep ? .38 + near * .5 : near * .6, () => { const Y = y - near * 14; cx.beginPath(); cx.moveTo(x, Y - q + 2); cx.lineTo(x + w - 3, Y); cx.lineTo(x, Y + q - 2); cx.lineTo(x - w + 3, Y); cx.fill() });
  }
}
/* Current work is a grass shader, so grass grows here too, and sways */
function meadow(t, e) {
  const wave = (y, a, f, ph) => x => y + Math.sin(x / W * f + ph) * a, roof = wave(t, H * .035, 4.6, .4), soil = wave(e, H * .03, 5.2, 2), time = still.matches ? 0 : now / 1000;
  const path = () => { cx.beginPath(); cx.moveTo(0, roof(0)); for (let x = 0; x <= W + 14; x += 14) cx.lineTo(x, roof(x)); for (let x = W + 14; x > -14; x -= 14) cx.lineTo(Math.max(0, x), soil(x) + 6); cx.fill() };
  cutOut(1, path); cx.fillStyle = white(.5); path();
  const step = W < 620 ? 8 : 11;
  for (const [a, tall, seed, up] of [[.45, 1.5, 300, 8], [1, 1, 900, 0]]) cutOut(a, () => {
    cx.beginPath();
    for (let i = 0, x = -6; x < W + 10; i++, x += step * (.7 + .6 * rnd(seed + i))) {
      const h = (24 + 46 * rnd(seed + i * 3)) * tall, y = soil(x) + 8, gust = Math.sin(time * 1.5 - x * .008 + seed) + .5 * Math.sin(time * 3.1 + i), b = h * (.16 + .2 * gust);
      cx.moveTo(x - 3, y); cx.quadraticCurveTo(x - 2 + b * .3, y - h * .6, x + b, y - h - up); cx.quadraticCurveTo(x + 4 + b * .3, y - h * .6, x + 4, y);
    }
    cx.fill();
  });
}
function hills(line, base, amp, f, ph, shift, a, bottom) {
  const go = () => { cx.beginPath(); cx.moveTo(0, bottom); for (let x = 0; x <= W + 12; x += 12) cx.lineTo(x, base - H * amp * (1 + Math.sin((x + shift) / W * f + ph)) / 2); cx.lineTo(W, bottom); cx.fill() };
  cutOut(1, go); if (a) { cx.fillStyle = white(a); go() }
}
function noon(line, sy) {
  const ux = sun.x - sun.px * 5, uy = sun.y + sy * .28, bite = sun.r * (2.1 - 1.62 * sun.c), f = W < 620 ? 4.4 : 6.6;
  cx.save(); cx.beginPath(); cx.rect(0, 0, W, line); cx.clip();
  cx.fillStyle = white(.5); cx.fillRect(0, 0, W, line);
  if (sun.c > .02) cutOut(1, () => { cx.beginPath(); for (const [x, y, r] of STARS) if (Math.hypot(x * W - ux, y * H - uy) > sun.r * 1.5) disc(x * W, y * H + sy * .15, r * sun.c); cx.fill() });
  if (sun.c > .02) moon(ux, uy, sun.r, -bite * .92, -bite * .4); else cutOut(1, () => { cx.beginPath(); disc(ux, uy, sun.r); cx.fill() });
  hills(line, line - H * .02, .24, f, 4.1, -sun.px * 10, .26, line);
  hills(line, line - H * .02, .13, f * 1.35, .9, -sun.px * 24, 0, line);
  cx.restore();
}
/* Out the other side of the world: a sun and a moon rise over a valley. Nobody says it is a face. */
function farSide(v, out, sy, vh) {
  const end = v.top + v.h + 60, f = W < 620 ? 3.6 : 5.2, roof = x => out + H * .05 * Math.sin(x / W * f + 1.2) + H * .02 * Math.sin(x / W * f * 2.7);
  cx.save(); cx.beginPath(); cx.moveTo(0, end); for (let x = 0; x <= W + 12; x += 12) cx.lineTo(x, roof(x)); cx.lineTo(W, end); cx.clip();
  cutOut(1, () => cx.fillRect(0, out - H * .1, W, end - out + H * .1)); cx.fillStyle = white(.5); cx.fillRect(0, out - H * .1, W, end - out + H * .1);
  if (lang !== 'hant') cutOut(1, () => { cx.beginPath(); for (const [x, y, r] of STARS) disc(x * W, v.top + (y - .1) * v.h * 1.1, r); cx.fill() });
  const rise = still.matches ? 1 : smooth(clamp((sy + vh - v.top - v.h * .35) / (vh * .55), 0, 1)), y = v.y - v.deep - v.half * .2 + (1 - rise) * v.half * .75, r = v.half * .135, dx = v.half * .4;
  const s = r * 1.12, m = r * .98, px = sun.px * 8;
  moon(v.cx - dx + px, y - r * .15, s, 0, mix(2.1, .62, wink) * s);
  moon(v.cx + dx + px, y + r * .1, m, -m * .16 * (1 - wink), mix(.6, 1.9, wink) * m);
  hills(0, v.y + v.deep * .1, v.half * .4 / H, f * 1.5, 2.4, -sun.px * 12, .27, end);
  cx.restore();
  const ridge = () => { cx.beginPath(); cx.moveTo(-10, valleyY(-10, v)); for (let x = -10; x <= W + 10; x += 8) cx.lineTo(x, valleyY(x, v)) };
  cutOut(1, () => { ridge(); cx.lineTo(W + 10, end + 900); cx.lineTo(-10, end + 900); cx.fill() });
  ridge(); cx.strokeStyle = '#14112a'; cx.lineWidth = W < 620 ? 3 : 4; cx.stroke();
}

/* ---------------------------------------------------------------- loading: a little show the dot puts on by itself */
let load = null;
const LEAP = 930;
function startLoad(progress) {
  mode = 'load'; anchor = 'hero'; fx = null; b.dy = b.rot = 0; idle = now;
  for (const o of set.gl) { o.y = o.t = o.sink; o.at = 0 }
  const row = set.rows.at(-1);
  set.rows.forEach(r => r.line.style.opacity = r === row ? .22 : 0);
  load = { progress, t0: now, y: row.y, size: clamp(H * .11, 54, 92), n: 0, next: now + 700, obs: [], g: el('g', {}, set.g), done: false };
  load.fill = el('line', { x1: 0, x2: 0, y1: row.y + row.sw / 2, y2: row.y + row.sw / 2, 'stroke-width': row.sw }, load.g);
  load.pct = el('text', { y: row.y + 34, 'font-size': 20, 'text-anchor': 'end' }, load.g);
  $('#loading').hidden = false;
  Object.assign(b, { x: W * .22, y: -60, r: clamp(H * .028, 15, 24), vx: 0, vy: 0, want: 1, row: set.rows.length - 1 });
}
function stepLoad(dt) {
  const L = load, p = clamp(L.progress(), 0, 1), speed = clamp(W * .4, 250, 520), grav = 2700, floor = L.y - b.r;
  L.fill.setAttribute('x2', p * W);
  L.pct.setAttribute('x', clamp(p * W, 60, W - 20)); L.pct.textContent = Math.floor(p * 100) + '%';
  b.vy += grav * dt; b.y += b.vy * dt;
  if (b.y >= floor) { if (b.vy > 300) squash(-b.vy / 130); b.y = floor; b.vy = 0; b.air = false }
  if (now > L.next && p < .93) {
    const word = [...I18N[lang].loading_letters], ch = word[L.n % word.length], t = el('text', { 'font-size': L.size, 'text-anchor': 'middle' }, L.g);
    t.textContent = ch;
    const bb = t.getBBox(), cjk = lang !== 'en', tallCh = cjk || /[ldi]/.test(ch);
    L.obs.push({ t, x: W + 60, y: 0, w: bb.width * .8, h: L.size * (cjk ? .86 : tallCh ? .72 : .52), down: cjk ? .09 : ch === 'g' ? .2 : 0, plan: ['clear', 'stomp', 'stomp', 'bump'][L.n % 4], rot: 0, vx: -speed, vy: 0, s: 1 });
    L.n++; L.next = now + 1050 + Math.random() * 650;
  }
  for (const o of L.obs) {
    o.x += o.vx * dt;
    if (o.hit) { o.vy += 1900 * dt; o.y += o.vy * dt; o.rot += 620 * dt }
    if (o.flat) o.s += (.12 - o.s) * Math.min(1, dt * 20);
    const dx = o.x - b.x, near = Math.abs(dx) < o.w / 2 + b.r * .55, topY = L.y - o.h * o.s;
    if (o.plan !== 'bump' && !o.gone && !b.air) {                                    // take off so that it sails over, or comes down right on top
      const lead = o.plan === 'clear' ? .3 : (LEAP + Math.sqrt(Math.max(0, LEAP * LEAP - 2 * grav * o.h))) / grav;
      if (dx > 0 && dx < speed * lead) { o.gone = true; b.vy = -LEAP; b.air = true; squash(8) }
    }
    if (!o.hit && !o.flat && near && b.y + b.r > topY + 5) {
      if (b.vy > 0 && b.y < topY + 12) { o.flat = true; b.vy = -760; squash(9) }                         // stomp
      else { o.hit = true; o.vx = 420; o.vy = -720; squash(8); b.blink = now }                           // bump: the letter flies off
    }
    o.t.setAttribute('transform', `translate(${o.x} ${L.y + o.y - o.down * L.size * o.s}) rotate(${o.rot}) scale(${o.flat ? 1.25 : 1} ${o.s})`);
  }
  L.obs = L.obs.filter(o => o.x > -90 && o.y < H || (o.t.remove(), false));
  if (p >= 1) endLoad();
}
function dropLoad() { if (!load) return; load.g.remove(); load = null; $('#loading').hidden = true; set.rows.forEach(r => r.line.style.opacity = 1); set.gl.forEach(o => { o.t = o.at = 0 }) }
function endLoad() { dropLoad(); enter(true) }

/* ---------------------------------------------------------------- entrance */
function enter(warm) {
  mode = 'hop'; anchor = 'hero'; b.want = warm ? 1 : 0; idle = now;
  const a = set.home, last = set.gl.length;
  if (still.matches) { set.gl.forEach(o => { o.y = o.t = o.at = 0 }); Object.assign(b, { x: a.x, y: a.y, r: a.r, want: 1 }); mode = 'rest'; return }
  set.gl.forEach((o, i) => { o.y = o.t = o.sink; o.next = 0; o.at = now + 60 + i * (last > 5 ? 45 : 110) });
  let stem = 1e9; for (const o of set.gl) if (o.row === a.row && a.x >= o.l && a.x < o.r) stem = o.top[Math.floor(a.x - o.l)];
  if (!warm) Object.assign(b, { x: a.x, y: -60, r: a.r });
  go([
    { x: a.x, y: stem - a.r, r: a.r, h: warm ? H * .22 : 0, d: warm ? 640 : 400, wait: warm ? 120 : 460, fall: !warm, done: () => press(a.x, a.row, 520) },
    { x: a.x, y: a.y, h: set.em * .12, d: 280, soft: true, done: () => setTimeout(() => { b.want = 1; b.blink = performance.now() + 700 }, warm ? 0 : 380) },
  ]);
}

const crown = s => s.rows.at(-1).y - s.up * s.em;                             // top of the lowest line of letters
const runway = () => Math.min(crown(old), crown(set)) - b.r;

/* ---------------------------------------------------------------- language switch: the dot repaints the page as it runs */
let sweep = null;
const LISTS = {
  timeline: t => t.tl.map(x => `<li><b>${x.d}</b>${x.t}</li>`).join(''),
  skills: t => t.skills.map(x => `<dt>${x.k}</dt><dd>${x.v}</dd>`).join(''),
  mindset: t => t.mindset.map(x => `<li>${x}</li>`).join(''),
  done: t => t.work_items.map(x => `<li>${x}</li>`).join(''),
  sheet: t => ['about', 'projects', 'work', 'resume', 'contact'].map(k => `<a href="#${k}">${t['nav_' + k]}</a>`).join(''),
};
const swapText = (e, l, anim) => {
  if (e.dataset.done) return;
  const t = I18N[l]; e.dataset.done = 1; e.lang = t.htmlLang;
  if (e.dataset.h) e.innerHTML = t[e.dataset.h]; else if (e.dataset.tags) e.innerHTML = t[e.dataset.tags].map(x => `<li>${x}</li>`).join(''); else if (LISTS[e.id]) e.innerHTML = LISTS[e.id](t); else e.textContent = t[e.dataset.t].replace(/[.。]$/, e.dataset.t === 'quote' ? '' : '$&');
  if (anim) e.animate([{ transform: 'translateY(.7em)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 340, easing: 'cubic-bezier(.2,1.4,.4,1)' });
};
const texts = () => $$('[data-t],[data-h],[data-tags],#' + Object.keys(LISTS).join(',#'));
function settleLang(l) {
  texts().forEach(e => swapText(e, l)); menuLabel();
  document.documentElement.lang = I18N[l].htmlLang; document.title = I18N[l].metaTitle; $('meta[name=theme-color]').content = BG[l];
  document.documentElement.style.setProperty('--bg', BG[l]);
  $('#wipe').style.transform = 'scaleX(0)';
}
function finishSweep() {
  if (!sweep) return;
  const s = sweep; sweep = null;
  if (old) { old.g.remove(); old = null }
  settleLang(s.l);
  if (film) renderCase(at);
  if (!s.hero) { set.g.remove(); set = makeSet(s.l) }
  else set.gl.forEach(o => { o.t = 0; o.at = 0 });
}
function switchLang(l) {
  if (l === lang && !sweep) return;
  finishSweep();
  dropLoad();
  lang = l; idle = now; try { localStorage.setItem('language', l) } catch {}
  $$('#lang button').forEach(e => e.setAttribute('aria-pressed', e.dataset.lang === l));
  if (still.matches) { texts().forEach(e => delete e.dataset.done); set.g.remove(); set = makeSet(l); settleLang(l); if (film) renderCase(at); mode = /case|valley/.test(mode) ? mode : 'rest'; return }
  $('#wipe').style.background = BG[l];
  const hero = scrollY < H * .45 && mode !== 'case';
  texts().forEach(e => delete e.dataset.done);
  sweep = { l, hero, t0: now + (hero ? 260 : 0), d: hero ? 820 : 620, x: 0 };
  if (!hero) { hopInPlace(); if (mode === 'valley') b.vx += 500; return }
  fx = null; b.dy = b.rot = 0; anchor = 'hero';
  old = set; set = makeSet(l, true);
  old.rows.forEach((r, i) => { if (i < old.rows.length - 1) r.line.remove() });
  if (old.rows.at(-1).line) old.rows.at(-1).line.remove();
  const y = runway();
  go([{ x: gutter(), y, r: b.r, h: 40, d: 250, done: () => { mode = 'sweep' } }]);
}
function stepSweep(dt) {
  const s = sweep, p = clamp((now - s.t0) / s.d, 0, 1), front = mix(-20, W + 30, p < .5 ? 2 * p * p : 1 - 2 * (1 - p) * (1 - p));
  $('#wipe').style.transform = `scaleX(${clamp(front / W, 0, 1)})`;
  for (const e of texts()) if (!e.dataset.done) { const r = e.getBoundingClientRect(); if (r.left + Math.min(60, r.width / 2) < front || r.bottom < 0 || r.top > H) swapText(e, s.l, r.bottom > 0 && r.top < H) }
  if (s.hero && p > 0) {
    for (const o of old.gl) if (o.l - 10 < front) o.t = o.sink;
    for (const o of set.gl) if (!o.up && mix(o.l, o.r, .75) < front) { o.up = 1; o.t = 0 }
    if (mode === 'sweep') {
      const y = runway(), a = Math.abs(Math.sin(p * Math.PI * 3.5));
      b.x = clamp(front, gutter(), W - gutter()); b.y += (Math.max(b.r + 8, y - a * set.em * .16) - b.y) * Math.min(1, dt * 22);
      if (a < .12 && b.sq > -.05) squash(-2.4);
    }
  }
  if (p === 1) {
    const hero = s.hero; finishSweep();
    if (hero) { const a = set.home; go([{ x: a.x, y: a.y, r: a.r, h: set.em * .22, d: 460, done: () => press(a.x, a.row, 260) }]) }
  }
}

/* ---------------------------------------------------------------- a project opens as a level map
   Every image, video and note is one stop on the line. The dot stands on the stop you are looking at. */
const dlg = $('#case'), reel = $('#reel'), map = $('#map'), iris = $('#iris'), zoom = $('#zoom');
let film = null, back = null, landing = 0, at = 0, stops = [], wheelAt = 0, wheelStep = 0;
const loaded = {};
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
function irisTo(x, y, r0, r1, done) {
  iris.style.visibility = 'visible';
  iris.animate([{ transform: `translate(${x}px,${y}px) scale(${r0 / 50})` }, { transform: `translate(${x}px,${y}px) scale(${r1 / 50})` }], { duration: still.matches ? 1 : 460, easing: 'cubic-bezier(.6,0,.2,1)', fill: 'forwards' }).onfinish = done;
}
function openCase(name, from) {
  if (mode === 'case' || sweep) return;
  dropLoad(); back = from; fx = null; mode = 'case'; b.dy = b.rot = 0; b.want = 1;
  const r = box(from.closest('article').querySelector('.pic')), x = r.x + r.w / 2, y = r.y + r.h / 2 - scrollY;
  film = { name, x, y, scroll: scrollY }; menu.hidden = true;
  history.scrollRestoration = 'manual'; history.pushState({ project: name }, '');                 // so that Back closes the project
  irisTo(x, y, b.r, Math.hypot(W, H) * 1.05, () => {
    if (!film) return;
    dlg.hidden = false; ballEl.classList.add('inv'); ballEl.style.zIndex = 10; document.documentElement.style.overflow = 'hidden';
    renderCase(0); b.x = -30; b.y = scrollY + H * .5; b.r = 15;
    $('#close').focus({ preventScroll: true });
  });
}
function renderCase(i) {
  const c = CASES[film.name], t = I18N[lang], other = film.name === 'escape' ? 'axeras' : 'escape', list = [];
  const media = (o, name) => o.v
    ? `<div class="m"><video muted loop playsinline preload="none" data-v="${o.v}" aria-label="${esc(name)}"></video><div class="bar" role="slider" tabindex="0" aria-label="Seek" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><b></b></div></div>`
    : `<div class="m"><button data-zoom="${o.i}" aria-label="${t.case_zoom}: ${esc(name)}"><img data-i="${o.i}" alt="${esc(name)}"></button></div>`;
  const ps = a => a.map(p => `<p>${esc(p)}</p>`).join('');
  list.push({ ch: t.case_about, label: c.title, html: `<section class="s cover">${media(c.cover, c.title)}<div class="t"><h3>${c.title}</h3>${ps(c.lead[lang])}${c.cover.d ? ps([c.cover.d[lang]]) : ''}<p class="act">${c.links.map(l => `<a class="go" href="${l.href}" target="_blank" rel="noopener">${esc(l.t[lang])}</a>`).join('')}</p></div></section>` });
  list.push({ label: t.case_tasks, html: `<section class="s tasks"><div class="t"><h3>${t.case_tasks}</h3><ul>${c.tasks[lang].map(x => `<li>${esc(x)}</li>`).join('')}</ul></div><div class="t">${ps([c.note[lang]])}</div></section>` });
  for (const ch of c.chapters) ch.items.forEach((o, k) => list.push({ ch: k ? '' : ch.name[lang], label: o.t[lang], html: `<section class="s">${media(o, o.t[lang])}<div class="t"><p class="ch">${esc(ch.name[lang])}</p><h3>${esc(o.t[lang])}</h3>${ps([o.d[lang]])}</div></section>` }));
  list.push({ gap: true, label: CASES[other].title, html: `<section class="s end"><button data-next="${other}"><small>${t.case_next}</small><span>${CASES[other].title}</span></button></section>` });
  let x = 0; stops = list.map((s, n) => { if (n && (s.ch || s.gap)) x += .9; return { ...s, x: x++ } }); stops.forEach(s => { s.x = (s.x + .3) / (x - .4) });
  dlg.lang = t.htmlLang; $('#case-t').textContent = c.title; $('#close').textContent = t.case_close;
  reel.innerHTML = list.map(s => s.html).join('');
  map.innerHTML = stops.map((s, n) => `<button class="n" data-go="${n}" style="left:${s.x * 100}%;width:${100 / x}%" aria-label="${esc(s.label)}"></button>` + (s.ch ? `<button class="c" data-go="${n}" style="left:${s.x * 100}%">${esc(s.ch)}</button>` : '')).join('');
  $('#deco').innerHTML = film.name === 'escape' ? stairs() : board();
  film.far = Math.max(film.far || 0, i); at = -1; endGlide(); reel.scrollTo({ left: i * reel.clientWidth, behavior: 'instant' }); setAt(i);
}
const stairs = () => [[.06, 7], [.05, 23]].map(([o, s]) => { let d = 'M0 400', x = 0; for (let i = 0; x < 1300; i++) { const y = 330 - Math.round(rnd(i + s) * 5) * 42 + (s > 9 ? 70 : 0); d += `V${y}H${x += 92}` } return `<path opacity="${o}" d="${d}V400Z"/>` }).join('');
const board = () => { let d = ''; for (let j = 0; j < 9; j++) for (let i = 0; i < 11; i++) if (rnd(i * 7 + j * 13) < .12 + j * .085) { const x = i * 120 + (j % 2) * 60, y = 110 + j * 32; d += `M${x} ${y - 29}l56 29-56 29-56-29Z` } return `<path opacity=".06" d="${d}"/>` };

function setAt(n) {
  if (n === at) return; at = n; film.far = Math.max(film.far, n);
  [...reel.children].forEach((s, i) => { s.inert = i !== n; if (Math.abs(i - n) < 2) { const m = s.querySelector('[data-i]'); if (m && !m.src) m.src = m.dataset.i } });
  $$('#reel video').forEach(v => v.pause());
  const v = clip(); if (v) loadClip(v);
  let ch = null; map.querySelectorAll('.n').forEach((e, i) => { e.classList.toggle('seen', i <= film.far); if (i === n) e.setAttribute('aria-current', 'step'); else e.removeAttribute('aria-current') });
  map.querySelectorAll('.c').forEach(e => { e.classList.remove('on'); if (+e.dataset.go <= n) ch = e }); ch && ch.classList.add('on');
}
const clip = () => reel.children[at] && reel.children[at].querySelector('video');
async function loadClip(v) {                                                     // downloaded whole, so the bytes are real progress and seeking always works
  const f = v.dataset.v, play = () => { if (film && clip() === v && !still.matches) v.play().catch(() => {}) };
  if (v.src) return play();
  if (!loaded[f]) {
    const wait = slow ? new Promise(r => setTimeout(r, 2600)) : 0;
    try { loaded[f] = URL.createObjectURL(new Blob([await (await fetch(f)).arrayBuffer()], { type: 'video/mp4' })) } catch { loaded[f] = f }
    await wait;
  }
  v.src = loaded[f]; play();
}
let glide = false;                                                               // own easing, so mashing the keys never leaves the reel between two stops
const endGlide = () => { glide = false; reel.style.scrollSnapType = '' };
function goTo(n) {
  n = clamp(n, 0, stops.length - 1); if (n === at) return;
  const near = Math.abs(n - at) === 1 && !still.matches; glide = near; reel.style.scrollSnapType = near ? 'none' : '';
  setAt(n); if (!near) reel.scrollTo({ left: n * reel.clientWidth, behavior: 'instant' });
}
function stepCase(dt) {
  if (!film || dlg.hidden || !stops.length) return;
  if (glide) { const to = at * reel.clientWidth, d = to - reel.scrollLeft; if (Math.abs(d) < 2) { reel.scrollLeft = to; endGlide() } else reel.scrollLeft += Math.sign(d) * Math.max(1, Math.abs(d) * Math.min(1, dt * 11)) }
  const g = map.getBoundingClientRect(), p = clamp(reel.scrollLeft / reel.clientWidth, 0, stops.length - 1), i = Math.floor(p), f = p - i;
  const tx = g.left + mix(stops[i].x, stops[Math.min(i + 1, stops.length - 1)].x, f) * g.width, v = clip(), busy = v && v.readyState < 2;
  b.r = W < 620 ? 11 : 16; b.x += (tx - b.x) * (still.matches ? 1 : Math.min(1, dt * 15));
  const lift = Math.sin(f * Math.PI) * 38 + Math.min(110, Math.max(0, Math.abs(tx - b.x) - 24) * .5) + (busy && !still.matches ? Math.abs(Math.sin(now / 165)) * 30 : 0);   // bouncing on the spot means still loading
  const y = g.top + 52 + scrollY - b.r - lift; if (b.y < y - 3 && lift < 3 && b.sq > -.02) squash(-3); b.y += (y - b.y) * Math.min(1, dt * 26);
  $('#deco').style.transform = `translateX(${-p / stops.length * 5}%) scaleX(1.1)`; $('#deco').style.transformOrigin = 'left';
  if (v && v.duration) { const e = v.nextElementSibling, q = v.currentTime / v.duration; e.firstChild.style.transform = `scaleX(${q})`; e.setAttribute('aria-valuenow', Math.round(q * 100)) }
}
function closeCase() {
  if (!film) return;
  const f = film; film = null; if (history.state && history.state.project) history.back();
  menu.hidden = false; scrollTo({ top: f.scroll, behavior: 'instant' });
  reel.innerHTML = map.innerHTML = ''; stops = []; endGlide();
  dlg.hidden = true; document.documentElement.style.overflow = ''; ballEl.classList.remove('inv'); ballEl.style.zIndex = '';
  const art = $(`[data-p=${f.name}]`), r = box(art.querySelector('.pic')); if (r.y > scrollY + H * .8 || r.y + r.h < scrollY + 80) scrollTo({ top: r.y - H * .25, behavior: 'instant' });
  landing = scrollY;
  const x = r.x + r.w / 2, y = r.y + r.h / 2 - scrollY; b.x = x; b.y = y + scrollY;
  irisTo(x, y, Math.hypot(W, H) * 1.05, b.r, () => {
    iris.style.visibility = 'hidden'; anchor = f.name; const a = ANCHORS[anchor]();
    if (still.matches) { Object.assign(b, a); mode = 'rest' } else go([{ x: a.x, y: a.y, r: a.r, h: 90, d: 520 }]);
  });
  art.querySelector('.btn').focus({ preventScroll: true });
}
function openZoom(src) {
  const i = zoom.firstElementChild; zoom.hidden = false; zoom.tabIndex = -1; zoom.focus({ preventScroll: true });
  i.onload = () => { const n = i.naturalWidth; i.style.width = (n < W ? Math.min(W - 32, n * 2) : n) + 'px'; zoom.scrollTo((zoom.scrollWidth - W) / 2, (zoom.scrollHeight - innerHeight) / 2) }; i.src = src;
}
function closeZoom() { zoom.hidden = true; zoom.firstElementChild.removeAttribute('src'); const e = reel.children[at] && reel.children[at].querySelector('[data-zoom]'); e && e.focus({ preventScroll: true }) }
function caseKey(e) {
  if (!zoom.hidden) { if (e.key === 'Tab') e.preventDefault(); return }
  const v = clip(), side = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
  if (side) { e.preventDefault(); if (e.target.classList.contains('bar') && v && v.duration) v.currentTime = clamp(v.currentTime + side, 0, v.duration - .05); else if (!e.repeat) goTo(at + side) }
  if (e.key === 'Home' || e.key === 'End') { e.preventDefault(); goTo(e.key === 'Home' ? 0 : stops.length - 1) }
  if (e.key === 'Tab') {
    const f = [...$$('#lang button'), ...dlg.querySelectorAll('a,button,[tabindex="0"]')].filter(x => !x.closest('[inert]')), i = f.indexOf(document.activeElement);
    e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus({ preventScroll: true });
  }
}
reel.addEventListener('scroll', () => { if (film && stops.length && !glide) setAt(clamp(Math.round(reel.scrollLeft / reel.clientWidth), 0, stops.length - 1)) }, { passive: true });
reel.addEventListener('wheel', e => {                                            // one notch, one stop; text that overflows scrolls first
  if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return endGlide();
  const t = e.target.closest('.t'), d = Math.sign(e.deltaY);
  if (t && t.scrollHeight > t.clientHeight + 2 && (d > 0 ? t.scrollTop + t.clientHeight < t.scrollHeight - 1 : t.scrollTop > 0)) return;
  e.preventDefault(); const quiet = now - wheelAt > 160; wheelAt = now;
  if (Math.abs(e.deltaY) > 3 && (quiet && now - wheelStep > 260 || now - wheelStep > 750)) { wheelStep = now; goTo(at + d) }
}, { passive: false });
const seek = (bar, x) => { const g = bar.getBoundingClientRect(), v = bar.previousElementSibling; if (v.duration) v.currentTime = clamp((x - g.left) / g.width, 0, .999) * v.duration };
reel.addEventListener('touchstart', endGlide, { passive: true });
reel.addEventListener('pointerdown', e => { const s = e.target.closest('.bar'); if (s) { s.setPointerCapture(e.pointerId); s.previousElementSibling.pause(); seek(s, e.clientX) } });
reel.addEventListener('pointermove', e => { const s = e.target.closest('.bar'); if (s && s.hasPointerCapture(e.pointerId)) seek(s, e.clientX) });
reel.addEventListener('pointerup', e => { const s = e.target.closest('.bar'); if (s && s.previousElementSibling.src) s.previousElementSibling.play().catch(() => {}) });
dlg.addEventListener('click', e => {
  const o = e.target.closest('[data-go],[data-zoom],[data-next],video'); if (!o) return;
  if (o.dataset.go) goTo(+o.dataset.go); else if (o.dataset.case_zoom) openZoom(o.dataset.case_zoom); else if (o.dataset.next) { film.name = o.dataset.next; film.far = 0; renderCase(0); reel.focus({ preventScroll: true }) }
  else if (o.paused) o.play().catch(() => {}); else o.pause();
});
zoom.addEventListener('click', closeZoom);
zoom.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') zoom.scrollTo((zoom.scrollWidth - W) * clamp((e.clientX / W - .1) / .8, 0, 1), (zoom.scrollHeight - innerHeight) * clamp((e.clientY / innerHeight - .1) / .8, 0, 1)) });

/* ---------------------------------------------------------------- loop */
let last = now;
function tick(t) {
  const dt = Math.min(.034, (t - last) / 1000); last = now = t;
  if (set) moveSet(set, dt); if (old) moveSet(old, dt);
  if (sweep) stepSweep(dt);
  if (mode === 'load') stepLoad(dt); else if (mode === 'hop') stepHop(); else if (mode === 'valley') stepValley(dt); else if (mode === 'case') stepCase(dt);
  if (fx) { const p = (now - fx.t0) / fx.d; if (p >= 1) { b.dy = 0; squash(-5); fx = null } else fx.f(p) }
  if ((mode === 'rest' || mode === 'hop' && !sweep || mode === 'valley') && set) chooseAnchor();
  if (mode === 'rest') { const a = ANCHORS[anchor](); b.x = a.x; b.y = a.y; b.r = a.r }
  if (set) drawBack(dt); drawBall(dt);
  requestAnimationFrame(tick);
}

/* ---------------------------------------------------------------- input */
const wake = () => { idle = performance.now() };
addEventListener('pointermove', e => { ptr.x = e.clientX; ptr.y = e.clientY; wake() }, { passive: true });
addEventListener('scroll', wake, { passive: true });
addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (!sheet.hidden) { openSheet(false); menu.focus() } else if (!zoom.hidden) closeZoom(); else if (film) closeCase(); return }
  if (film) return caseKey(e);
});
$$('#lang button').forEach(e => e.addEventListener('click', () => switchLang(e.dataset.lang)));
$$('[data-open]').forEach(e => { e.addEventListener('click', () => openCase(e.dataset.open, e)); e.closest('article').querySelector('.pic').addEventListener('click', () => openCase(e.dataset.open, e)) });
$('#close').addEventListener('click', closeCase);
for (const [on, off] of [['pointerenter', 'pointerleave'], ['focus', 'blur']]) { $('#mail').addEventListener(on, () => { winking = true }); $('#mail').addEventListener(off, () => { winking = false }) }
addEventListener('popstate', () => {                                             // the browser may have moved the page by itself: put it back
  if (!film && history.scrollRestoration === 'auto') return;
  closeCase(); const stay = () => scrollTo({ top: landing, behavior: 'instant' }); stay(); requestAnimationFrame(stay); history.scrollRestoration = 'auto';
});

const menu = $('#menu'), sheet = $('#sheet');
function menuLabel() { menu.textContent = I18N[lang][sheet.hidden ? 'menu' : 'case_close'] }
function openSheet(on) { sheet.hidden = !on; menu.setAttribute('aria-expanded', on); menuLabel() }
menu.addEventListener('click', () => openSheet(sheet.hidden));
sheet.addEventListener('click', e => { if (e.target.closest('a')) openSheet(false) });
addEventListener('scroll', () => document.body.classList.toggle('deep', scrollY > H * .6), { passive: true });

/* the shader video loads only when it is near, and plays only while it is on screen */
const grass = $('#grass');
new IntersectionObserver(([e]) => { if (e.isIntersecting && !grass.src) { grass.src = grass.dataset.src; if (still.matches) grass.controls = true } }, { rootMargin: '600px' }).observe(grass);
new IntersectionObserver(([e]) => { if (still.matches) return; if (e.isIntersecting) grass.play().catch(() => {}); else grass.pause() }, { threshold: .3 }).observe(grass);
grass.addEventListener('click', () => { if (!grass.controls) grass.paused ? grass.play().catch(() => {}) : grass.pause() });

/* ---------------------------------------------------------------- start */
let rt;
addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => {
  const w = innerWidth, h = top_.clientHeight; if (w === W && Math.abs(h - H) < 90) return;
  finishSweep(); dropLoad();
  W = w; H = h; set.g.remove(); set = makeSet(lang); if (film) requestAnimationFrame(() => film && reel.scrollTo({ left: at * reel.clientWidth, behavior: 'instant' })); if (mode !== 'case') { mode = anchor === 'contact' ? 'valley' : 'rest'; hops = []; hop = null; b.want = 1 }
}, 140) });

try { lang = localStorage.getItem('language') } catch {}
if (!BG[lang]) { const n = (navigator.language || 'en').toLowerCase(); lang = /^zh-(tw|hk|mo|hant)/.test(n) ? 'hant' : n.startsWith('zh') ? 'zh' : n.startsWith('ja') ? 'jp' : 'en' }
W = innerWidth; H = top_.clientHeight;
$('#year').textContent = new Date().getFullYear();
settleLang(lang); $$('#lang button').forEach(e => e.setAttribute('aria-pressed', e.dataset.lang === lang));
set = makeSet(lang, true);
ballEl.style.visibility = 'visible';
requestAnimationFrame(tick);

/* The name is outline data, so it never waits for anything. The loading animation shows only if the fonts and
   covers take longer than 0.7 s, and whoever has been here in this visit, or follows a link to a section, skips the entrance. */
function arrive() {
  set.gl.forEach(o => { o.y = o.t = o.at = 0 }); const a = set.home;
  Object.assign(b, { x: a.x, y: a.y, r: a.r, want: 1 }); mode = 'rest';
}
let part = 0, seen = false;
try { seen = sessionStorage.getItem('seen') === '1'; sessionStorage.setItem('seen', '1') } catch {}
const jobs = [document.fonts.ready, ...$$('article img').map(i => i.decode().catch(() => {}))];
jobs.forEach(j => j.then(() => { part += 1 / jobs.length }));
if (slow) { const t0 = performance.now(); startLoad(() => { const p = (now - t0) / 11000; return p < 1 ? .5 * p + .5 * smooth(p) : 1 }) }
else if (seen || location.hash.length > 1 || scrollY > H * .5) { arrive(); if (location.hash.length > 1) { const e = document.getElementById(location.hash.slice(1)); e && e.scrollIntoView({ behavior: 'instant' }) } }
else Promise.race([Promise.all(jobs).then(() => true), new Promise(r => setTimeout(r, 700, false))]).then(ok => {
  if (mode !== 'boot') return;
  now = performance.now();
  if (ok || still.matches) enter(); else { const t0 = now; startLoad(() => Math.max(part > .999 ? 1 : part, clamp((now - t0) / 15000, 0, 1))) }
});
}
