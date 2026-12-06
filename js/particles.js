/*
 * ParticleField – one fixed canvas for the whole page.
 *  - a: weight of the "name" formation (hero)
 *  - b: weight of the "smile" formation (contact)
 *  - when both are 0 the particles drift as fireflies, reacting to scroll + pointer.
 */
(function () {
  const TAU = Math.PI * 2;
  const FIREFLY = [255, 212, 100];
  const MINT = [143, 230, 196];

  function makeSprite(rgb) {
    const s = 64, c = document.createElement("canvas");
    c.width = c.height = s;
    const g = c.getContext("2d");
    const grd = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    grd.addColorStop(0, `rgba(${rgb},1)`);
    grd.addColorStop(0.22, `rgba(${rgb},0.45)`);
    grd.addColorStop(1, `rgba(${rgb},0)`);
    g.fillStyle = grd;
    g.fillRect(0, 0, s, s);
    return c;
  }

  class ParticleField {
    constructor(canvas, { reduced = false } = {}) {
      this.c = canvas;
      this.ctx = canvas.getContext("2d");
      this.reduced = reduced;
      this.mobile = window.matchMedia("(max-width: 720px)").matches;
      this.N = this.mobile ? 2400 : 6000;
      this.n = this.N; // active count (adaptive)
      this.dprMax = this.mobile ? 1.5 : 2;
      this.a = 0;
      this.b = 0;
      this.dim = 1;
      this.nameText = "Lee Wei Xuan";
      this.mouse = { x: -9999, y: -9999 };
      this.t = 0;
      this.scrollY = 0;
      this.lastScrollY = 0;
      this.running = false;
      this.frameAvg = 16;
      this.frameCount = 0;
      this.sprites = [makeSprite(FIREFLY), makeSprite(MINT)];
      this.W = 0;
      this.H = 0;

      const N = this.N;
      this.x = new Float32Array(N);
      this.y = new Float32Array(N);
      this.vx = new Float32Array(N);
      this.vy = new Float32Array(N);
      this.hax = new Float32Array(N);
      this.hay = new Float32Array(N);
      this.hbx = new Float32Array(N);
      this.hby = new Float32Array(N);
      this.hasA = new Uint8Array(N);
      this.hasB = new Uint8Array(N);
      this.dep = new Float32Array(N);
      this.ph = new Float32Array(N);
      this.tone = new Uint8Array(N);
      this.permB = new Uint32Array(N);

      for (let i = 0; i < N; i++) {
        this.dep[i] = Math.random();
        this.ph[i] = Math.random() * TAU;
        this.tone[i] = Math.random() < 0.28 ? 1 : 0;
        this.permB[i] = i;
      }
      for (let i = N - 1; i > 0; i--) {
        const j = (Math.random() * (i + 1)) | 0;
        const tmp = this.permB[i];
        this.permB[i] = this.permB[j];
        this.permB[j] = tmp;
      }

      this._bind();
      this.resize(true);
    }

    _bind() {
      const m = this.mouse;
      window.addEventListener("pointermove", (e) => { m.x = e.clientX; m.y = e.clientY; }, { passive: true });
      window.addEventListener("pointerdown", (e) => { m.x = e.clientX; m.y = e.clientY; }, { passive: true });
      window.addEventListener("pointerup", (e) => { if (e.pointerType !== "mouse") { m.x = m.y = -9999; } }, { passive: true });
      document.addEventListener("mouseleave", () => { m.x = m.y = -9999; });
      let rt;
      window.addEventListener("resize", () => {
        clearTimeout(rt);
        rt = setTimeout(() => this.resize(false), 160);
      });
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) this.pause(); else this.resume();
      });
    }

    resize(first) {
      const W = window.innerWidth, H = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, this.dprMax);
      const ow = this.W || W, oh = this.H || H;
      this.W = W; this.H = H; this.dpr = dpr;
      this.c.width = Math.round(W * dpr);
      this.c.height = Math.round(H * dpr);
      this.c.style.width = W + "px";
      this.c.style.height = H + "px";
      if (first) {
        for (let i = 0; i < this.N; i++) {
          this.x[i] = Math.random() * W;
          this.y[i] = Math.random() * H;
        }
      } else {
        const sx = W / ow, sy = H / oh;
        for (let i = 0; i < this.N; i++) { this.x[i] *= sx; this.y[i] *= sy; }
      }
      this.buildTargets();
      if (this.reduced) this.snapAndDraw();
    }

    /* ---------- targets ---------- */
    _sample(draw) {
      const W = this.W, H = this.H;
      const off = document.createElement("canvas");
      off.width = W; off.height = H;
      const g = off.getContext("2d", { willReadFrequently: true });
      g.fillStyle = "#fff"; g.strokeStyle = "#fff";
      draw(g, W, H);
      const data = g.getImageData(0, 0, W, H).data;
      const pts = [];
      for (let y = 0; y < H; y += 2) {
        for (let x = 0; x < W; x += 2) {
          if (data[(y * W + x) * 4 + 3] > 128) pts.push(x + Math.random() * 2, y + Math.random() * 2);
        }
      }
      const n = pts.length / 2;
      const idx = new Uint32Array(n);
      for (let i = 0; i < n; i++) idx[i] = i;
      for (let i = n - 1; i > 0; i--) {
        const j = (Math.random() * (i + 1)) | 0;
        const t = idx[i]; idx[i] = idx[j]; idx[j] = t;
      }
      const out = new Float32Array(n * 2);
      for (let i = 0; i < n; i++) { out[2 * i] = pts[2 * idx[i]]; out[2 * i + 1] = pts[2 * idx[i] + 1]; }
      return out;
    }

    _drawName(g, W, H) {
      const txt = this.nameText;
      const cjk = /[^\u0000-\u024f]/.test(txt);
      const fam = '"Bricolage Grotesque","Noto Sans SC","Noto Sans JP","Hiragino Sans","Microsoft YaHei",sans-serif';
      const words = txt.split(" ");
      const lines = W < 720 && words.length >= 3 ? [words.slice(0, 2).join(" "), words.slice(2).join(" ")] : [txt];
      g.textAlign = "center"; g.textBaseline = "middle";
      g.font = `800 100px ${fam}`;
      let widest = 0;
      for (const l of lines) widest = Math.max(widest, g.measureText(l).width);
      const maxW = W * (W < 720 ? 0.88 : 0.82);
      let fs = (maxW / widest) * 100;
      fs = Math.min(fs, (H * (cjk ? 0.36 : 0.3)) / lines.length * (lines.length > 1 ? 1.15 : 1));
      g.font = `800 ${fs}px ${fam}`;
      const lh = fs * 0.98;
      const cy = H * 0.42 - ((lines.length - 1) * lh) / 2;
      lines.forEach((l, i) => g.fillText(l, W / 2, cy + i * lh));
    }

    _drawSmile(g, W, H) {
      const R = Math.min(W * 0.3, H * 0.19);
      const cx = W / 2, cy = H * 0.27;
      g.lineCap = "round";
      g.lineWidth = R * 0.1;
      g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.stroke();
      g.beginPath(); g.arc(cx - R * 0.36, cy - R * 0.2, R * 0.1, 0, TAU); g.fill();
      g.beginPath(); g.arc(cx + R * 0.36, cy - R * 0.2, R * 0.1, 0, TAU); g.fill();
      g.beginPath(); g.arc(cx, cy + R * 0.02, R * 0.58, 0.2 * Math.PI, 0.8 * Math.PI); g.stroke();
    }

    buildTargets() {
      const N = this.N;
      const A = this._sample((g, W, H) => this._drawName(g, W, H));
      const TA = A.length / 2;
      for (let i = 0; i < N; i++) {
        if (i < TA) { this.hax[i] = A[2 * i]; this.hay[i] = A[2 * i + 1]; this.hasA[i] = 1; }
        else this.hasA[i] = 0;
      }
      const B = this._sample((g, W, H) => this._drawSmile(g, W, H));
      const TB = B.length / 2;
      for (let i = 0; i < N; i++) {
        const k = this.permB[i];
        if (k < TB) { this.hbx[i] = B[2 * k]; this.hby[i] = B[2 * k + 1]; this.hasB[i] = 1; }
        else this.hasB[i] = 0;
      }
    }

    setName(text) {
      this.nameText = text;
      this.buildTargets();
      if (this.reduced) this.snapAndDraw();
    }

    /* ---------- simulation ---------- */
    step(dt) {
      const s = Math.min(dt / 16.667, 2.5);
      this.t += dt;
      const tt = this.t, n = this.n;
      const { x, y, vx, vy, hax, hay, hbx, hby, hasA, hasB, dep, ph } = this;
      const A = this.a, B = this.b, W = this.W, H = this.H;
      const form = Math.max(A, B);
      const sd = this.scrollY - this.lastScrollY;
      this.lastScrollY = this.scrollY;
      const par = -Math.max(-60, Math.min(60, sd)) * 0.32;
      const fr = Math.pow(0.968 - 0.13 * form, s);
      const kA = 0.05 * A * s, kB = 0.05 * B * s;
      const mx = this.mouse.x, my = this.mouse.y;
      const R = this.mobile ? 70 : 120, R2 = R * R;
      const heroY = this.scrollY * 0.5;
      const ambBase = 0.022 * (1 - form * 0.92);
      const rise = 0.006 * (1 - form);

      for (let i = 0; i < n; i++) {
        const px = x[i], py = y[i];
        let ax = 0, ay = 0;

        const f = Math.sin(px * 0.0021 + tt * 0.00031 + ph[i] * 0.2) + Math.cos(py * 0.0027 - tt * 0.00023) + Math.sin((px + py) * 0.0012 + tt * 0.0002);
        const ang = f * 1.7;
        const amb = ambBase * (0.4 + dep[i]);
        ax += Math.cos(ang) * amb;
        ay += Math.sin(ang) * amb - rise;

        if (kA > 0.0001 && hasA[i]) { ax += (hax[i] - px) * kA / s; ay += (hay[i] - heroY - py) * kA / s; }
        if (kB > 0.0001 && hasB[i]) { ax += (hbx[i] - px) * kB / s; ay += (hby[i] - py) * kB / s; }

        const dx = px - mx, dy = py - my, d2 = dx * dx + dy * dy;
        if (d2 < R2) {
          const d = Math.sqrt(d2) + 0.001;
          let k = 1 - d / R; k = k * k * (1.2 + form * 2.4);
          ax += (dx / d) * k;
          ay += (dy / d) * k;
        }

        let nvx = (vx[i] + ax * s) * fr;
        let nvy = (vy[i] + ay * s) * fr;
        let nx = px + nvx * s;
        let ny = py + nvy * s + par * (0.2 + dep[i] * 0.8) * (1 - form);

        if (form < 0.25) {
          if (nx < -30) nx = W + 30; else if (nx > W + 30) nx = -30;
          if (ny < -30) ny = H + 30; else if (ny > H + 30) ny = -30;
        }
        vx[i] = nvx; vy[i] = nvy; x[i] = nx; y[i] = ny;
      }
    }

    draw() {
      const ctx = this.ctx, n = this.n;
      const { x, y, dep, ph, tone } = this;
      const form = Math.max(this.a, this.b);
      const tt = this.t * 0.0016;
      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      ctx.clearRect(0, 0, this.W, this.H);
      ctx.globalCompositeOperation = "lighter";
      const base = (0.34 + 0.55 * form) * this.dim;
      const col = ["rgb(255,212,100)", "rgb(143,230,196)"];
      for (let tn = 0; tn < 2; tn++) {
        ctx.fillStyle = col[tn];
        for (let i = 0; i < n; i++) {
          if (tone[i] !== tn) continue;
          const tw = 0.65 + 0.35 * Math.sin(tt + ph[i] * 3);
          const sz = (0.9 + dep[i] * 1.5) * (1 + form * 0.2);
          ctx.globalAlpha = base * tw;
          ctx.fillRect(x[i] - sz / 2, y[i] - sz / 2, sz, sz);
        }
      }
      const gl = 0.2 * (1 - form * 0.6) * this.dim;
      for (let i = 0; i < n; i += 9) {
        const tw = 0.6 + 0.4 * Math.sin(tt * 0.8 + ph[i] * 5);
        const sz = 16 + dep[i] * 22;
        ctx.globalAlpha = gl * tw + 0.04;
        ctx.drawImage(this.sprites[tone[i]], x[i] - sz / 2, y[i] - sz / 2, sz, sz);
      }
      ctx.globalAlpha = 1;
    }

    snapAndDraw() {
      for (let i = 0; i < this.n; i++) {
        if (this.hasA[i]) { this.x[i] = this.hax[i]; this.y[i] = this.hay[i]; }
      }
      this.a = 1; this.b = 0;
      this.draw();
    }

    /* ---------- loop ---------- */
    start() {
      if (this.reduced) { this.snapAndDraw(); return; }
      this.resume();
    }
    pause() { this.running = false; }
    resume() {
      if (this.reduced || this.running) return;
      this.running = true;
      let last = performance.now();
      const loop = (now) => {
        if (!this.running) return;
        const dt = Math.min(now - last, 50);
        last = now;
        this.scrollY = window.scrollY;
        this.step(dt);
        this.draw();
        // adaptive quality: drop particles on slow devices
        this.frameAvg = this.frameAvg * 0.95 + dt * 0.05;
        if (++this.frameCount % 90 === 0 && this.frameAvg > 27 && this.n > 1200) {
          this.n = Math.max(1200, Math.floor(this.n * 0.75));
        }
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    }
  }

  window.ParticleField = ParticleField;
})();
