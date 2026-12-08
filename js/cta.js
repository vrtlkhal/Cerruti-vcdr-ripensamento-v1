/* Cerruti Roma · inviti all'azione
   1. WhatsApp con il messaggio già scritto
   2. "Aperto ora" calcolato dagli orari reali (ora di Roma)
   3. Prenota apre un piccolo pannello concierge (WhatsApp, telefono, email, orari) invece di saltare ai contatti
   Senza JavaScript tutti i link Prenota portano comunque a #contatti. */
(function () {
  var T = window.cerT || function (s) { return s; };
  var WA = 'https://wa.me/393450226845';
  var TEL = 'tel:+39063216793';
  var MAIL = 'info@cerrutiviacoladirienzo.it';

  /* 1 · WhatsApp: messaggio precompilato, nella lingua della pagina */
  var waText = '?text=' + encodeURIComponent(T('Buongiorno, vorrei prenotare un appuntamento.'));
  document.querySelectorAll('a[href^="' + WA + '"]').forEach(function (a) { a.href = WA + waText; });

  /* 2 · Aperto ora: lunedì–sabato 10:30–19:30, domenica chiuso (festività non gestite) */
  function status() {
    var p = {};
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Rome', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    var m = parseInt(p.hour, 10) * 60 + parseInt(p.minute, 10), sun = p.weekday === 'Sun', sat = p.weekday === 'Sat';
    if (!sun && m >= 630 && m < 1170) return { open: true, text: T('Aperto ora · fino alle 19:30') };
    if (!sun && m < 630) return { open: false, text: T('Chiuso · apre alle 10:30') };
    if (sat) return { open: false, text: T('Chiuso · riapre lunedì alle 10:30') };
    return { open: false, text: T('Chiuso · riapre domani alle 10:30') };
  }
  function line() {
    var el = document.createElement('p');
    el.className = 'open-now';
    el.innerHTML = '<span class="on-dot" aria-hidden="true"></span><span class="on-txt"></span>';
    return el;
  }
  function paint() {
    var s = status();
    document.querySelectorAll('.open-now').forEach(function (el) {
      el.classList.toggle('is-closed', !s.open);
      el.querySelector('.on-txt').textContent = s.text;
    });
  }
  var actions = document.querySelector('.app-actions');
  if (actions) actions.parentNode.insertBefore(line(), actions.nextSibling);

  /* 3 · Pannello concierge */
  var cc = document.createElement('div');
  cc.className = 'cc';
  cc.id = 'cc';
  cc.setAttribute('role', 'dialog');
  cc.setAttribute('aria-modal', 'true');
  cc.setAttribute('aria-labelledby', 'cc-t');
  cc.setAttribute('aria-hidden', 'true');
  cc.innerHTML =
    '<div class="cc-scrim"></div>' +
    '<div class="cc-card">' +
      '<button type="button" class="cc-x"><span>' + T('Chiudi') + '</span><span aria-hidden="true">×</span></button>' +
      '<p class="cc-tag">' + T('Prenota') + '</p>' +
      '<h2 id="cc-t" class="cc-title">' + T('Prenota subito il tuo appuntamento, è senza impegno.') + '</h2>' +
      '<div class="cc-opts">' +
        '<a class="cc-opt" href="' + WA + waText + '" target="_blank" rel="noopener">WhatsApp<span>+39 345 022 6845</span></a>' +
        '<a class="cc-opt" href="' + TEL + '">' + T('Chiamaci') + '<span>06 32 16 793</span></a>' +
        '<a class="cc-opt" href="mailto:' + MAIL + '?subject=' + encodeURIComponent(T('Appuntamento')) + '">Email<span>' + MAIL + '</span></a>' +
      '</div>' +
      '<div class="cc-info">' +
        '<p>' + T('Dal Lunedì al Sabato dalle 10:30 alle 19:30') + ' <em>' + T('Orario continuato') + '</em></p>' +
        '<p>' + T('Domenica Chiuso') + '</p>' +
        '<p>' + T('Via Cola di Rienzo, 46. 00192 Roma') + '</p>' +
      '</div>' +
    '</div>';
  document.body.appendChild(cc);
  cc.querySelector('.cc-title').insertAdjacentElement('afterend', line());
  paint();
  setInterval(paint, 60000);

  var lastFocus = null;
  function open(from) {
    var menu = document.getElementById('menu'), burger = document.querySelector('.nav-burger');
    if (menu && !menu.hidden && burger) burger.click();
    lastFocus = from || document.activeElement;
    paint();
    cc.classList.add('is-open');
    cc.setAttribute('aria-hidden', 'false');
    document.documentElement.style.overflow = 'hidden';
    setTimeout(function () { cc.querySelector('.cc-opt').focus(); }, 50);
  }
  function close() {
    cc.classList.remove('is-open');
    cc.setAttribute('aria-hidden', 'true');
    document.documentElement.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  window.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('.prenota, .foot-book, .nav-prenota, .menu a[href="#contatti"], [data-cta]');
    if (!a) return;
    e.preventDefault();
    e.stopPropagation();
    open(a);
  }, true);
  cc.querySelector('.cc-x').addEventListener('click', close);
  cc.querySelector('.cc-scrim').addEventListener('click', close);
  document.addEventListener('keydown', function (e) {
    if (!cc.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'Tab') { /* il focus resta nel pannello */
      var f = cc.querySelectorAll('button, a'), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();
