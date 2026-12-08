(function () {
  var view = document.getElementById('metro-view');
  var tape = document.getElementById('tape');
  var track = document.getElementById('metro-track');

  // Il metro: un'etichetta per decennio, più il 1948 e il 2026.
  function buildTape() {
    var px = parseFloat(getComputedStyle(document.querySelector('.metro')).getPropertyValue('--px'));
    var pad = document.querySelector('.stop').offsetLeft;
    for (var y = 1948; y <= 2026; y += 1) {
      if (y % 10 !== 0 && y !== 1948 && y !== 2026) continue;
      var s = document.createElement('span');
      s.textContent = y;
      s.style.left = pad + (y - 1948) * px + 'px';
      tape.appendChild(s);
    }
  }
  buildTape();

  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  var mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', function () {
    // Ritmo unico per tutte le rivelazioni.
    gsap.utils.toArray('[data-r]').forEach(function (el) {
      gsap.from(el, {
        autoAlpha: 0, y: 28, duration: 0.9, ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true }
      });
    });

    // ROMA: si entra dalla porta del numero 46.
    var img = document.getElementById('facade');
    function doorOrigin() {
      // Posizione della porta nella foto, corretta per object-fit: cover.
      var w = img.offsetWidth, h = img.offsetHeight;
      var nw = img.naturalWidth || 3200, nh = img.naturalHeight || 1796;
      var k = Math.max(w / nw, h / nh);
      var rw = nw * k, rh = nh * k;
      var ox = (w - rw) * 0.62 + rw * 0.605;
      var oy = (h - rh) * 0.5 + rh * 0.79;
      return ox + 'px ' + oy + 'px';
    }
    gsap.set(img, { transformOrigin: doorOrigin });
    var tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: '.hero', start: 'top top', end: '+=140%', pin: true, scrub: 0.6, invalidateOnRefresh: true }
    });
    tl.to(img, { scale: 7, ease: 'power2.in', duration: 1 }, 0)
      .to('.hero-band', { autoAlpha: 0, duration: 0.25 }, 0)
      .to('.hero-fade', { opacity: 1, duration: 0.3 }, 0.7)
      .set(img, { autoAlpha: 0 }, 1);
    ScrollTrigger.addEventListener('refreshInit', function () { gsap.set(img, { transformOrigin: doorOrigin() }); });

    // 1948: il numero sale da sotto la soglia.
    gsap.from('.anno-num', {
      yPercent: 12, autoAlpha: 0, duration: 1.2, ease: 'power2.out',
      scrollTrigger: { trigger: '.anno', start: 'top 70%', once: true }
    });

    // ATELIER: un passo indietro, e si vede tutta la stanza.
    gsap.fromTo('#atelier-img', { scale: 1.45 }, {
      scale: 1, ease: 'none',
      scrollTrigger: { trigger: '.ate-stage', start: 'top top', end: '+=80%', pin: true, scrub: 0.6 }
    });
  });

  // IL METRO: si srotola con lo scroll, solo su schermi larghi.
  mm.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', function () {
    var metro = document.querySelector('.metro');
    metro.classList.add('is-pinned');
    var dist = function () { return track.scrollWidth - view.clientWidth; };
    gsap.to(track, {
      x: function () { return -dist(); }, ease: 'none',
      scrollTrigger: { trigger: metro, start: 'top top', end: function () { return '+=' + dist(); }, pin: true, scrub: 0.6, invalidateOnRefresh: true }
    });
    return function () { metro.classList.remove('is-pinned'); };
  });

  window.addEventListener('load', function () { ScrollTrigger.sort(); ScrollTrigger.refresh(); });
})();
