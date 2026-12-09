/* Portfolio de Mouhammad Diallo : animations et interactions */
(function () {
  'use strict';

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var CYCLE = 11000; // durée d'un cycle d'écriture (terminal + présentation)

  /* ---------- Texte de présentation écrit lettre par lettre ---------- */
  var typA = document.getElementById('typA');
  var typB = document.getElementById('typB');
  var restA = document.getElementById('restA');
  var restB = document.getElementById('restB');
  var textA = typA ? typA.textContent : '';
  var textB = typB ? typB.textContent : '';
  var typer = null;

  function showTyped(n) {
    var a = Math.min(n, textA.length);
    var b = Math.max(0, n - textA.length);
    typA.textContent = textA.slice(0, a);
    typB.textContent = textB.slice(0, b);
    restA.textContent = textA.slice(a);
    restB.textContent = textB.slice(b);
  }

  function typeIntro() {
    if (!typA || reduce) return;
    clearInterval(typer);
    var n = 0, total = textA.length + textB.length;
    showTyped(0);
    typer = setInterval(function () {
      n += 1;
      showTyped(n);
      if (n >= total) clearInterval(typer);
    }, 28);
  }

  /* ---------- Terminal : animation rejouée en boucle ---------- */
  var term = document.getElementById('term');
  function replayTerminal() {
    if (!term || reduce || !term.getAnimations) return;
    term.getAnimations({ subtree: true }).forEach(function (a) { a.cancel(); a.play(); });
  }

  if (!reduce) {
    setTimeout(typeIntro, 300);
    setInterval(function () { typeIntro(); replayTerminal(); }, CYCLE);
  }

  /* ---------- Carrousels (projets et certifications) ---------- */
  var projRail = document.getElementById('projRail');
  var certRail = document.getElementById('certRail');
  var paused = false;
  var modalOpen = false;

  function step(el, dir, wrap) {
    if (!el || !el.firstElementChild) return;
    var card = el.querySelector('.card') || el.firstElementChild;
    var gap = parseFloat(getComputedStyle(el).columnGap) || 20;
    var w = card.getBoundingClientRect().width + gap;
    var max = el.scrollWidth - el.clientWidth - 4;
    if (max <= 0) return;
    if (wrap && dir > 0 && el.scrollLeft >= max) el.scrollTo({ left: 0, behavior: 'smooth' });
    else el.scrollBy({ left: dir * w, behavior: 'smooth' });
  }

  [projRail, certRail].forEach(function (el) {
    if (!el) return;
    el.addEventListener('mouseenter', function () { paused = true; });
    el.addEventListener('mouseleave', function () { paused = false; });
    el.addEventListener('focusin', function () { paused = true; });
    el.addEventListener('focusout', function () { paused = false; });
    el.addEventListener('touchstart', function () { paused = true; }, { passive: true });
    el.addEventListener('touchend', function () { setTimeout(function () { paused = false; }, 6000); }, { passive: true });
  });

  if (!reduce) {
    setInterval(function () {
      if (paused || modalOpen || document.hidden) return;
      step(projRail, 1, true);
      step(certRail, 1, true);
    }, 4000);
  }

  // Compteur « 01 / 07 » des projets
  var counter = document.getElementById('projCount');
  if (projRail && counter) {
    var cards = projRail.querySelectorAll('.card');
    var total = cards.length;
    var pad = function (k) { return (k < 10 ? '0' : '') + k; };
    var update = function () {
      if (!cards.length) return;
      var gap = parseFloat(getComputedStyle(projRail).columnGap) || 24;
      var k = Math.round(projRail.scrollLeft / (cards[0].getBoundingClientRect().width + gap));
      k = Math.max(0, Math.min(total - 1, k));
      counter.textContent = pad(k + 1) + ' / ' + pad(total);
    };
    projRail.addEventListener('scroll', update, { passive: true });
    update();
  }

  /* ---------- Fiches détaillées des projets ---------- */
  var opener = null;
  var current = null;

  function openFiche(k, from) {
    var m = document.getElementById('fiche-' + k);
    if (!m) return;
    if (current) closeFiche(true);
    opener = from || null;
    current = m;
    m.hidden = false;
    m.scrollTop = 0;
    modalOpen = true;
    document.body.classList.add('modal-open');
    var x = m.querySelector('.xbtn');
    if (x) x.focus({ preventScroll: true });
  }

  function closeFiche(silent) {
    if (!current) return;
    current.hidden = true;
    current = null;
    modalOpen = false;
    document.body.classList.remove('modal-open');
    if (!silent && opener) opener.focus({ preventScroll: true });
    opener = null;
  }

  document.addEventListener('click', function (e) {
    var t = e.target;
    var open = t.closest('[data-fiche]');
    if (open) { e.preventDefault(); openFiche(open.getAttribute('data-fiche'), open); return; }
    if (!current) return;
    if (t.closest('.xbtn')) { closeFiche(); return; }
    // clic sur le fond assombri, en dehors de la fiche
    if (t === current) closeFiche();
  });

  // Les cadres d'image des cartes s'ouvrent aussi au clavier
  document.querySelectorAll('.codeframe[data-fiche]').forEach(function (el) {
    el.setAttribute('role', 'button');
    el.setAttribute('tabindex', '0');
    el.setAttribute('aria-label', 'Voir la fiche du projet');
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openFiche(el.getAttribute('data-fiche'), el); }
    });
  });

  document.addEventListener('keydown', function (e) {
    if (!current) return;
    if (e.key === 'Escape') { closeFiche(); return; }
    if (e.key === 'Tab') { // garder le focus dans la fiche
      var f = current.querySelectorAll('button, a[href]');
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---------- Barre de navigation : section active ---------- */
  var links = Array.prototype.slice.call(document.querySelectorAll('.navlink'));
  var ids = links.map(function (a) { return a.getAttribute('href').slice(1); });
  function setActive() {
    var line = window.innerHeight * 0.35;
    var active = ids[0];
    ids.forEach(function (id) {
      var s = document.getElementById(id);
      if (s && s.getBoundingClientRect().top <= line) active = id;
    });
    // tout en bas de la page, la dernière section est active
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) active = ids[ids.length - 1];
    links.forEach(function (a) {
      var on = a.getAttribute('href') === '#' + active;
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', setActive, { passive: true });
  window.addEventListener('resize', setActive);
  setActive();
})();
