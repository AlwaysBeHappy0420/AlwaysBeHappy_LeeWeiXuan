(function () {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const coarse = matchMedia("(hover: none), (pointer: coarse)").matches;
  const I = window.I18N, P = window.PROJECTS;
  const smooth = (t) => t * t * (3 - 2 * t);

  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";

  /* ------------------------------------------------------------ state */
  let lang = pickLang();
  const S = { intro: 0, hero: 1, smile: 0 };
  let langCtx = null;
  let lenis = null;

  function pickLang() {
    try { const s = localStorage.getItem("language"); if (s && I[s]) return s; } catch (e) {}
    const n = (navigator.language || "en").toLowerCase();
    if (n.startsWith("ja")) return "jp";
    if (n.startsWith("zh")) return "zh";
    return "en";
  }

  /* ------------------------------------------------------------ particles */
  const field = new ParticleField($("#field"), { reduced });
  function syncField() {
    field.a = S.intro * S.hero;
    field.b = S.smile;
  }

  async function loadFontsFor(text) {
    if (!document.fonts || !document.fonts.load) return;
    const jobs = [document.fonts.load('800 100px "Bricolage Grotesque"', text)];
    if (lang === "zh") jobs.push(document.fonts.load('800 100px "Noto Sans SC"', text));
    if (lang === "jp") jobs.push(document.fonts.load('800 100px "Noto Sans JP"', text));
    try { await Promise.race([Promise.all(jobs), new Promise((r) => setTimeout(r, 1800))]); } catch (e) {}
  }
  async function setParticleName() {
    const txt = I[lang].particleName;
    await loadFontsFor(txt);
    field.setName(txt);
  }

  /* ------------------------------------------------------------ smooth scroll */
  if (!reduced && window.Lenis) {
    lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  function scrollToEl(target) {
    if (target === "#hero") target = 0;
    const el = typeof target === "string" ? $(target) : null;
    if (lenis) lenis.scrollTo(el || target, { duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4) });
    else if (el) el.scrollIntoView({ behavior: "smooth" });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.closest("#case")) return;
    const href = a.getAttribute("href");
    if (href.length < 2) return;
    e.preventDefault();
    closeSheet();
    scrollToEl(href);
  });

  /* ------------------------------------------------------------ i18n */
  function renderLists() {
    const t = I[lang];
    $("#timeline").innerHTML = '<div class="tl-line"><i></i></div>' + t.tl.map((x) => `<li><div class="tl-d">${x.d}</div><div class="tl-t">${x.t}</div></li>`).join("");
    $("#skillRows").innerHTML = t.skills.map((s) => `<li><div class="skill-k">${s.k}</div><div class="skill-v">${s.v}</div></li>`).join("");
    $("#mindsetList").innerHTML = t.mindset.map((m) => `<li>${m}</li>`).join("");
    $("#workItems").innerHTML = t.work_items.map((m) => `<li>${m}</li>`).join("");
    $$("[data-tags]").forEach((ul) => { ul.innerHTML = t[ul.dataset.tags].map((x) => `<li>${x}</li>`).join(""); });
  }

  function splitQuote() {
    const el = $("#quote");
    const txt = I[lang].quote;
    el.textContent = "";
    el.setAttribute("aria-label", txt);
    const seg = window.Intl && Intl.Segmenter ? new Intl.Segmenter(lang === "en" ? "en" : lang === "zh" ? "zh" : "ja", { granularity: "word" }) : null;
    let last = null;
    const add = (s) => { const sp = document.createElement("span"); sp.className = "w"; sp.setAttribute("aria-hidden", "true"); sp.textContent = s; el.appendChild(sp); last = sp; };
    if (seg) {
      for (const g of seg.segment(txt)) {
        if (g.isWordLike || !last) add(g.segment);
        else if (/^\s+$/.test(g.segment)) el.appendChild(document.createTextNode(" "));
        else last.textContent += g.segment;
      }
    } else if (lang === "en") {
      txt.split(" ").forEach((w, i, a) => { add(w); if (i < a.length - 1) el.appendChild(document.createTextNode(" ")); });
    } else {
      Array.from(txt).forEach(add);
    }
  }

  function applyLang(l, first) {
    lang = l;
    const t = I[l];
    document.documentElement.lang = t.htmlLang;
    document.title = t.metaTitle;
    try { localStorage.setItem("language", l); } catch (e) {}
    $$("[data-i18n]").forEach((el) => { el.textContent = t[el.dataset.i18n]; });
    $$("[data-i18n-html]").forEach((el) => { el.innerHTML = t[el.dataset.i18nHtml]; });
    $$(".lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === l)));
    renderLists();
    splitQuote();
    buildLangTriggers();
    if (!first) { setParticleName(); if (caseKey) renderCase(caseKey, true); }
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }
  $$(".lang button").forEach((b) => b.addEventListener("click", () => { if (b.dataset.lang !== lang) applyLang(b.dataset.lang); }));

  /* ------------------------------------------------------------ triggers that depend on text */
  function buildLangTriggers() {
    if (langCtx) langCtx.revert();
    langCtx = gsap.context(() => {
      const words = $$("#quote .w");
      if (reduced) { gsap.set(words, { opacity: 1 }); return; }

      gsap.to(words, {
        opacity: 1, ease: "none", stagger: 0.12, duration: 0.5,
        scrollTrigger: { trigger: ".statement", start: "top top", end: "+=110%", pin: ".statement-pin", scrub: 0.6 },
      });

      gsap.to(".tl-line i", { scaleY: 1, ease: "none", scrollTrigger: { trigger: "#timeline", start: "top 70%", end: "bottom 60%", scrub: true } });
      $$("#timeline li").forEach((li) => {
        ScrollTrigger.create({ trigger: li, start: "top 62%", onEnter: () => li.classList.add("lit"), onLeaveBack: () => li.classList.remove("lit") });
      });
    });
  }

  /* ------------------------------------------------------------ static scroll scenes (built once) */
  function buildScenes() {
    // progress + nav state
    const nav = $("#nav");
    let hidden = false;
    ScrollTrigger.create({
      start: 0, end: "max",
      onUpdate(self) {
        gsap.set(".progress i", { scaleX: self.progress });
        nav.classList.toggle("solid", self.scroll() > 60);
        const hide = self.direction === 1 && self.scroll() > 520;
        if (hide !== hidden && (hide || self.direction === -1)) { hidden = hide; gsap.to(nav, { yPercent: hide ? -110 : 0, duration: 0.5, ease: "power3.out", overwrite: "auto" }); }
      },
    });

    const navActive = () => {
      $$("[data-section]").forEach((sec) => {
        ScrollTrigger.create({
          trigger: sec, start: "top 50%", end: "bottom 50%",
          onToggle(self) {
            if (!self.isActive) return;
            $$(".nav-links a").forEach((a) => a.classList.toggle("active", a.dataset.nav === sec.dataset.section));
          },
        });
      });
    };

    if (reduced) { navActive(); return; }

    // hero formation fades as you scroll away; foot copy leaves
    ScrollTrigger.create({
      trigger: "#hero", start: "top top", end: "75% top", scrub: true,
      onUpdate(self) { S.hero = 1 - smooth(self.progress); syncField(); },
    });
    gsap.to(".hero-foot", { opacity: 0, y: -50, ease: "none", scrollTrigger: { trigger: "#hero", start: "top top", end: "45% top", scrub: true } });

    // marquee with scroll-velocity
    const track = $(".marquee-track");
    const loop = gsap.to(track, { xPercent: -50, repeat: -1, duration: 42, ease: "none" });
    let boost = 0, dirSign = 1, skew = 0;
    const setSkew = gsap.quickSetter(track, "skewX", "deg");
    ScrollTrigger.create({
      trigger: ".marquee", start: "top bottom", end: "bottom top",
      onUpdate(self) { boost = Math.max(boost, Math.min(Math.abs(self.getVelocity()) / 260, 9)); dirSign = self.direction || dirSign; },
    });
    gsap.ticker.add(() => {
      boost *= 0.94;
      loop.timeScale(dirSign * (1 + boost));
      const target = -dirSign * Math.min(boost * 1.6, 12);
      skew += (target - skew) * 0.12;
      setSkew(skew);
    });

    // project stack
    const panels = $$(".panel");
    panels.forEach((p, i) => {
      gsap.fromTo($("img", p), { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: p, start: "top bottom", end: "bottom top", scrub: true } });
      const next = panels[i + 1];
      if (next) {
        const st = { trigger: next, start: "top bottom", end: "top 11%", scrub: true };
        gsap.to(p, { scale: 0.94, ease: "none", scrollTrigger: st });
        gsap.to($(".panel-shade", p), { opacity: 0.6, ease: "none", scrollTrigger: st });
      }
    });

    // current work: video unmasks, title lifts
    const vid = $("#shaderVideo");
    const inset = innerWidth < 720 ? "inset(34% 7% 34% 7% round 22px)" : "inset(30% 30% 30% 30% round 28px)";
    const tl = gsap.timeline({ scrollTrigger: { trigger: ".work-pin", start: "top top", end: "+=140%", pin: true, scrub: 0.5, anticipatePin: 1 } });
    tl.fromTo(".work-frame", { clipPath: inset }, { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "power2.inOut", duration: 1 }, 0)
      .fromTo(vid, { scale: 1.35 }, { scale: 1, ease: "none", duration: 1 }, 0)
      .to(".work-title", { y: "-30vh", scale: 0.52, ease: "power2.inOut", duration: 1 }, 0.1)
      .to(".work-caption", { opacity: 1, duration: 0.4 }, 0.75);
    ScrollTrigger.create({ trigger: ".work", start: "top 250%", once: true, onEnter() { vid.src = vid.dataset.src; vid.load(); } });
    ScrollTrigger.create({
      trigger: ".work-pin", start: "top bottom", end: "bottom top",
      onToggle(self) { if (!vid.src) return; if (self.isActive) vid.play().catch(() => {}); else vid.pause(); },
    });

    // Created after the pinned scene on purpose: triggers below a pin must be refreshed after it.
    // smile gathers when contact arrives
    ScrollTrigger.create({
      trigger: "#contact", start: "top 88%", end: "top 15%", scrub: true,
      onUpdate(self) { S.smile = smooth(self.progress); syncField(); },
    });

    navActive();
  }

  /* ------------------------------------------------------------ cursor + magnetic */
  if (!coarse) {
    const cur = $(".cursor");
    const xTo = gsap.quickTo(cur, "x", { duration: 0.35, ease: "power3" });
    const yTo = gsap.quickTo(cur, "y", { duration: 0.35, ease: "power3" });
    window.addEventListener("pointermove", (e) => {
      cur.classList.add("on");
      xTo(e.clientX); yTo(e.clientY);
      cur.classList.toggle("hover", !!e.target.closest("a, button, .panel, .lang"));
    }, { passive: true });
    document.addEventListener("mouseleave", () => cur.classList.remove("on"));

    if (!reduced) {
      $$("[data-magnetic]").forEach((el) => {
        const xt = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" });
        const yt = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" });
        el.addEventListener("pointermove", (e) => {
          const r = el.getBoundingClientRect();
          xt((e.clientX - (r.left + r.width / 2)) * 0.3);
          yt((e.clientY - (r.top + r.height / 2)) * 0.3);
        });
        el.addEventListener("pointerleave", () => { xt(0); yt(0); });
      });
    }
  }

  /* ------------------------------------------------------------ mobile sheet */
  const sheet = $("#sheet"), menuBtn = $(".menu-btn");
  function closeSheet() { sheet.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); sheet.setAttribute("aria-hidden", "true"); }
  menuBtn.addEventListener("click", () => {
    const open = !sheet.classList.contains("open");
    sheet.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    sheet.setAttribute("aria-hidden", String(!open));
  });

  /* ------------------------------------------------------------ case study overlay */
  const caseEl = $("#case"), scroller = $("#caseScroll");
  let caseKey = null, opener = null, io = null, vio = null;
  const X_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';

  function renderCase(key, keepScroll) {
    const d = P[key].langs[lang], media = P[key].media, ui = I[lang];
    const keep = keepScroll ? scroller.scrollTop : 0;
    const other = key === "AXERAS" ? "VirtualEscape" : "AXERAS";

    const cut = d.intro.indexOf("<h4>");
    let lead = cut > -1 ? d.intro.slice(0, cut) : d.intro;
    let rest = cut > -1 ? d.intro.slice(cut) : "";
    rest = rest.replace(/<br>/g, "").replace(/<\/a>\s*<a href/g, "</a> <a href").replace(/(<\/ul>)((?:\s*<a href[^>]*>.*?<\/a>)+)/s, '$1<p class="links">$2</p>');
    const jump = d.codeLink ? `<p class="codejump"><a data-jump="Code">${d.codeLink}</a></p>` : "";

    const figs = media.map((src, i) => {
      const chap = d.chapter && d.chapter.at === i ? `<div class="chapter" id="Code"><h3>${d.chapter.title}</h3></div>` : "";
      const m = /\.mp4$/i.test(src)
        ? `<video controls muted loop playsinline preload="none" data-src="${src}"></video>`
        : `<img src="${src}" alt="" loading="lazy" decoding="async">`;
      return `${chap}<figure class="fig"><div class="fig-media">${m}</div><figcaption>${d.desc[i] || ""}</figcaption></figure>`;
    }).join("");

    scroller.innerHTML =
      `<div class="case-top"><span class="name">${d.title}</span><button class="case-x" type="button" data-close>${ui.case_close}${X_SVG}</button></div>` +
      `<header class="case-hero"><h2 class="case-title">${d.title}</h2></header>` +
      `<div class="case-intro"><div class="lead">${lead}</div><div class="rest">${rest}${jump}</div></div>` +
      `<div class="figs">${figs}</div>` +
      `<footer class="case-end"><button class="case-next" type="button" data-next="${other}"><small>${ui.case_next}</small>${P[other].langs[lang].title}</button><button class="case-x" type="button" data-close>${ui.case_close}${X_SVG}</button></footer>`;
    caseEl.setAttribute("aria-label", d.title);
    scroller.scrollTop = keep;
    observeCase();
  }

  function observeCase() {
    if (io) io.disconnect();
    if (vio) vio.disconnect();
    io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { root: scroller, threshold: 0.12 });
    $$(".fig", scroller).forEach((f) => io.observe(f));
    vio = new IntersectionObserver((es) => es.forEach((e) => {
      const v = e.target;
      if (e.isIntersecting) { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); } else v.pause();
    }), { root: scroller, threshold: 0.4 });
    $$("video", scroller).forEach((v) => vio.observe(v));
  }

  function openCase(key, ev) {
    if (caseKey) return;
    caseKey = key;
    opener = document.activeElement;
    renderCase(key);
    const x = ev && ev.clientX ? ev.clientX : innerWidth / 2;
    const y = ev && ev.clientY ? ev.clientY : innerHeight / 2;
    const R = Math.hypot(innerWidth, innerHeight);
    caseEl.classList.add("open");
    caseEl.setAttribute("aria-hidden", "false");
    if (lenis) lenis.stop(); else document.body.style.overflow = "hidden";
    field.pause();
    history.pushState({ case: key }, "");
    gsap.fromTo(caseEl, { clipPath: `circle(0px at ${x}px ${y}px)` }, {
      clipPath: `circle(${R}px at ${x}px ${y}px)`, duration: reduced ? 0.01 : 1.05, ease: "power3.inOut",
      onComplete() { caseEl.style.clipPath = "none"; const b = $(".case-x", caseEl); if (b) b.focus({ preventScroll: true }); },
    });
    if (!reduced) gsap.from(".case-title", { yPercent: 35, opacity: 0, duration: 1.1, delay: 0.4, ease: "power3.out" });
  }

  function finishClose() {
    caseEl.classList.remove("open");
    caseEl.setAttribute("aria-hidden", "true");
    scroller.innerHTML = "";
    if (io) io.disconnect();
    if (vio) vio.disconnect();
    caseKey = null;
    if (lenis) lenis.start(); else document.body.style.overflow = "";
    field.resume();
    if (opener && opener.focus) opener.focus({ preventScroll: true });
  }
  function doClose() {
    if (!caseKey) return;
    $$("video", scroller).forEach((v) => v.pause());
    const R = Math.hypot(innerWidth, innerHeight);
    gsap.fromTo(caseEl, { clipPath: `circle(${R}px at 50% 50%)` }, { clipPath: "circle(0px at 50% 50%)", duration: reduced ? 0.01 : 0.8, ease: "power3.inOut", onComplete: finishClose });
  }
  function requestClose() {
    if (history.state && history.state.case) history.back(); else doClose();
  }
  window.addEventListener("popstate", () => { if (caseKey) doClose(); });

  document.addEventListener("click", (e) => {
    const open = e.target.closest("[data-open]");
    if (open) { openCase(open.dataset.open, e); return; }
    const panel = e.target.closest(".panel");
    if (panel && !e.target.closest("a")) { openCase(panel.dataset.project, e); return; }
    if (!caseKey) return;
    if (e.target.closest("[data-close]")) { requestClose(); return; }
    const nx = e.target.closest("[data-next]");
    if (nx) {
      caseKey = nx.dataset.next;
      history.replaceState({ case: caseKey }, "");
      renderCase(caseKey);
      scroller.scrollTo({ top: 0 });
      return;
    }
    const j = e.target.closest("[data-jump]");
    if (j) {
      const t = $("#" + j.dataset.jump, scroller);
      if (t) scroller.scrollTo({ top: scroller.scrollTop + t.getBoundingClientRect().top - 70, behavior: reduced ? "auto" : "smooth" });
    }
  });
  document.addEventListener("keydown", (e) => {
    if (!caseKey) return;
    if (e.key === "Escape") { requestClose(); return; }
    if (e.key === "Tab") {
      const f = $$('button, a[href], [data-jump]', caseEl).filter((el) => el.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  let railRaf = 0;
  scroller.addEventListener("scroll", () => {
    if (railRaf) return;
    railRaf = requestAnimationFrame(() => {
      railRaf = 0;
      const max = scroller.scrollHeight - scroller.clientHeight;
      let rail = $(".case-rail", caseEl);
      if (!rail) { rail = document.createElement("div"); rail.className = "case-rail"; rail.innerHTML = "<i></i>"; caseEl.appendChild(rail); }
      gsap.set($("i", rail), { scaleY: max > 0 ? scroller.scrollTop / max : 0 });
    });
  }, { passive: true });

  /* ------------------------------------------------------------ boot */
  $("#year").textContent = new Date().getFullYear();
  applyLang(lang, true);
  buildScenes();

  async function boot() {
    await setParticleName();
    field.start();
    if (reduced) { S.intro = 1; syncField(); return; }
    gsap.set(".nav", { yPercent: -100, opacity: 0 });
    gsap.set([".hero-desc", ".hero .btn", ".hero-scroll"], { opacity: 0, y: 24 });
    gsap.to(S, { intro: 1, duration: 2.8, delay: 0.2, ease: "power3.inOut", onUpdate: syncField });
    gsap.to(".nav", { yPercent: 0, opacity: 1, duration: 1, delay: 1.5, ease: "power3.out" });
    gsap.to([".hero-desc", ".hero .btn", ".hero-scroll"], { opacity: 1, y: 0, duration: 1.1, stagger: 0.14, delay: 1.9, ease: "power3.out" });
  }
  boot();
  window.addEventListener("load", () => ScrollTrigger.refresh());
})();
