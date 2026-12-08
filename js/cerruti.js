(function () {
  var motion = document.documentElement.classList.contains('motion');
  var lenis = null;

  /* ---------- Menu mobile ---------- */
  var burger = document.querySelector('.nav-burger');
  var menu = document.getElementById('menu');
  function setMenu(open) {
    burger.setAttribute('aria-expanded', open);
    if (open) {
      menu.hidden = false;
      if (lenis) lenis.stop();
      if (motion && window.gsap) {
        gsap.fromTo(menu, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'expo.inOut' });
        gsap.fromTo(menu.querySelectorAll('nav a'), { yPercent: 40, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 1.1, stagger: 0.07, ease: 'power4.out', delay: 0.35 });
      }
    } else {
      if (lenis) lenis.start();
      if (motion && window.gsap) {
        gsap.to(menu, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.8, ease: 'expo.inOut', onComplete: function () { menu.hidden = true; } });
      } else menu.hidden = true;
    }
  }
  burger.addEventListener('click', function () { setMenu(burger.getAttribute('aria-expanded') !== 'true'); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); burger.focus(); } });
  menu.querySelectorAll('nav a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault(); e.stopPropagation();
      setMenu(false);
      var target = document.querySelector(a.getAttribute('href'));
      if (lenis) lenis.scrollTo(target, { duration: 2 });
      else target.scrollIntoView();
    });
  });

  /* ---------- I nostri brand: due file di loghi in loop, versi opposti ---------- */
  var br = document.querySelector('.br-marquee');
  if (br && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var brTracks = br.querySelectorAll('.br-track');
    brTracks.forEach(function (tr) {
      var set = tr.innerHTML.replace(/<li /g, '<li aria-hidden="true" ').replace(/<a /g, '<a tabindex="-1" ');
      tr.insertAdjacentHTML('beforeend', set + set + set); // 4 copie: la metà copre sempre lo schermo
    });
    br.classList.add('is-loop');
    var brDur = function () {
      brTracks.forEach(function (tr) { tr.style.setProperty('--br-dur', Math.max(60, tr.scrollWidth / 2 / 16) + 's'); });
    };
    brDur();
    window.addEventListener('load', brDur);
  }

  /* ---------- Recensioni: nastro orizzontale infinito ----------
     Scorre da solo e si può trascinare in entrambe le direzioni (mouse, dito, trackpad), con inerzia.
     Le carte vengono clonate quanto basta a coprire lo schermo; la posizione si avvolge su sé stessa. */
  var rv = document.querySelector('.rv-marquee');
  if (rv) (function () {
    var track = rv.querySelector('.rv-track');
    var originals = Array.prototype.slice.call(track.children);
    var AUTO = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 38; // px al secondo
    var setW = 0, x = 0, vel = 0, drag = false, hover = false, visible = true;
    var lastX = 0, lastT = 0, prevT = 0, raf = 0;

    function build() {
      track.querySelectorAll('[data-clone]').forEach(function (n) { n.remove(); });
      var first = originals[0], last = originals[originals.length - 1];
      setW = last.offsetLeft + last.offsetWidth + parseFloat(getComputedStyle(last).marginRight) - first.offsetLeft;
      var copies = Math.ceil(rv.clientWidth / setW) + 1;
      for (var i = 0; i < copies; i++) originals.forEach(function (li) {
        var c = li.cloneNode(true); c.setAttribute('aria-hidden', 'true'); c.setAttribute('data-clone', ''); track.appendChild(c);
      });
      render();
    }
    function render() {
      x = ((x % setW) - setW) % setW; // sempre in [-setW, 0)
      track.style.transform = 'translate3d(' + x + 'px,0,0)';
    }
    function tick(t) {
      raf = 0;
      if (!visible) return;
      var dt = prevT ? Math.min((t - prevT) / 1000, 0.05) : 0; prevT = t;
      if (!drag) {
        if (glide) { var g = Math.abs(glide) < 0.5 ? glide : glide * Math.min(1, dt * 7); x += g; glide -= g; }
        x += vel * dt;
        vel *= Math.pow(0.04, dt);                  // inerzia che si spegne
        x -= (hover ? AUTO * 0.3 : AUTO) * dt;      // deriva lenta, rallenta sotto il mouse
      }
      render();
      raf = requestAnimationFrame(tick);
    }
    function start() { if (!raf) { prevT = 0; raf = requestAnimationFrame(tick); } }

    rv.classList.add('is-loop');
    build();
    start();

    /* frecce: una carta alla volta, con scivolata morbida (si sommano se cliccate di seguito) */
    var glide = 0, head = document.querySelector('.rv-head'), T = window.cerT || function (s) { return s; };
    if (head) {
      var nav = document.createElement('div'); nav.className = 'rv-nav';
      [['prev', 'Recensione precedente', '←', 1], ['next', 'Recensione successiva', '→', -1]].forEach(function (d) {
        var b = document.createElement('button'); b.type = 'button'; b.className = 'rv-arrow rv-' + d[0];
        b.setAttribute('aria-label', T(d[1])); b.innerHTML = '<span aria-hidden="true">' + d[2] + '</span>';
        b.addEventListener('click', function () {
          var c = originals[0], step = c.offsetWidth + parseFloat(getComputedStyle(c).marginRight);
          vel = 0; glide += d[3] * step; start();
        });
        nav.appendChild(b);
      });
      head.appendChild(nav);
    }

    rv.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      glide = 0; drag = true; vel = 0; lastX = e.clientX; lastT = performance.now();
      rv.classList.add('is-drag');
      try { rv.setPointerCapture(e.pointerId); } catch (err) {}
    });
    rv.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var now = performance.now(), dx = e.clientX - lastX, dt = Math.max((now - lastT) / 1000, 0.001);
      x += dx; vel = vel * 0.6 + (dx / dt) * 0.4;
      lastX = e.clientX; lastT = now;
    });
    function release() {
      if (!drag) return;
      drag = false; rv.classList.remove('is-drag');
      if (performance.now() - lastT > 80) vel = 0;  // fermo prima di lasciare: niente lancio
      vel = Math.max(-2500, Math.min(2500, vel));
    }
    rv.addEventListener('pointerup', release);
    rv.addEventListener('pointercancel', release);
    rv.addEventListener('lostpointercapture', release);
    // trackpad / rotella orizzontale (lo scroll verticale passa alla pagina)
    rv.addEventListener('wheel', function (e) {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { e.preventDefault(); x -= e.deltaX; vel = 0; }
    }, { passive: false });
    rv.addEventListener('mouseenter', function () { hover = true; });
    rv.addEventListener('mouseleave', function () { hover = false; });
    // tastiera: frecce sinistra/destra
    rv.setAttribute('tabindex', '0');
    rv.setAttribute('aria-label', (window.cerT || String)('Recensioni: trascina o usa le frecce per scorrere'));
    rv.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { vel = -900; e.preventDefault(); }
      if (e.key === 'ArrowLeft') { vel = 900; e.preventDefault(); }
    });
    // fuori schermo si ferma (niente lavoro inutile)
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en) {
      visible = en[0].isIntersecting; if (visible) start();
    }).observe(rv);
    var rz; window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(build, 150); });
  })();

  if (!motion || !window.gsap || !window.ScrollTrigger || !window.Lenis) {
    document.documentElement.classList.remove('motion');
    return;
  }
  gsap.registerPlugin(ScrollTrigger);

  /* Ritmo comune: lento, morbido, mai a scatti */
  var SCRUB = 1.4;
  var EASE = 'power4.out';

  /* ---------- Testo diviso: parole (o lettere) dentro finestre ---------- */
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function split(el) {
    var text = el.textContent.trim();
    var chars = el.dataset.split === 'chars';
    var html = text.split(' ').map(function (word) {
      var inner = chars
        ? Array.from(word).map(function (c) { return '<span class="c">' + esc(c) + '</span>'; }).join('')
        : '<i>' + esc(word) + '</i>';
      return '<span class="w">' + inner + '</span>';
    }).join(' ');
    el.innerHTML = '<span class="vh">' + esc(text) + '</span><span aria-hidden="true">' + html + '</span>';
  }
  document.querySelectorAll('[data-split]').forEach(split);
  function pieces(el) { return el.querySelectorAll('.w>i, .c'); }

  function reveal(el, extra) {
    gsap.from(pieces(el), Object.assign({
      yPercent: 130, duration: 1.8, ease: EASE, stagger: 0.06,
      scrollTrigger: { trigger: el, start: 'top 85%', once: true }
    }, extra || {}));
  }
  // frase che si accende parola per parola mentre la pagina scorre
  function glow(el, trigger, start, end) {
    gsap.fromTo(el.querySelectorAll('.w>i'), { opacity: 0.12 }, {
      opacity: 1, stagger: 0.1, ease: 'none',
      scrollTrigger: { trigger: trigger || el, start: start || 'top 75%', end: end || 'center 45%', scrub: SCRUB }
    });
  }

  /* ---------- Lenis + GSAP ---------- */
  lenis = new Lenis({ lerp: 0.065, wheelMultiplier: 0.85, touchMultiplier: 1.3, anchors: { duration: 2 } });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
  gsap.ticker.lagSmoothing(0);
  lenis.stop();

  /* ---------- Ingresso: 1948 → oggi, poi il sipario sale ---------- */
  var loader = document.querySelector('.loader');
  var num = document.querySelector('.loader-num');
  var heroTitle = document.querySelector('.hero-title');
  var counter = { v: 1948 };
  var oggi = new Date().getFullYear();
  var intro = gsap.timeline({
    paused: true,
    onComplete: function () { loader.style.display = 'none'; lenis.start(); }
  });
  intro
    .from('.loader-logo', { autoAlpha: 0, y: 12, duration: 1.1, ease: 'power3.out' })
    .from(num, { autoAlpha: 0, duration: 0.8 }, 0.5)
    .to(counter, { v: oggi, duration: 1.6, ease: 'power2.inOut', onUpdate: function () { num.textContent = Math.round(counter.v); } }, 0.6)
    .to(['.loader-logo', num], { autoAlpha: 0, y: -10, duration: 0.9, stagger: 0.06, ease: 'power2.inOut' }, '+=0.3')
    .to(loader, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.5, ease: 'expo.inOut' }, '-=0.3')
    .from('.hero-photo', { scale: 1.2, duration: 2.8, ease: 'expo.out' }, '-=1.1')
    .from(pieces(heroTitle), { yPercent: 130, duration: 1.9, ease: EASE, stagger: 0.035 }, '-=2.3')
    .from(['.hero-what', '.hero-where', '.hero-cue', '.nav', '.prenota'], { autoAlpha: 0, y: 12, duration: 1.4, stagger: 0.12, ease: 'power3.out' }, '-=1.3');

  // già vista in questa sessione: corre veloce; un tocco o un tasto la fanno correre in ogni caso
  var seen = false;
  try { seen = sessionStorage.getItem('cerIntro') === '1'; sessionStorage.setItem('cerIntro', '1'); } catch (e) {}
  if (seen) intro.timeScale(4);
  function skip() { if (intro.progress() < 1) intro.timeScale(5); }
  loader.addEventListener('pointerdown', skip);
  window.addEventListener('keydown', skip, { once: true });

  var started = false;
  function go() { if (!started) { started = true; intro.play(); } }
  Promise.race([
    document.fonts ? document.fonts.ready : Promise.resolve(),
    new Promise(function (r) { setTimeout(r, 1400); })
  ]).then(go);

  /* ---------- La facciata: si entra dalla porta del numero 46 ---------- */
  var img = document.getElementById('facade');
  function doorOrigin() {
    var w = img.offsetWidth, h = img.offsetHeight;
    var nw = img.naturalWidth || 1603, nh = img.naturalHeight || 964;
    var k = Math.max(w / nw, h / nh), rw = nw * k, rh = nh * k;
    return ((w - rw) * 0.5 + rw * 0.47) + 'px ' + ((h - rh) * 0.55 + rh * 0.56) + 'px';
  }
  gsap.set(img, { transformOrigin: doorOrigin() });
  ScrollTrigger.addEventListener('refreshInit', function () { gsap.set(img, { transformOrigin: doorOrigin() }); });
  gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: '.hero', start: 'top top', end: '+=110%', pin: true, scrub: SCRUB }
  })
    .to(img, { scale: 3, ease: 'power2.in', duration: 1 }, 0)
    .to('.hero-copy', { yPercent: -20, autoAlpha: 0, duration: 0.45, ease: 'power1.in' }, 0)
    .to(['.hero-cue', '.hero-shade'], { autoAlpha: 0, duration: 0.3 }, 0)
    .to(img, { autoAlpha: 0, duration: 0.35, ease: 'power1.in' }, 0.65);

  /* ---------- Chi Siamo ---------- */
  glow(document.querySelector('.mf-text'), '.manifesto', 'top 70%', 'center 40%');
  gsap.fromTo('.mf-year', { scale: 1.15, xPercent: -47, opacity: 0.35 }, { scale: 0.95, xPercent: -53, opacity: 1, ease: 'none',
    scrollTrigger: { trigger: '.manifesto', start: 'top bottom', end: 'bottom top', scrub: SCRUB } });

  reveal(document.querySelector('.fam-title'));
  var desktop = matchMedia('(min-width: 901px)').matches;
  var filoTl = gsap.timeline({
    scrollTrigger: { trigger: '.filo', start: 'top 85%', end: 'bottom 45%', scrub: SCRUB }
  });
  filoTl.fromTo('.filo-line', desktop ? { scaleX: 0 } : { scaleY: 0 }, desktop ? { scaleX: 1, duration: 1, ease: 'none' } : { scaleY: 1, duration: 1, ease: 'none' }, 0);
  gsap.utils.toArray('.nodo').forEach(function (n, i, all) {
    var at = desktop ? parseFloat(getComputedStyle(n).getPropertyValue('--at')) / 100 : i / Math.max(1, all.length - 1);
    filoTl.from(n, { autoAlpha: 0, y: n.classList.contains('up') ? 12 : -12, duration: 0.15, ease: 'power2.out' }, Math.max(0, at * 0.95 - 0.04));
  });

  /* ---------- La boutique: la finestra si apre mentre la sezione sale ---------- */
  gsap.timeline({
    scrollTrigger: { trigger: '.atelier', start: 'top bottom', end: 'top top', scrub: SCRUB }
  })
    .fromTo('.ate-frame', { clipPath: 'inset(16% 22% 16% 22%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power1.inOut', duration: 1 }, 0)
    .fromTo('#atelier-img', { scale: 1.35 }, { scale: 1, ease: 'power1.out', duration: 1 }, 0);
  reveal(document.querySelector('.ate-title'), { scrollTrigger: { trigger: '.atelier', start: 'top 25%', once: true } });
  gsap.from('.ate-sub', { autoAlpha: 0, y: 14, duration: 1.4, delay: 0.6, ease: 'power3.out', scrollTrigger: { trigger: '.atelier', start: 'top 25%', once: true } });

  /* ---------- Su Misura: i lanifici scorrono, lo scroll li accompagna ---------- */
  reveal(document.querySelector('.lan-title'));
  var loops = [];
  document.querySelectorAll('.mq-inner').forEach(function (inner, i) {
    var span = inner.firstElementChild;
    inner.appendChild(span.cloneNode(true));
    inner.appendChild(span.cloneNode(true));
    var rev = i % 2 === 1;
    loops.push(gsap.fromTo(inner, { xPercent: rev ? -33.333 : 0 }, { xPercent: rev ? 0 : -33.333, duration: 70, ease: 'none', repeat: -1 }));
  });
  var speed = { v: 1 };
  function applySpeed() { loops.forEach(function (t) { t.timeScale(speed.v); }); }
  lenis.on('scroll', function (e) {
    var dir = e.direction === -1 ? -1 : 1;
    gsap.to(speed, { v: dir * (1 + Math.min(Math.abs(e.velocity || 0) / 8, 2.5)), duration: 1, ease: 'power2.out', overwrite: true, onUpdate: applySpeed });
    settle.restart(true);
  });
  var settle = gsap.delayedCall(0.2, function () {
    gsap.to(speed, { v: speed.v < 0 ? -1 : 1, duration: 1.8, ease: 'power2.out', overwrite: true, onUpdate: applySpeed });
  }).pause();

  /* Una frase del sito, da sola */
  glow(document.querySelector('.detto-text'), '.detto', 'top 65%', 'center 45%');

  /* ---------- Eccellenza sartoriale: la sezione si ferma e le tre carte scorrono di lato ----------
     Su schermi larghi: pin + traslazione orizzontale; ogni carta si apre dal centro mentre entra.
     Su telefono: restano in colonna. */
  reveal(document.querySelector('.mis-title'));
  var mm = gsap.matchMedia();
  mm.add('(min-width: 901px)', function () {
    var track = document.querySelector('.cards');
    var dist = function () { return Math.max(0, track.scrollWidth - innerWidth); };
    var slide = gsap.to(track, {
      x: function () { return -dist(); }, ease: 'none',
      scrollTrigger: { trigger: '.misura', start: 'top top', end: function () { return '+=' + dist(); }, pin: true, scrub: SCRUB, invalidateOnRefresh: true }
    });
    gsap.utils.toArray('.card').forEach(function (card, i) {
      var box = card.querySelector('.card-img');
      var copy = card.querySelectorAll('.card-copy > *');
      if (i === 0) {
        gsap.fromTo(box, { clipPath: 'inset(0% 50% 0% 50%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.9, ease: 'expo.inOut', scrollTrigger: { trigger: '.misura', start: 'top 60%', once: true } });
        gsap.from(copy, { x: 40, autoAlpha: 0, duration: 1.6, delay: 0.5, ease: 'power3.out', scrollTrigger: { trigger: '.misura', start: 'top 60%', once: true } });
      } else {
        var tl = gsap.timeline({ scrollTrigger: { trigger: card, containerAnimation: slide, start: 'left 100%', end: 'left 35%', scrub: true } });
        tl.fromTo(box, { clipPath: 'inset(0% 50% 0% 50%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power2.inOut', duration: 1 }, 0)
          .from(copy, { x: 60, autoAlpha: 0, ease: 'power2.out', duration: 0.6 }, 0.4);
      }
      gsap.fromTo(box.querySelector('img'), { xPercent: -5 }, { xPercent: 5, ease: 'none',
        scrollTrigger: { trigger: card, containerAnimation: slide, start: 'left right', end: 'right left', scrub: true } });
    });
  });
  mm.add('(max-width: 900px)', function () {
    gsap.utils.toArray('.card').forEach(function (card) {
      var box = card.querySelector('.card-img');
      gsap.fromTo(box, { clipPath: 'inset(0% 50% 0% 50%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.9, ease: 'expo.inOut', scrollTrigger: { trigger: card, start: 'top 80%', once: true } });
      gsap.from(card.querySelectorAll('.card-copy > *'), { y: 30, autoAlpha: 0, duration: 1.6, delay: 0.4, ease: 'power3.out', scrollTrigger: { trigger: card, start: 'top 75%', once: true } });
    });
  });

  /* ---------- Cerimonia ---------- */
  gsap.utils.toArray('.cer-card').forEach(function (card) {
    var box = card.querySelector('.cer-img');
    gsap.fromTo(box, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 2, ease: 'expo.inOut', scrollTrigger: { trigger: card, start: 'top 82%', once: true } });
    gsap.fromTo(box.querySelector('img'), { yPercent: -12 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: SCRUB } });
    gsap.from(card.querySelector('.cer-name'), { y: 20, autoAlpha: 0, duration: 1.5, delay: 0.6, ease: 'power3.out', scrollTrigger: { trigger: card, start: 'top 82%', once: true } });
  });

  /* ---------- I nostri brand ---------- */
  reveal(document.querySelector('.mar-title'));

  /* ---------- Contatti e congedo ---------- */
  reveal(document.querySelector('.app-title'), { stagger: 0.07 });
  gsap.from('.foot-logo', { autoAlpha: 0, y: 20, duration: 1.6, ease: 'power3.out', scrollTrigger: { trigger: '.foot-logo', start: 'top 92%', once: true } });

  /* Questi trigger seguono la sezione fissata: vanno creati dopo, per misurare le posizioni giuste */
  /* ---------- Il fondo cambia colore da un capitolo all'altro ---------- */
  var body = document.body;
  var tones = { nero: '#1E1D1C', carta: '#F6EFD7' };
  var ctaEl = document.querySelector('.prenota');
  var bgZones = gsap.utils.toArray('[data-bg]').map(function (sec) {
    return { tone: tones[sec.dataset.bg], st: ScrollTrigger.create({ trigger: sec, start: 'top 60%', end: 'bottom 60%' }) };
  });
  var currentTone = null;
  function pickTone() {
    var y = lenis.scroll, hit = null;
    bgZones.forEach(function (z) { if (y >= z.st.start && y < z.st.end) hit = z; });
    // tra due zone (es. durante lo scorrimento orizzontale) resta il colore dell'ultima zona iniziata
    if (!hit) bgZones.forEach(function (z) { if (y >= z.st.start) hit = z; });
    if (!hit) hit = bgZones[0];
    if (hit.tone !== currentTone) {
      currentTone = hit.tone;
      ctaEl.classList.toggle('inv', currentTone === tones.carta);
      gsap.to(body, { backgroundColor: currentTone, duration: 1.6, ease: 'power2.inOut', overwrite: 'auto' });
    }
  }
  lenis.on('scroll', pickTone);
  ScrollTrigger.addEventListener('refresh', pickTone);

  /* ---------- Nav: la voce del capitolo in corso ---------- */
  var nav = document.querySelector('.nav');
  var navHidden = false;
  document.querySelectorAll('[data-chapter][id]').forEach(function (sec) {
    var link = document.querySelector('.nav [data-chap="' + sec.id + '"]');
    if (!link) return;
    ScrollTrigger.create({
      trigger: sec, start: 'top 55%', end: 'bottom 55%',
      onToggle: function (self) { link.classList.toggle('is-active', self.isActive); }
    });
  });
  lenis.on('scroll', function (e) {
    var down = e.direction === 1 && e.scroll > innerHeight * 0.6;
    if (down !== navHidden) {
      navHidden = down;
      gsap.to(nav, { yPercent: down ? -100 : 0, duration: 1.1, ease: 'power3.inOut' });
    }
    nav.classList.toggle('solid', e.scroll > innerHeight * 0.9);
  });

  /* Prenota si ritira quando si arriva ai contatti */
  /* ...e su telefono anche sopra le due carte Cerimonia, per non coprirne i nomi */
  var cta = document.querySelector('.prenota');
  var ctaHide = { contatti: false, cer: false };
  function ctaUpdate() {
    var h = ctaHide.contatti || ctaHide.cer;
    gsap.to(cta, { autoAlpha: h ? 0 : 1, y: h ? 20 : 0, duration: 0.9, ease: 'power3.out', overwrite: 'auto' });
  }
  ScrollTrigger.create({
    trigger: '#contatti', start: 'top 85%', end: 'max',
    onToggle: function (self) { ctaHide.contatti = self.isActive; ctaUpdate(); }
  });
  if (!desktop) ScrollTrigger.create({
    trigger: '.cer-grid', start: 'top 75%', end: 'bottom 85%',
    onToggle: function (self) { ctaHide.cer = self.isActive; ctaUpdate(); }
  });

  /* Segni di capitolo: compaiono piano */
  gsap.utils.toArray('.chap').forEach(function (c) {
    gsap.from(c, { autoAlpha: 0, y: 10, duration: 1.4, ease: 'power2.out', scrollTrigger: { trigger: c, start: 'top 88%', once: true } });
  });

  /* Paragrafi: salgono piano */
  gsap.utils.toArray('[data-fade]').forEach(function (el) {
    gsap.from(el, { y: 28, autoAlpha: 0, duration: 1.6, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
  });

  ScrollTrigger.sort();
  window.addEventListener('load', function () { ScrollTrigger.sort(); ScrollTrigger.refresh(); });
})();

/* Prenota: quando arriva il footer la pillola flottante si ritira, quella del footer prende il suo posto */
(function () {
  var cta = document.querySelector('.prenota'), foot = document.querySelector('.foot');
  if (!cta || !foot || !('IntersectionObserver' in window)) return;
  new IntersectionObserver(function (es) { cta.classList.toggle('is-docked', es[0].isIntersecting); }).observe(foot);
})();
