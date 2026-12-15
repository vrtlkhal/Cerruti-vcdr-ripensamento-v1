/* Cerruti Roma · Prenota: il metro da sarto gira intorno al calendario.
   Il nastro è un anello inclinato e ondulato (come nel disegno: ricciolo a sinistra, S davanti, anello a destra)
   che ruota davvero attorno al calendario: la parte davanti passa dietro e quella dietro torna davanti.
   Al passaggio del mouse rallenta e si ferma; riparte all'uscita. */
(function () {
  var svg = document.querySelector('.prenota-ico');
  if (!svg || !svg.querySelector('.pi-front')) return;
  var NS = 'http://www.w3.org/2000/svg', S = 0.54;
  /* misure del disegno (coordinate dell'immagine) portate nell'icona */
  var CX = 262 + (770 - 767.5) * S, CY = 262 + (527 - 459) * S, R = 387 * S, B = 66 * S, HW = 32 * S;
  var GB = svg.querySelector('.pi-back'), GF = svg.querySelector('.pi-front');
  function mk(g, cls) { var p = document.createElementNS(NS, 'path'); p.setAttribute('class', cls); g.appendChild(p); return p; }
  var L = { back: { fill: mk(GB, 'rb-fill rb-in'), edge: mk(GB, 'l'), tick: mk(GB, 't') }, front: { fill: mk(GF, 'rb-fill'), edge: mk(GF, 'l'), tick: mk(GF, 't') } };
  var SAMP = 240, TICKS = 100, TAU = Math.PI * 2;
  function f(x, y) { return x.toFixed(2) + ' ' + y.toFixed(2); }
  function draw(phi) {
    var out = { back: { fill: '', edge: '', tick: '' }, front: { fill: '', edge: '', tick: '' } }, runs = [], cur = null, i;
    for (i = 0; i <= SAMP; i++) {
      var a = TAU * i / SAMP, x = CX + R * Math.cos(a), yc, side = Math.sin(a) >= 0 ? 'front' : 'back';
      /* l'ondulazione (sin 2a) ruota con l'anello: la forma si muove davvero */
      yc = CY - B * Math.sin(2 * (a - phi));
      var top = [x, yc - HW], bot = [x, yc + HW];
      if (!cur || cur.side !== side) { if (cur) { cur.t.push(top); cur.b.push(bot); } cur = { side: side, t: [], b: [] }; runs.push(cur); }
      cur.t.push(top); cur.b.push(bot);
    }
    runs.forEach(function (r) {
      var o = out[r.side], ft = r.t.map(function (p) { return f(p[0], p[1]); }), fb = r.b.map(function (p) { return f(p[0], p[1]); });
      o.fill += 'M' + ft.join('L') + 'L' + fb.slice().reverse().join('L') + 'Z';
      o.edge += 'M' + ft.join('L') + 'M' + fb.join('L');
    });
    for (var k = 0; k < TICKS; k++) { /* tacche solidali con il nastro: girano con lui */
      var a2 = (TAU * k / TICKS + phi) % TAU, x2 = CX + R * Math.cos(a2), y2 = CY - B * Math.sin(2 * (a2 - phi)) - HW, len = (k % 5 === 0 ? 0.62 : 0.32) * 2 * HW;
      if (Math.abs(Math.sin(a2)) < 0.06) continue; /* sul bordo di profilo non si vedono */
      out[Math.sin(a2) >= 0 ? 'front' : 'back'].tick += 'M' + f(x2, y2) + 'L' + f(x2, y2 + len);
    }
    ['back', 'front'].forEach(function (s) { ['fill', 'edge', 'tick'].forEach(function (q) { L[s][q].setAttribute('d', out[s][q] || 'M0 0'); }); });
  }
  var phi = 0;
  draw(phi);
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var btn = svg.closest('a, button'), hold = false, v = 1, last = null, SPEED = TAU / 16000; /* un giro ogni 16 s */
  if (btn) {
    btn.addEventListener('mouseenter', function () { hold = true; });
    btn.addEventListener('mouseleave', function () { hold = false; });
    btn.addEventListener('focus', function () { hold = true; });
    btn.addEventListener('blur', function () { hold = false; });
  }
  function frame(now) {
    var dt = last === null ? 0 : Math.min(now - last, 100); last = now;
    if (!(btn && btn.classList.contains('is-docked')) && svg.getBoundingClientRect().width) {
      v += ((hold ? 0 : 1) - v) * Math.min(1, dt / 220);
      if (v > 0.001) { phi = (phi + dt * SPEED * v) % TAU; draw(phi); }
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
