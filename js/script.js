/* Portfolio de Mouhammad Diallo : animations et interactions */
(function () {
  'use strict';

  /* ---------- Projets : cartes et fiches générées depuis js/projets.js ---------- */
  /* RENDU-DEBUT */
  var COULEURS_CODE = {
    mot: '#569cd6', type: '#4ec9b0', fn: '#dcdcaa', num: '#b5cea8',
    str: '#ce9178', com: '#6a9955', txt: '#d4d4d4', var: '#9cdcfe'
  };
  var MONO = '&quot;IBM Plex Mono&quot;, monospace';
  var SANS = '&quot;IBM Plex Sans&quot;, sans-serif';
  var THEME = '--bg: #e8e9eb; --surf: #e0dfd5; --surfH: #d6d5ca; --surfA: rgba(232, 233, 235, 0.85); --bord: #d3d2c8; --line: #f06543; --text: #313638; --muted: #5a6064; --accent: #b83d1e; --brand: #313638; --olive: #313638; --onAccent: #e8e9eb;';

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  // Les trois pastilles rouge / jaune / vert d'une fenêtre macOS
  function pastilles(taille) {
    var p = [['#ff5f57', '#8C1A10', 'M2 2l4 4M6 2L2 6'], ['#febc2e', '#985712', 'M1.5 4h5'], ['#28c840', '#0B650D', 'M4 1.5v5M1.5 4h5']];
    return p.map(function (c) {
      return '<span style="width: ' + taille + 'px; height: ' + taille + 'px; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: inset 0 0 0 0.5px rgba(0, 0, 0, 0.25); background: ' + c[0] + ';">' +
        '<svg width="6" height="6" viewBox="0 0 8 8" fill="none" stroke="' + c[1] + '" stroke-width="1.3" stroke-linecap="round"><path d="' + c[2] + '"></path></svg></span>';
    }).join('');
  }

  function icones(p, couleurParDefaut) {
    return p.icones.map(function (k) {
      var ic = window.ICONES[k];
      var svg = ic.svg.replace(/stroke="currentColor"/g, 'stroke="' + couleurParDefaut + '"');
      return svg.replace('<svg ', '<svg style="flex: none' + (ic.couleur ? '; color: ' + ic.couleur : '') + '" ');
    }).join('');
  }

  function technos(p, dansFiche) {
    return '<div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;' + (dansFiche ? '' : ' color: var(--accent);') + '">' +
      '<span style="display: flex; gap: 8px; align-items: center">' + icones(p, dansFiche ? 'var(--accent)' : 'currentColor') + '</span>' +
      '<span style="font-family: ' + MONO + '; font-size: ' + (dansFiche ? '12.5px; color: var(--accent)' : '12px') + ';">' + esc(dansFiche && p.fiche.technos || p.technos) + '</span></div>';
  }

  function fenetre(p) {
    var f = p.fenetre, term = f.type === 'terminal';
    var collee = /bottom: -1px/.test(f.position); // fenêtre posée sur le bord bas du cadre
    var tete = term
      ? '<div style="flex: none; position: relative; display: flex; align-items: center; justify-content: center; height: 28px; background: #242130; font-family: ' + SANS + '; font-size: 11.5px; font-weight: 600; color: #d3d7cf;">' +
        esc(f.titre) + '<span aria-hidden="true" style="position: absolute; left: 10px; display: flex; gap: 6px;">' + pastilles(11) + '</span></div>'
      : '<div style="flex: none; display: flex; height: 28px; background: #252526; border-bottom: 1px solid #1b1b1b; font-family: ' + SANS + '; font-size: 11.5px;">' +
        '<span aria-hidden="true" style="padding: 0 12px 0 10px; align-items: center; display: flex; gap: 6px;">' + pastilles(11) + '</span>' +
        '<span style="display: flex; align-items: center; padding: 0 12px; background: #1e1e1e; color: #e8e8e8; border-top: 1px solid #f06543;">' + esc(f.titre) + '</span></div>';
    var numero = term
      ? 'width: 1.2em; padding-right: 0;'
      : 'width: 3.6em; padding-right: 1.2em;';
    var lignes = p.code.map(function (ligne, i) {
      return '<div style="display: flex"><span style="flex: none; ' + numero + ' text-align: right; color: #6e7681; user-select: none;">' + (term ? '' : i + 1) + '</span><span>' +
        ligne.map(function (t) { return '<span style="color: ' + (COULEURS_CODE[t[0]] || t[0]) + '">' + esc(t[1]) + '</span>'; }).join('') + '</span></div>';
    }).join('');
    return '<div class="win" style="position: absolute; ' + f.position + '; border-radius: ' + (collee ? '10px 10px 0 0' : '10px') + '; width: 54%; background: #1e1e1e; border: 1px solid #333; box-shadow: 0 18px 44px rgba(0, 0, 0, 0.4); overflow: hidden; display: flex; flex-direction: column;">' +
      tete +
      '<div class="code" style="padding: 8px 0 10px; font-family: &quot;JetBrains Mono&quot;, ' + MONO + '; font-size: clamp(9px, 1.15cqi, 11.5px); line-height: 1.6; white-space: pre; overflow: hidden; background: ' + (term ? '#171421' : '#1e1e1e') + ';">' + lignes + '</div></div>';
  }

  function carte(p, k) {
    return '<div class="card cardw" style="flex: none; width: 960px; max-width: calc(100cqi - 48px); display: flex; flex-direction: column; gap: 18px; text-decoration: none; color: var(--text);">' +
      '<div class="codeframe" data-fiche="' + k + '" title="Voir la fiche du projet" style="cursor: pointer; position: relative; container-type: inline-size; aspect-ratio: 2/1; border-radius: 20px; box-shadow: 0 24px 60px rgba(0, 0, 0, 0.18); background: #1e1e1e; border: 1px solid var(--bord); overflow: hidden;">' +
      '<img class="cimg" src="' + esc(p.image) + '" alt="" loading="lazy" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; filter: brightness(0.78);" />' +
      fenetre(p) + '</div>' +
      '<div style="display: flex; flex-direction: column; gap: 6px">' +
      '<h3 style="margin: 0; font-size: 20px; line-height: 28px; font-weight: 600; display: flex; align-items: center; gap: 8px;"><button type="button" class="ptitle" data-fiche="' + k + '" style="all: unset; cursor: pointer">' + esc(p.titre) + '</button></h3>' +
      technos(p, false) +
      '<p style="margin: 0; font-size: 15px; line-height: 24px; color: var(--muted);">' + esc(p.resume) + '</p>' +
      '</div></div>';
  }

  function sectionFiche(s) {
    var liste = s.etapes
      ? '<ol style="margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 10px;">' + s.etapes.map(function (e, i) {
          return '<li style="display: flex; gap: 12px; align-items: flex-start; margin: 0; font-size: 15.5px; line-height: 24px; color: var(--muted);">' +
            '<span style="flex: none; width: 24px; height: 24px; border-radius: 50%; background: var(--surfH); color: var(--accent); font: 600 12px/24px ' + MONO + '; text-align: center;">' + (i + 1) + '</span><span>' + esc(e) + '</span></li>';
        }).join('') + '</ol>'
      : '<ul style="margin: 0; padding-left: 20px; font-size: 15.5px; line-height: 24px; color: var(--muted);">' + s.points.map(function (e) { return '<li>' + esc(e) + '</li>'; }).join('') + '</ul>';
    return '<section style="display: flex; flex-direction: column; gap: 10px; border-top: 1px solid var(--bord); padding-top: 18px;">' +
      '<h3 style="margin: 0; font-size: 18px; line-height: 26px; font-weight: 600;">' + esc(s.titre) + '</h3>' + liste + '</section>';
  }

  function fiche(p, k) {
    return '<div class="modal" id="fiche-' + k + '" hidden data-close="" style="' + THEME + ' position: fixed; inset: 0; z-index: 50; background: rgba(49, 54, 56, 0.7); backdrop-filter: blur(6px); display: flex; align-items: flex-start; justify-content: center; padding: 4vh 12px; overflow-y: auto; animation: fadeIn 0.2s ease-out both; font-family: ' + SANS + '; color: var(--text);">' +
      '<div role="dialog" aria-modal="true" aria-label="' + esc(p.titre) + '" class="fiche" style="width: min(780px, 100%); background: var(--bg); border-radius: 20px; overflow: hidden; box-shadow: 0 30px 80px rgba(0, 0, 0, 0.35); animation: sheet 0.3s cubic-bezier(0.2, 0.7, 0.2, 1) both;">' +
      '<div style="position: relative; height: clamp(150px, 28vw, 240px)"><img src="' + esc(p.image) + '" alt="" style="width: 100%; height: 100%; object-fit: cover; display: block; filter: brightness(0.78);" />' +
      '<button type="button" class="xbtn" data-close="" aria-label="Fermer la fiche" style="position: absolute; top: 14px; right: 14px; width: 38px; height: 38px; border-radius: 50%; border: 0; background: rgba(232, 233, 235, 0.92); color: #313638; display: flex; align-items: center; justify-content: center; cursor: pointer; box-shadow: 0 4px 14px rgba(0, 0, 0, 0.2);">' +
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"></path></svg></button></div>' +
      '<div style="padding: clamp(20px, 4vw, 36px); display: flex; flex-direction: column; gap: 22px;">' +
      '<div style="display: flex; flex-direction: column; gap: 10px"><h2 style="margin: 0; font-size: clamp(24px, 4vw, 32px); line-height: 1.15; font-weight: 600; letter-spacing: -0.02em;">' + esc(p.titre) + '</h2>' +
      technos(p, true) +
      '<p style="margin: 4px 0 0; font-size: 17px; line-height: 27px">' + esc(p.fiche.intro) + '</p></div>' +
      p.fiche.sections.map(sectionFiche).join('') +
      '</div></div></div>';
  }
  /* RENDU-FIN */

  (function afficherProjets() {
    var rail = document.getElementById('projRail');
    var zone = document.getElementById('fiches');
    var liste = window.PROJETS || [];
    if (rail) rail.innerHTML = liste.map(carte).join('');
    if (zone) zone.innerHTML = liste.map(fiche).join('');
  })();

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

  /* ---------- Carrousel des projets ---------- */
  var projRail = document.getElementById('projRail');
  var paused = false;
  var modalOpen = false;

  /* Boucle infinie : la série de cartes est clonée avant et après.
     Quand le défilement s'arrête sur un clone, on saute sans animation
     sur la vraie carte équivalente, dans la série du milieu. */
  function largeurSerie(el) {
    var vraies = el.querySelectorAll(':scope > :not([data-clone])');
    var premier = el.firstElementChild;
    return vraies[0].offsetLeft - premier.offsetLeft;
  }

  function sauter(el, gauche) {
    el.style.scrollBehavior = 'auto';
    el.style.scrollSnapType = 'none';
    el.scrollLeft = gauche;
    el.offsetWidth; // applique la position avant de rétablir l'aimantation
    el.style.scrollSnapType = '';
    el.style.scrollBehavior = '';
  }

  function recentrer(el) {
    var W = largeurSerie(el);
    if (W <= 0) return;
    if (el.scrollLeft < W * 0.5) sauter(el, el.scrollLeft + W);
    else if (el.scrollLeft >= W * 1.5) sauter(el, el.scrollLeft - W);
  }

  function rendreInfini(el) {
    if (!el || el.children.length < 2) return;
    var vraies = Array.prototype.slice.call(el.children);
    function cloner(c) {
      var k = c.cloneNode(true);
      k.setAttribute('data-clone', '');
      k.setAttribute('aria-hidden', 'true');
      k.removeAttribute('id');
      k.querySelectorAll('[id]').forEach(function (x) { x.removeAttribute('id'); });
      k.querySelectorAll('button, a[href], [tabindex]').forEach(function (x) { x.setAttribute('tabindex', '-1'); });
      return k;
    }
    var avant = document.createDocumentFragment(), apres = document.createDocumentFragment();
    vraies.forEach(function (c) { avant.appendChild(cloner(c)); apres.appendChild(cloner(c)); });
    el.insertBefore(avant, el.firstChild);
    el.appendChild(apres);
    sauter(el, largeurSerie(el));
    var t = null;
    el.addEventListener('scroll', function () {
      clearTimeout(t);
      t = setTimeout(function () { recentrer(el); }, 140);
    }, { passive: true });
    window.addEventListener('resize', function () { recentrer(el); });
  }

  rendreInfini(projRail);

  function step(el, dir) {
    if (!el || !el.firstElementChild) return;
    var gap = parseFloat(getComputedStyle(el).columnGap) || 20;
    var w = el.firstElementChild.getBoundingClientRect().width + gap;
    el.scrollBy({ left: dir * w, behavior: 'smooth' });
  }

  [projRail].forEach(function (el) {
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
      step(projRail, 1);
    }, 4000);
  }

  // Compteur « 01 / 07 » des projets
  var counter = document.getElementById('projCount');
  if (projRail && counter) {
    var cards = projRail.querySelectorAll('.card:not([data-clone])');
    var total = cards.length;
    var pad = function (k) { return (k < 10 ? '0' : '') + k; };
    var update = function () {
      if (!cards.length) return;
      var gap = parseFloat(getComputedStyle(projRail).columnGap) || 24;
      var k = Math.round((projRail.scrollLeft - largeurSerie(projRail)) / (cards[0].getBoundingClientRect().width + gap));
      k = ((k % total) + total) % total;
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
    if (el.closest('[data-clone]')) return; // les copies du carrousel restent hors du parcours clavier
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

  /* ---------- Animations à l'arrivée à l'écran : chapitres, logos et photo des engagements ---------- */
  var animes = document.querySelectorAll('.chapitre, .affiche-logo, .affiche-photo');
  if (!reduce && animes.length && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('anim');
    // La photo des engagements est masquée par clip-path avant l'animation : on observe
    // son bloc parent, car le navigateur ne la considère jamais comme visible.
    var cibles = new Map();
    var montrer = function (el) { el.classList.add('vu'); };
    var recu = false;
    var vue = new IntersectionObserver(function (entrees) {
      recu = true;
      entrees.forEach(function (e) {
        if (!e.isIntersecting) return;
        montrer(cibles.get(e.target));
        vue.unobserve(e.target);
      });
    }, { threshold: 0.2 });
    var logos = 0;
    animes.forEach(function (el) {
      var photo = el.classList.contains('affiche-photo');
      if (el.classList.contains('affiche-logo')) el.style.animationDelay = (0.3 + (logos++ % 2) * 0.12) + 's';
      var cible = photo ? el.parentNode : el;
      cibles.set(cible, el);
      vue.observe(cible);
    });
    // Sécurité : si l'observateur ne répond jamais, tout s'affiche au bout de 4 s
    setTimeout(function () { if (!recu) animes.forEach(montrer); }, 4000);
  }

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
