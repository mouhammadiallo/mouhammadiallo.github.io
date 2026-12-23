/* Mouvements du site : défilement doux (Lenis), en-tête, menu mobile, entrées de texte (SplitText),
   topologie animée, compétences dépliables, parcours, compteurs. Tout s'arrête si l'utilisateur
   a demandé à réduire les animations. */
(function () {
  'use strict';
  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasGsap = typeof window.gsap !== 'undefined';
  window.__ok = true;

  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function show() { $$('[data-split],[data-fade],[data-reveal],[data-lines],[data-words]').forEach(function (n) { n.style.visibility = 'visible'; }); }


  /* ---------- Heure de Dakar dans la barre du haut ---------- */
  var clocks = $$('[data-clock]');
  if (clocks.length) {
    var fmt = new Intl.DateTimeFormat('fr-FR', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Dakar' });
    var tick = function () { var t = fmt.format(new Date()); clocks.forEach(function (c) { c.textContent = t; }); };
    tick(); setInterval(tick, 15000);
  }

  /* ---------- Thème sombre ou clair (mémorisé) ---------- */
  $$('[data-theme-toggle]').forEach(function (b) {
    var label = function () { b.setAttribute('aria-label', root.dataset.theme === 'clair' ? 'Passer en thème sombre' : 'Passer en thème clair'); };
    label();
    b.addEventListener('click', function () {
      var next = root.dataset.theme === 'clair' ? 'sombre' : 'clair';
      root.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch (e) {}
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', next === 'clair' ? '#fafafa' : '#0a0a0a');
      label();
    });
  });
  if (root.dataset.theme === 'clair') { var m0 = document.querySelector('meta[name="theme-color"]'); if (m0) m0.setAttribute('content', '#fafafa'); }

  /* ---------- Menu mobile (fonctionne même sans GSAP) ---------- */
  var sheet = $('.sheet'), openBtn = $('.header .menu-btn'), lenis = null;
  function setMenu(open) {
    if (!sheet) return;
    sheet.classList.toggle('is-open', open);
    openBtn.setAttribute('aria-expanded', String(open));
    root.style.overflow = open ? 'hidden' : '';
    if (lenis) open ? lenis.stop() : lenis.start();
    if (open) {
      $('[data-close]', sheet).focus();
      if (hasGsap && !reduce) gsap.fromTo($$('.sheet__links a, .sheet__foot a', sheet), { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: .5, stagger: .05, ease: 'power3.out', delay: .1 });
    } else openBtn.focus({ preventScroll: true });
  }
  if (sheet) {
    openBtn.addEventListener('click', function () { setMenu(true); });
    $('[data-close]', sheet).addEventListener('click', function () { setMenu(false); });
    $$('.sheet__links a, .sheet__foot a', sheet).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && sheet.classList.contains('is-open')) setMenu(false); });
  }

  /* ---------- Compétences dépliables ---------- */
  $$('.skill').forEach(function (li) {
    var btn = $('.skill__btn', li), panel = $('.skill__panel', li);
    btn.addEventListener('click', function () {
      var open = !li.classList.contains('is-open');
      li.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
      if (!hasGsap || reduce) { panel.hidden = !open; return; }
      if (open) {
        panel.hidden = false;
        gsap.fromTo(panel, { height: 0 }, { height: 'auto', duration: .45, ease: 'power3.out', onComplete: function () { ScrollTrigger.refresh(); } });
        gsap.fromTo($$('.skill__body > *, .skill__proj a', panel), { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: .4, stagger: .04, delay: .08 });
      } else {
        gsap.to(panel, { height: 0, duration: .35, ease: 'power2.inOut', onComplete: function () { panel.hidden = true; panel.style.height = ''; ScrollTrigger.refresh(); } });
      }
    });
  });

  /* ---------- Scènes 3D (Three.js) ---------- */
  var me = document.querySelector('script[src*="assets/js/main.js"]');
  var base = me ? me.getAttribute('src').replace('assets/js/main.js', '') : '';
  window.__webgl = (function () { try { var c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } })();
  if (window.Scenes && window.__webgl) Scenes.mountAll({ base: base, reduce: reduce });

  if (!hasGsap) { show(); return; }
  gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, MotionPathPlugin);

  if (reduce) {
    show();
    if (window.Illus) Illus.init(true);
    $$('[data-route]').forEach(function (r) { r.classList.add('is-static'); $$('.hop', r).forEach(function (h) { h.classList.add('is-on'); }); });
    return;
  }

  /* ---------- Défilement doux ---------- */
  if (window.Lenis) {
    lenis = new Lenis({ lerp: .11, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"], a[href*="index.html#"]').forEach(function (a) {
      var id = a.getAttribute('href').split('#')[1];
      var here = a.getAttribute('href').charAt(0) === '#';
      if (!here || !id) return;
      a.addEventListener('click', function (e) {
        var t = document.getElementById(id);
        if (!t) return;
        e.preventDefault();
        lenis.scrollTo(t, { duration: 1.2 });
        history.replaceState(null, '', '#' + id);
      });
    });
    /* Arrivée depuis une page projet (index.html#section) : se placer sous l'en-tête une fois la page prête. */
    if (location.hash.length > 1) {
      var cible = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (cible) window.addEventListener('load', function () { setTimeout(function () { ScrollTrigger.refresh(); lenis.scrollTo(cible, { immediate: true }); }, 60); });
    }
  }

  /* ---------- Barre de progression et en-tête ---------- */
  var bar = $('.progress'), header = $('.header'), lastY = 0;
  gsap.set(bar, { scaleX: 0, transformOrigin: '0 50%' });
  ScrollTrigger.create({
    start: 0, end: 'max',
    onUpdate: function (self) {
      gsap.set(bar, { scaleX: self.progress });
      var y = self.scroll();
      header.classList.toggle('is-scrolled', y > 8);
      header.classList.toggle('is-hidden', y > 320 && y > lastY && !sheet.classList.contains('is-open'));
      lastY = y;
    }
  });

  /* Lien actif de la navigation */
  $$('.nav a').forEach(function (a) {
    var id = a.getAttribute('href').split('#')[1], sec = id && document.getElementById(id);
    if (!sec) return;
    ScrollTrigger.create({ trigger: sec, start: 'top 45%', end: 'bottom 45%', onToggle: function (s) { a.classList.toggle('is-active', s.isActive); } });
  });

  /* ---------- Entrées de texte ---------- */
  document.fonts.ready.then(function () {
    $$('[data-split]').forEach(function (h) {
      h.style.visibility = 'visible';
      var split = SplitText.create(h, { type: 'words,lines', mask: 'lines', wordsClass: 'w', aria: 'auto' });
      var tl = gsap.timeline({ delay: .15 });
      tl.from(split.words, { yPercent: 110, duration: .9, stagger: .045, ease: 'expo.out' });
      var em = $('em', h);
      if (em) tl.fromTo(em, { '--u': 0 }, { '--u': 1, duration: .8, ease: 'power2.inOut' }, '-=.3');
    });
    $$('[data-lines]').forEach(function (h) {
      h.style.visibility = 'visible';
      var split = SplitText.create(h, { type: 'lines', mask: 'lines', linesClass: 'line' });
      gsap.from(split.lines, { yPercent: 105, duration: .9, ease: 'expo.out', stagger: .08, scrollTrigger: { trigger: h, start: 'top 88%' } });
    });
    $$('[data-words]').forEach(function (p) {
      p.style.visibility = 'visible';
      var split = SplitText.create(p, { type: 'words', wordsClass: 'word' });
      gsap.fromTo(split.words, { opacity: .12 }, { opacity: 1, stagger: .05, ease: 'none', scrollTrigger: { trigger: p, start: 'top 80%', end: 'bottom 55%', scrub: true } });
    });
    ScrollTrigger.refresh();
  });

  $$('[data-fade]').forEach(function (n) {
    gsap.fromTo(n, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: .8, ease: 'power3.out', delay: n.closest('.hero,.p-hero') ? .55 : 0, scrollTrigger: { trigger: n, start: 'top 92%' } });
  });
  $$('[data-reveal]').forEach(function (n) {
    gsap.fromTo(n, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: n, start: 'top 88%' } });
  });

  /* ---------- Repères : barres qui se chargent ---------- */
  $$('.mark').forEach(function (m, i) {
    gsap.fromTo($('.mark__bar', m), { scaleX: 0 }, { scaleX: 1, transformOrigin: '0 50%', duration: 1.1, ease: 'power3.inOut', delay: i * .12, scrollTrigger: { trigger: m, start: 'top 90%' } });
    gsap.from(m, { y: 24, opacity: 0, duration: .7, delay: i * .1, scrollTrigger: { trigger: m, start: 'top 92%' } });
  });

  /* ---------- Portrait en parallaxe ---------- */
  $$('[data-parallax] img').forEach(function (img) {
    gsap.fromTo(img, { yPercent: -9 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: img.parentNode, start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.from(img.parentNode, { clipPath: 'inset(100% 0 0 0)', duration: 1.2, ease: 'expo.inOut', scrollTrigger: { trigger: img.parentNode, start: 'top 85%' } });
  });

  /* ---------- Compétences : chaque technologie entre avec son logo ---------- */
  $$('.techs').forEach(function (ul) {
    gsap.from($$('.tech', ul), { y: 18, opacity: 0, duration: .55, stagger: .05, ease: 'power3.out', scrollTrigger: { trigger: ul, start: 'top 85%' } });
    gsap.from($$('.logo', ul), { scale: .4, rotate: -20, duration: .6, stagger: .05, ease: 'back.out(2.2)', scrollTrigger: { trigger: ul, start: 'top 85%' } });
  });
  $$('.domain__name').forEach(function (h) { gsap.from(h, { x: -14, opacity: 0, duration: .6, ease: 'power3.out', scrollTrigger: { trigger: h, start: 'top 88%' } }); });
  $$('.stack').forEach(function (st) { gsap.from(st.children, { y: 8, opacity: 0, duration: .4, stagger: .04, scrollTrigger: { trigger: st, start: 'top 92%' } }); });

  /* ---------- Fil de lecture : un câble relie les sections, un paquet suit le lecteur ---------- */
  var tm = $('.has-thread'), thread = tm && $('.thread', tm);
  if (thread) {
    var NS = 'http://www.w3.org/2000/svg', bg = $('.thread__bg', thread), fill = $('.thread__fill', thread), pkt = $('.thread__pkt', thread);
    var COL = { 'a-propos': 'var(--signal)', competences: 'var(--amber)', projets: 'var(--ok)', formation: 'var(--violet)', certifications: 'var(--signal)', engagements: 'var(--amber)' };
    var marks = [], X = 0, Y0 = 0, Y1 = 0;
    var update = function () {
      var mr = tm.getBoundingClientRect(), y = Math.max(Y0, Math.min(Y1, innerHeight * .55 - mr.top));
      fill.setAttribute('d', 'M' + X + ' ' + Y0 + ' V' + y);
      pkt.setAttribute('cx', X); pkt.setAttribute('cy', y);
      var col = 'var(--signal)';
      marks.forEach(function (m) { var on = m.y <= y; m.el.classList.toggle('is-on', on); if (on) col = m.col; });
      pkt.style.fill = col; fill.style.stroke = col;
    };
    var layout = function () {
      marks.forEach(function (m) { thread.removeChild(m.el); });
      marks = [];
      var mr = tm.getBoundingClientRect(), h1 = $('.hero h1', tm).getBoundingClientRect();
      X = Math.max(10, h1.left - mr.left - (innerWidth >= 1024 ? 30 : 16));
      Y0 = $('.hero__kicker', tm).getBoundingClientRect().top - mr.top + 8;
      Y1 = $('#contact', tm).getBoundingClientRect().top - mr.top;
      $$('.section .h2, .domain__name, .others-title', tm).forEach(function (h) {
        var r = h.getBoundingClientRect(), sec = h.closest('section'), big = h.classList.contains('h2');
        var col = COL[sec && sec.id] || 'var(--signal)';
        var c = document.createElementNS(NS, 'circle');
        var cy = r.top - mr.top + Math.min(r.height, 40) / 2;
        c.setAttribute('class', 'node'); c.setAttribute('cx', X); c.setAttribute('cy', cy); c.setAttribute('r', big ? 7 : 5);
        c.style.setProperty('--c', col);
        thread.insertBefore(c, pkt);
        marks.push({ el: c, y: cy, col: col });
      });
      bg.setAttribute('d', 'M' + X + ' ' + Y0 + ' V' + Y1);
      update();
    };
    ScrollTrigger.create({ start: 0, end: 'max', onUpdate: update });
    ScrollTrigger.addEventListener('refresh', layout);
    layout();
  }


  /* ---------- Parcours : la ligne se remplit au défilement ---------- */
  $$('[data-route]').forEach(function (r) {
    var fill = $('.route__fill', r), hops = $$('.hop', r);
    gsap.fromTo(fill, { scaleY: 0 }, { scaleY: 1, transformOrigin: '50% 0', ease: 'none', scrollTrigger: { trigger: r, start: 'top 75%', end: 'bottom 60%', scrub: true } });
    hops.forEach(function (h) {
      ScrollTrigger.create({ trigger: h, start: 'top 72%', onEnter: function () { h.classList.add('is-on'); }, onLeaveBack: function () { h.classList.remove('is-on'); } });
      gsap.from(h, { x: 16, opacity: 0, duration: .7, ease: 'power3.out', scrollTrigger: { trigger: h, start: 'top 85%' } });
    });
  });


  /* ---------- Pied de page : les lettres du nom montent, puis ondulent ---------- */
  $$('.foot__word').forEach(function (w) {
    var l = $$('span', w);
    gsap.from(l, { yPercent: 110, duration: 1, stagger: .035, ease: 'expo.out', scrollTrigger: { trigger: w, start: 'top 98%' } });
    gsap.to(l, { y: -6, duration: 1.6, ease: 'sine.inOut', stagger: { each: .09, repeat: -1, yoyo: true }, delay: 1.2 });
  });
  $$('.foot__id, .foot__col').forEach(function (c, i) { gsap.from(c, { y: 20, opacity: 0, duration: .7, delay: i * .08, ease: 'power3.out', scrollTrigger: { trigger: '.foot__grid', start: 'top 92%' } }); });
  $$('.edu__logo').forEach(function (lg) { gsap.from(lg, { scale: .5, rotate: -25, duration: .8, ease: 'back.out(2)', scrollTrigger: { trigger: lg, start: 'top 85%' } }); });
  $$('.eng__top .logo').forEach(function (lg) { gsap.from(lg, { scale: 0, rotate: 30, duration: .7, ease: 'back.out(2.4)', scrollTrigger: { trigger: lg, start: 'top 88%' } }); });

  /* ---------- Copier l'adresse mail ---------- */
  $$('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      var ok = $('.copy__ok', b), txt = b.getAttribute('data-copy');
      var done = function () { ok.textContent = 'Copiée'; }, fail = function () { ok.textContent = 'Copie impossible'; };
      if (navigator.clipboard) navigator.clipboard.writeText(txt).then(done, fail); else fail();
      setTimeout(function () { ok.textContent = ''; }, 2000);
    });
  });

  /* ---------- Pages projet : listes et compteurs ---------- */
  $$('.p-sec').forEach(function (s) {
    var items = $$('[data-item]', s);
    if (items.length) gsap.from(items, { y: 16, opacity: 0, duration: .6, stagger: .07, ease: 'power3.out', scrollTrigger: { trigger: s, start: 'top 80%' } });
  });
  $$('[data-count]').forEach(function (dt) {
    var raw = dt.getAttribute('data-count'), m = raw.match(/^(\D*)(\d+(?:,\d+)?)(.*)$/);
    if (!m) return;
    var dec = (m[2].split(',')[1] || '').length, target = parseFloat(m[2].replace(',', '.')), o = { v: 0 };
    ScrollTrigger.create({ trigger: dt, start: 'top 85%', once: true, onEnter: function () {
      gsap.to(o, { v: target, duration: 1.4, ease: 'power2.out', onUpdate: function () { dt.textContent = m[1] + o.v.toFixed(dec).replace('.', ',') + m[3]; } });
    } });
  });
  $$('.p-meta > div').forEach(function (d, i) { gsap.from(d, { y: 12, opacity: 0, duration: .6, delay: .7 + i * .08 }); });

  /* ---------- Bouton aimanté (adresse de contact) et boutons ---------- */
  if (window.matchMedia('(hover: hover)').matches) {
    $$('[data-magnet], .btn--solid').forEach(function (el) {
      var xTo = gsap.quickTo(el, 'x', { duration: .5, ease: 'elastic.out(1,.4)' }), yTo = gsap.quickTo(el, 'y', { duration: .5, ease: 'elastic.out(1,.4)' });
      var k = el.hasAttribute('data-magnet') ? .25 : .18;
      el.addEventListener('pointermove', function (e) { var r = el.getBoundingClientRect(); xTo((e.clientX - r.left - r.width / 2) * k); yTo((e.clientY - r.top - r.height / 2) * k); });
      el.addEventListener('pointerleave', function () { xTo(0); yTo(0); });
    });
  }

  /* ---------- Topologie de l'ouverture : des paquets circulent sans arrêt ---------- */
  var topo = $('[data-topo] svg');
  if (topo) {
    var NS = 'http://www.w3.org/2000/svg', layer = topo.querySelector('[data-r="pk"]'), deny = topo.querySelector('[data-r="deny"]');
    var P = function (id) { return topo.querySelector('#' + id); };
    var fwNode = topo.querySelector('[data-n="fw"] rect'), radius = topo.querySelector('[data-n="radius"] rect');
    gsap.from(topo.querySelectorAll('.ln path'), { drawSVG: '0%', duration: 1.2, stagger: .1, ease: 'power2.inOut', delay: .3 });
    gsap.from(topo.querySelectorAll('[data-n]'), { scale: .6, opacity: 0, transformOrigin: '50% 50%', duration: .6, stagger: .07, ease: 'back.out(2)', delay: .4 });
    var routes = [
      { first: 'tp-a', then: 'tp-d', ok: true }, { first: 'tp-b', then: 'tp-e', ok: true },
      { first: 'tp-a', ok: false }, { first: 'tp-b', then: 'tp-d', ok: true, auth: true },
      { first: 'tp-a', then: 'tp-e', ok: true }, { first: 'tp-b', ok: false }
    ];
    var n = 0, running = false;
    function packet() {
      if (!running) return;
      var r = routes[n++ % routes.length];
      var c = document.createElementNS(NS, 'circle');
      c.setAttribute('r', 4.5); c.setAttribute('class', 'pkt');
      layer.appendChild(c);
      var tl = gsap.timeline({ onComplete: function () { c.remove(); } });
      tl.set(c, { fill: 'var(--signal)' })
        .to(c, { motionPath: { path: P(r.first), align: P(r.first), alignOrigin: [.5, .5] }, duration: 1.1, ease: 'none' });
      if (!r.ok) {
        tl.to(c, { fill: 'var(--deny)', duration: .1 })
          .to(fwNode, { stroke: 'var(--deny)', duration: .1 }, '<')
          .fromTo(deny, { opacity: 0, y: 4 }, { opacity: 1, y: 0, duration: .2 }, '<')
          .to(c, { scale: 2.2, opacity: 0, transformOrigin: '50% 50%', duration: .4 })
          .to(deny, { opacity: 0, duration: .4 }, '+=.3')
          .to(fwNode, { stroke: 'var(--ink)', duration: .3 }, '<');
        return;
      }
      tl.to(c, { motionPath: { path: P('tp-c'), align: P('tp-c'), alignOrigin: [.5, .5] }, duration: .5, ease: 'none' });
      if (r.auth) {
        tl.to(c, { motionPath: { path: P('tp-f'), align: P('tp-f'), alignOrigin: [.5, .5] }, duration: .45, ease: 'none' })
          .to(radius, { stroke: 'var(--ok)', fill: '#eaf6ef', duration: .15 })
          .to(c, { fill: 'var(--ok)', duration: .15 }, '<')
          .to(c, { motionPath: { path: P('tp-f'), align: P('tp-f'), alignOrigin: [.5, .5], start: 1, end: 0 }, duration: .45, ease: 'none' })
          .to(radius, { stroke: 'var(--ink)', fill: '#fff', duration: .4 });
      }
      tl.to(c, { motionPath: { path: P(r.then), align: P(r.then), alignOrigin: [.5, .5] }, duration: .9, ease: 'none' }, r.auth ? '-=.4' : '>')
        .to(c, { opacity: 0, duration: .2 });
    }
    var loop = gsap.timeline({ repeat: -1, paused: true });
    loop.call(packet).to({}, { duration: .7 });
    ScrollTrigger.create({ trigger: topo, start: 'top bottom', end: 'bottom top', onToggle: function (s) { running = s.isActive; running ? loop.play() : loop.pause(); } });
    gsap.delayedCall(1.4, function () { running = ScrollTrigger.isInViewport(topo); if (running) loop.play(); });
  }

  /* ---------- Bandeau de journaux qui défile ---------- */
  var track = $('.ticker__track');
  if (track) {
    var tw = gsap.to(track, { xPercent: -50, duration: 40, ease: 'none', repeat: -1 });
    var speed = gsap.quickTo(tw, 'timeScale', { duration: .4 });
    ScrollTrigger.create({ onUpdate: function (s) { var v = Math.min(Math.abs(s.getVelocity()) / 400, 4); tw.timeScale(1 + v); speed(1); } });
  }

  if (window.Illus) Illus.init(false);
  window.addEventListener('load', function () { ScrollTrigger.refresh(); });
})();
