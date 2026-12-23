/* Animations des illustrations de projets (GSAP).
   Chaque illustration a sa timeline en boucle, jouée seulement quand elle est visible. */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  function el(tag, attrs, parent) {
    var n = document.createElementNS(NS, tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  function q(svg, r) { return svg.querySelector('[data-r="' + r + '"]'); }

  var B = {};

  /* 1. Portail captif */
  B['portail-captif'] = function (svg) {
    var pkt = q(svg, 'pkt'), login = q(svg, 'login'), gate = q(svg, 'gate'), verdict = q(svg, 'verdict');
    var p2 = q(svg, 'p2'), p3 = q(svg, 'p3');
    var tl = gsap.timeline({ repeat: -1, repeatDelay: .6, defaults: { ease: 'power2.inOut' } });
    tl.set(pkt, { x: 0, y: 0, attr: { cx: 58, cy: 100 }, opacity: 1, fill: 'var(--signal)' })
      .set(gate, { attr: { y1: 98 }, stroke: 'var(--deny)' })
      .set([login, verdict], { opacity: 0 })
      .to(pkt, { attr: { cx: 124 }, duration: .8 })
      .to(pkt, { attr: { cx: 118 }, duration: .15, yoyo: true, repeat: 1 })
      .to(login, { opacity: 1, duration: .35 })
      .to(pkt, { attr: { cx: 150, cy: 54 }, duration: .5 }, '+=.5')
      .to(pkt, { opacity: 0, duration: .2 })
      .set(pkt, { attr: { cx: 0, cy: 0 } })
      .to(login, { opacity: 0, duration: .3 })
      .to(pkt, { opacity: 1, duration: .1, motionPath: { path: p2, start: 0, end: 0 } }, '<')
      .to(pkt, { motionPath: { path: p2 }, duration: .6 })
      .to(verdict, { opacity: 1, duration: .25 })
      .to(pkt, { fill: 'var(--ok)', duration: .2 }, '<')
      .to(gate, { attr: { y1: 120 }, stroke: 'var(--ok)', duration: .4 })
      .to(pkt, { motionPath: { path: p3 }, duration: .8 }, '+=.2')
      .to(pkt, { opacity: 0, duration: .3 })
      .to(verdict, { opacity: 0, duration: .3 }, '<');
    return tl;
  };

  /* 2. Infrastructure réseau : permit / deny à l'ACL */
  B['infrastructure-reseau'] = function (svg) {
    var g = q(svg, 'pkts'), pm = q(svg, 'permit'), dn = q(svg, 'deny');
    var tl = gsap.timeline({ repeat: -1 });
    var plan = [[58, true], [142, false], [58, true], [142, true], [142, false], [58, true]];
    plan.forEach(function (p, i) {
      var c = el('circle', { r: 4, cx: 70, cy: p[0], 'class': 'pkt' }, g);
      var t = i * .9;
      tl.set(c, { opacity: 1, attr: { cx: 70, cy: p[0] }, fill: 'var(--signal)' }, t)
        .to(c, { attr: { cx: 140 }, duration: .5, ease: 'none' }, t)
        .to(c, { attr: { cx: 160, cy: 100 }, duration: .3, ease: 'none' })
        .to(c, { attr: { cx: 206 }, duration: .4, ease: 'none' });
      if (p[1]) {
        tl.to(c, { fill: 'var(--ok)', duration: .1 })
          .fromTo(pm, { opacity: 1 }, { opacity: 0, duration: .6 }, '<')
          .to(c, { attr: { cx: 250 }, duration: .35, ease: 'none' })
          .to(c, { opacity: 0, duration: .2 });
      } else {
        tl.to(c, { fill: 'var(--deny)', duration: .1 })
          .fromTo(dn, { opacity: 1 }, { opacity: 0, duration: .6 }, '<')
          .to(c, { attr: { cy: 120 }, opacity: 0, duration: .5, ease: 'power2.in' });
      }
    });
    return tl;
  };

  /* 3. CampusConnect : messages en temps réel */
  B['campusconnect'] = function (svg) {
    var feed = q(svg, 'feed'), typing = q(svg, 'typing');
    var cp = svg.querySelector('clipPath'), uid = 'cc-clip-' + Math.random().toString(36).slice(2, 7);
    if (cp) { cp.id = uid; feed.parentNode.setAttribute('clip-path', 'url(#' + uid + ')'); }
    var msgs = [
      [0, 'Atelier Git jeudi'], [1, 'Je viens !'], [0, 'TD réseaux en ligne'],
      [1, 'Merci, reçu'], [0, 'Covoiturage samedi ?'], [1, 'Une place libre']
    ];
    var y = 56, tl = gsap.timeline({ repeat: -1, repeatDelay: .4 });
    var nodes = msgs.map(function (m, i) {
      var me = m[0] === 1, w = m[1].length * 4.25 + 12, x = me ? 210 - w : 110;
      var grp = el('g', { opacity: 0 }, feed);
      el('rect', { x: x, y: y + i * 20, width: w, height: 15, rx: 7.5, fill: me ? 'var(--signal)' : 'var(--soft)' }, grp);
      var t = el('text', { x: x + 6, y: y + i * 20 + 10.5, style: 'font-size:7px;fill:' + (me ? '#fff' : 'var(--ink)') }, grp);
      t.textContent = m[1];
      return grp;
    });
    nodes.forEach(function (n, i) {
      tl.to(typing, { opacity: 1, duration: .15 })
        .to(typing.children, { y: -2, duration: .2, stagger: .08, yoyo: true, repeat: 1 })
        .to(typing, { opacity: 0, duration: .1 })
        .fromTo(n, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: .3, ease: 'back.out(2)' });
      if (i >= 5) tl.to(feed, { y: '-=20', duration: .3 }, '<');
    });
    tl.to(nodes, { opacity: 0, duration: .4 }, '+=1.2').set(feed, { y: 0 });
    return tl;
  };

  /* 4. TRACON Web : graphe qui se construit puis requête */
  B['tracon-web'] = function (svg) {
    var edges = [], nodes = [], i;
    for (i = 0; i < 8; i++) edges.push(q(svg, 'e' + i));
    for (i = 0; i < 7; i++) nodes.push(q(svg, 'n' + i));
    var qy = q(svg, 'q');
    var tl = gsap.timeline({ repeat: -1, repeatDelay: .8 });
    tl.set(edges, { drawSVG: '0%', stroke: 'var(--ink-3)' }).set(nodes, { opacity: 0, scale: .4, transformOrigin: '50% 50%' }).set(qy, { opacity: 0 })
      .to(nodes[0], { opacity: 1, scale: 1, duration: .4, ease: 'back.out(2)' })
      .to(edges, { drawSVG: '100%', duration: .5, stagger: .12 })
      .to(nodes.slice(1), { opacity: 1, scale: 1, duration: .35, stagger: .12, ease: 'back.out(2)' }, '-=.8')
      .to(qy, { opacity: 1, duration: .3 })
      .to([edges[0], edges[2], edges[3]], { stroke: 'var(--signal)', duration: .3, stagger: .15 })
      .to([nodes[0], nodes[1], nodes[3]].map(function (n) { return n.querySelector('circle'); }), { fill: 'var(--signal-soft)', stroke: 'var(--signal)', duration: .3, stagger: .15 }, '<')
      .to({}, { duration: 1.4 })
      .to([nodes[0], nodes[1], nodes[3]].map(function (n) { return n.querySelector('circle'); }), { fill: 'var(--bg)', stroke: 'var(--ink)', duration: .3 })
      .to(nodes.concat(edges, qy), { opacity: 0, duration: .4 }, '<');
    return tl;
  };

  /* 5. Matrix Time : vraie heure de Dakar en points */
  var FONT = {
    '0': ['01110', '10001', '10011', '10101', '11001', '10001', '01110'], '1': ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
    '2': ['01110', '10001', '00001', '00010', '00100', '01000', '11111'], '3': ['11110', '00001', '00001', '01110', '00001', '00001', '11110'],
    '4': ['00010', '00110', '01010', '10010', '11111', '00010', '00010'], '5': ['11111', '10000', '11110', '00001', '00001', '10001', '01110'],
    '6': ['00110', '01000', '10000', '11110', '10001', '10001', '01110'], '7': ['11111', '00001', '00010', '00100', '01000', '01000', '01000'],
    '8': ['01110', '10001', '10001', '01110', '10001', '10001', '01110'], '9': ['01110', '10001', '10001', '01111', '00001', '00010', '01100'],
    ':': ['0', '0', '1', '0', '1', '0', '0']
  };
  B['matrix-time'] = function (svg) {
    var g = q(svg, 'dots'), cells = [];
    var cols = 33, rows = 9, step = 8.2, x0 = 160 - (cols - 1) * step / 2, y0 = 100 - (rows - 1) * step / 2;
    for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++)
      cells.push(el('circle', { cx: (x0 + c * step).toFixed(1), cy: (y0 + r * step).toFixed(1), r: 2.6, fill: '#2a2f37' }, g));
    function pattern(str) {
      var on = {}, col = 3;
      str.split('').forEach(function (ch) {
        var f = FONT[ch], w = f[0].length;
        for (var r = 0; r < 7; r++) for (var c = 0; c < w; c++) if (f[r][c] === '1') on[(r + 1) * cols + col + c] = 1;
        col += w + 1;
      });
      return on;
    }
    var last = '';
    function draw(blink) {
      var d = new Date(), hh = d.getUTCHours(), mm = d.getUTCMinutes(); // Dakar = UTC+0
      var s = (hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm, on = pattern(s);
      cells.forEach(function (n, i) {
        var lit = !!on[i];
        if (lit && blink && i % cols === 15) lit = false; // deux-points
        n.setAttribute('fill', lit ? '#f5c542' : '#2a2f37');
      });
      if (s !== last) {
        gsap.fromTo(cells.filter(function (n, i) { return on[i]; }), { scale: .3, transformOrigin: '50% 50%' }, { scale: 1, duration: .5, stagger: { each: .004, from: 'random' }, ease: 'back.out(3)' });
        last = s;
      }
    }
    var tick = 0;
    var tl = gsap.timeline({ repeat: -1 });
    tl.call(function () { draw(tick++ % 2 === 1); }).to({}, { duration: .5 });
    return tl;
  };

  /* 6. Communication unifiée : appel SIP */
  B['communication-unifiee'] = function (svg) {
    var pkt = q(svg, 'pkt'), msg = q(svg, 'msg'), rings = q(svg, 'rings').children, callee = q(svg, 'callee').querySelector('rect');
    var tl = gsap.timeline({ repeat: -1, repeatDelay: .6 });
    tl.set(pkt, { attr: { cx: 74 }, opacity: 1, fill: 'var(--signal)' }).set(callee, { stroke: 'var(--ink)', fill: 'var(--bg)' })
      .call(function () { msg.textContent = 'INVITE'; msg.setAttribute('class', 't-sig'); })
      .fromTo(msg, { opacity: 0, y: 4 }, { opacity: 1, y: 0, duration: .25 })
      .to(pkt, { attr: { cx: 246 }, duration: 1.2, ease: 'none' })
      .call(function () { msg.textContent = '180 Ringing'; })
      .to(rings, { opacity: 1, duration: .15, stagger: .12, repeat: 5, yoyo: true })
      .to(callee, { stroke: 'var(--signal)', duration: .2 }, '<')
      .call(function () { msg.textContent = '200 OK'; msg.setAttribute('class', 't-ok'); })
      .to(callee, { fill: '#eaf6ef', stroke: 'var(--ok)', duration: .3 })
      .to(pkt, { fill: 'var(--ok)', attr: { cx: 74 }, duration: 1, ease: 'none' })
      .to([pkt, msg], { opacity: 0, duration: .3 });
    return tl;
  };

  /* 7. LocAutoZIG : réservations et chevauchement refusé */
  B['locautozig'] = function (svg) {
    var g = q(svg, 'bars'), note = q(svg, 'note');
    function bar(row, d0, d1, color) {
      return el('rect', { x: 79 + d0 * 30, y: 52 + row * 32, width: (d1 - d0) * 30 - 4, height: 20, rx: 5, fill: color, opacity: 0 }, g);
    }
    var a = bar(0, 0, 3, 'var(--signal)'), b = bar(1, 2, 6, 'var(--signal)'), c = bar(2, 4, 5, 'var(--signal)'),
        d = bar(3, 1, 3, 'var(--signal)'), x = bar(0, 2, 4, 'var(--deny)'), ok = bar(0, 4, 6, 'var(--ok)');
    var tl = gsap.timeline({ repeat: -1, repeatDelay: .5 });
    tl.set([a, b, c, d, x, ok], { opacity: 0, scaleX: 0, transformOrigin: '0% 50%' }).set(note, { opacity: 0 })
      .to([a, b, c, d], { opacity: 1, scaleX: 1, duration: .45, stagger: .25, ease: 'power3.out' })
      .to(x, { opacity: .9, scaleX: 1, duration: .4 }, '+=.3')
      .call(function () { note.textContent = 'chevauchement : refusé'; note.setAttribute('class', 't-no'); })
      .to(note, { opacity: 1, duration: .2 }, '<')
      .to(x, { x: 4, duration: .06, repeat: 5, yoyo: true })
      .to(x, { opacity: 0, duration: .3 })
      .to(ok, { opacity: 1, scaleX: 1, duration: .45, ease: 'power3.out' })
      .call(function () { note.textContent = 'créneau libre : rendez-vous proposé'; note.setAttribute('class', 't-ok'); })
      .to({}, { duration: 1.6 })
      .to([a, b, c, d, ok, note], { opacity: 0, duration: .4 });
    return tl;
  };

  /* 8. Moteur de routage : hachage direct vers la case */
  B['moteur-de-routage'] = function (svg) {
    var ip = q(svg, 'ip'), ipt = q(svg, 'ipt'), chain = q(svg, 'chain'), out = q(svg, 'out');
    var routes = [['10.0.0.0/8', 3, 'eth0'], ['192.168.1.0/24', 6, 'eth1'], ['172.16.0.0/12', 3, 'eth2'], ['0.0.0.0/0', 0, 'passerelle']];
    var tl = gsap.timeline({ repeat: -1, repeatDelay: .4 });
    var counts = {};
    routes.forEach(function (r, i) {
      var b = q(svg, 'b' + r[1]).querySelector('rect');
      var n = counts[r[1]] = (counts[r[1]] || 0) + 1;
      var dot = el('g', { opacity: 0 }, chain);
      el('rect', { x: 228 + (n - 1) * 30, y: 22 + r[1] * 21, width: 26, height: 17, rx: 3, fill: 'var(--signal-soft)', stroke: 'var(--signal)' }, dot);
      if (n > 1) el('path', { d: 'M' + (228 + (n - 1) * 30 - 4) + ' ' + (30.5 + r[1] * 21) + ' h4', stroke: 'var(--signal)' }, dot);
      tl.call(function () { ipt.textContent = r[0]; })
        .fromTo(ip, { x: -20, opacity: 0 }, { x: 0, opacity: 1, duration: .35 })
        .to(ip, { x: 40, opacity: 0, duration: .45, ease: 'power2.in' })
        .to(b, { fill: 'var(--signal-soft)', stroke: 'var(--signal)', duration: .2 })
        .to(dot, { opacity: 1, duration: .3 })
        .call(function () { out.textContent = 'case ' + r[1] + ' → ' + r[2] + (n > 1 ? ' (chaînage)' : ''); })
        .to(b, { fill: 'var(--bg)', stroke: 'var(--line)', duration: .4, clearProps: 'fill,stroke' }, '+=.5');
    });
    tl.to(chain.children, { opacity: 0, duration: .4 }, '+=.8').call(function () { out.textContent = ''; });
    return tl;
  };

  /* 9. FreshFood Express : les barres se remplissent dans l'ordre */
  B['freshfood-express'] = function (svg) {
    var bars = [];
    for (var i = 0; i < 5; i++) bars.push(q(svg, 'f' + i));
    var tl = gsap.timeline({ repeat: -1, repeatDelay: 1.2 });
    tl.set(bars, { scaleX: 0, transformOrigin: '0% 50%' })
      .to(bars, { scaleX: 1, duration: .9, stagger: .18, ease: 'power3.out' })
      .to(bars[0], { opacity: .55, duration: .35, repeat: 3, yoyo: true }, '+=.2')
      .to(bars, { scaleX: 0, duration: .5, stagger: .05, ease: 'power2.in' }, '+=1.4');
    return tl;
  };

  window.Illus = {
    init: function (reduce) {
      document.querySelectorAll('svg.illu').forEach(function (svg) {
        var b = B[svg.getAttribute('data-illu')];
        if (!b || (window.__webgl && svg.closest('[data-scene]'))) return;
        var tl = b(svg);
        if (reduce) { tl.progress(.6).pause(); return; }
        tl.pause();
        ScrollTrigger.create({
          trigger: svg, start: 'top bottom', end: 'bottom top',
          onToggle: function (self) { self.isActive ? tl.play() : tl.pause(); }
        });
      });
    }
  };
})();
