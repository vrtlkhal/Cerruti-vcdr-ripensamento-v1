/* Cerruti Roma · IT / EN
   L'italiano è la lingua sorgente, scritta nell'HTML. In inglese il testo viene sostituito
   prima che le animazioni lo dividano in lettere/parole; cambiare lingua ricarica la pagina.
   Le recensioni Google restano nella lingua originale (lang="it").
   Scelta salvata in localStorage ("cerLang"); ?lang=en / ?lang=it forza la lingua. */
(function () {
  var EN = {
    /* head */
    'Cerruti Roma dal 1948 — Via Cola di Rienzo 46, Roma': 'Cerruti Roma dal 1948 — Via Cola di Rienzo 46, Rome',
    'Fondato nel 1948, Cerruti Roma nacque come bottega artigianale specializzata nell’abbigliamento classico e su misura uomo a Roma. Via Cola di Rienzo 46, Prati.':
      'Founded in 1948, Cerruti Roma began as an artisan workshop specialising in classic and made-to-measure menswear in Rome. Via Cola di Rienzo 46, Prati.',
    'Pagina non inclusa — Cerruti Roma dal 1948': 'Page not included — Cerruti Roma dal 1948',

    /* nav, menu */
    'Chi Siamo': 'About Us',
    'Su Misura': 'Made to Measure',
    'Cerimonia': 'Ceremony',
    'Contatti': 'Contact',
    'Prenota': 'Book',
    'Via Cola di Rienzo, 46 Roma (Centro – Prati)': 'Via Cola di Rienzo, 46 Rome (Centro – Prati)',

    /* hero */
    'Abiti da uomo e Su misura': 'Men’s suits and Made to Measure',

    /* chi siamo */
    'Fondato nel 1948, Cerruti Roma nacque come bottega artigianale specializzata nell’abbigliamento classico e su misura uomo a Roma.':
      'Founded in 1948, Cerruti Roma began as an artisan workshop specialising in classic and made-to-measure menswear in Rome.',
    'Tre generazioni di eleganza': 'Three generations of&nbsp;elegance',
    'Nella Boutique si respira l’atmosfera di una tradizione di famiglia che si tramanda da oltre settant’anni.':
      'In the Boutique you breathe the atmosphere of a family tradition handed down for more than seventy&nbsp;years.',
    'Bottega artigianale': 'Artisan workshop',
    'Bottega Storica': 'Historic Shop',

    /* atelier */
    'Una boutique senza tempo dal design prestigioso': 'A timeless boutique of distinguished design',
    'Made in Italy e Made in England': 'Made in Italy and Made in England',

    /* su misura */
    'Indossa il valore del Made in Italy.': 'Wear the value of Made in&nbsp;Italy.',
    'Oltre 500 varianti di stoffe aggiornate stagionalmente secondo le ultime tendenze.':
      'Over 500 fabric variants, updated every season to follow the latest trends.',
    'L’eleganza è la sola bellezza che non sfiorisce mai.': 'Elegance is the only beauty that never&nbsp;fades.',
    'Una selezione delle recensioni': 'A selection of reviews',
    'Eccellenza sartoriale': 'Excellence in Sartoria',
    'Realizziamo capi Made to Measure con la stessa cura e precisione di un sarto tradizionale. La selezione dei tessuti è ricchissima, perdersi tra lane pregiate, tweed inglesi e flanelle italiane è uno dei momenti fondamentali per la scelta dell’abito perfetto.':
      'We make Made to Measure garments with the same care and precision as a traditional tailor. The selection of fabrics is vast: losing yourself among fine wools, English tweeds and Italian flannels is one of the key moments in choosing the perfect suit.',
    'Il cliente ha l’opportunità, già dalla prima prova, di indossare un capo test per aiutarlo nella scelta del modello finale.':
      'From the very first fitting, the client can wear a test garment to help choose the final model.',
    'In soli 30 giorni lavorativi, o 15 giorni su richiesta, il capo è pronto per il ritiro in negozio.':
      'In just 30 working days, or 15 days on request, the garment is ready for collection in store.',

    /* cerimonia */
    'Abiti da Sposo Ready to wear e Su misura': 'Groom’s Suits<br> <em>Ready-to-wear</em> and <em>Made&nbsp;to&nbsp;Measure</em>',
    'Blu in tutte le sue sfumature domina la collezione.': 'Blue, in all its shades, dominates the&nbsp;collection.',
    'Cerimonia Uomo': 'Men’s Ceremony',
    'Cerimonia Country': 'Country Ceremony',

    /* brand, recensioni */
    'I nostri brand': 'Our brands',
    'Visita lo Shop Online': 'Visit the Online Shop',
    'Recensioni Google': 'Google Reviews',
    'Recensioni: trascina o usa le frecce per scorrere': 'Reviews: drag or use the arrow keys to scroll',

    /* contatti, footer */
    'Prenota subito il tuo appuntamento, è senza impegno.': 'Book your appointment now, with no&nbsp;obligation.',
    'Scrivici su WhatsApp': 'Message us on WhatsApp',
    'Chiamaci 06 32 16 793': 'Call us 06 32 16 793',
    'Via Cola di Rienzo, 46. 00192 Roma': 'Via Cola di Rienzo, 46. 00192 Rome',
    'Dal Lunedì al Sabato dalle 10:30 alle 19:30': 'Monday to Saturday, 10:30 to 19:30',
    'Orario continuato': 'Open all day, no lunch break',
    'Domenica Chiuso': 'Sunday Closed',
    'Cerruti Roma dal 1948 S.R.L. Sede Legale – Via Cola di Rienzo 46 00192 Roma, Italia P.I. 11377611006 — REA · RM-1298397 · Privacy · Cookie Policy':
      'Cerruti Roma dal 1948 S.R.L. Registered office – Via Cola di Rienzo 46 00192 Roma, Italy VAT no. 11377611006 — REA · RM-1298397 · <a href="https://www.iubenda.com/privacy-policy/59425242/legal">Privacy</a> · <a href="https://www.iubenda.com/privacy-policy/59425242/cookie-policy">Cookie Policy</a>',

    /* pagina bozza */
    'Bozza · solo homepage': 'Draft · homepage only',
    'Questa pagina non fa parte della bozza': 'This page is not part of the draft',
    'Questa bozza presenta soltanto la homepage, come proposta per una nuova direzione di design.':
      'This draft shows only the homepage, as a proposal for a new design direction.',
    'Torna alla homepage': 'Back to the homepage',

    /* alt, aria-label */
    'Una giacca imbastita su un Chesterfield, accanto ai campionari di stoffe.': 'A basted jacket on a Chesterfield sofa, beside fabric swatch books.',
    'L\'interno della boutique: nicchie gialle illuminate, armadi in legno e lacca nera, pavimento in marmo a scacchi.':
      'Inside the boutique: illuminated yellow niches, wood and black-lacquer cabinets, a chequered marble floor.',
    'La facciata di Cerruti in Via Cola di Rienzo 46: travertino, lanterne nere e la porta in legno con i rombi.':
      'The Cerruti shop front at Via Cola di Rienzo 46: travertine, black lanterns and the wooden door with its diamond panels.',
    'Dettaglio di una giacca da cerimonia.': 'Detail of a ceremony jacket.',
    'Mani che lavorano una stoffa su un banco di legno, con un metro da sarto al collo.': 'Hands working a fabric on a wooden bench, a tailor’s tape around the neck.',
    'Sposo in tight blu con gilet e cravatta grigio perla.': 'Groom in a blue morning suit with pearl-grey waistcoat and tie.',
    'Sposo in abito tre pezzi color tabacco tra i canneti.': 'Groom in a tobacco three-piece suit among the reeds.',

    /* inviti all'azione */
    'Retaggio': 'Heritage',
    'Prenota la prima prova': 'Book your first fitting',
    'Prenota per il tuo matrimonio': 'Book for your wedding',
    'Prenota il tuo appuntamento': 'Book your appointment',
    'Indicazioni': 'Directions',
    'Chiamaci': 'Call us',
    'Chiudi': 'Close',
    'Le case che scegliamo': 'The houses we choose',
    'Scopri la collezione': 'Discover the collection',
    'Foto in negozio · dal cliente': 'In-store photo · from the client',
    '[Perché scegliamo questa casa: una riga dal cliente]': '[Why we carry this house: one line from the client]',
    'Recensione precedente': 'Previous review',
    'Recensione successiva': 'Next review',
    'Appuntamento': 'Appointment',
    'Buongiorno, vorrei prenotare un appuntamento.': 'Hello, I would like to book an appointment.',
    'Aperto ora · fino alle 19:30': 'Open now · until 19:30',
    'Chiuso · apre alle 10:30': 'Closed · opens at 10:30',
    'Chiuso · riapre domani alle 10:30': 'Closed · reopens tomorrow at 10:30',
    'Chiuso · riapre lunedì alle 10:30': 'Closed · reopens Monday at 10:30',

    /* bottone lingua */
    'English version': 'Versione italiana'
  };

  var PAT = [
    [/^(\d+),(\d+)$/, '$1.$2'],
    [/^(\d+(?:,\d+)?) stelle su 5$/, function (m, n) { return n.replace(',', '.') + ' out of 5 stars'; }],
    [/^(\d+) recensioni su Google$/, '$1 Google reviews'],
    [/^La pagina “(.+)” non fa parte di questa bozza$/, function (m, n) { return 'The “' + T(n) + '” page is not part of this draft'; }],
    [/^(.+) \(non inclusa\) — Cerruti Roma dal 1948$/, function (m, n) { return T(n) + ' (not included) — Cerruti Roma dal 1948'; }]
  ];

  var lang = 'it';
  try {
    var q = new URLSearchParams(location.search).get('lang');
    if (q === 'en' || q === 'it') localStorage.setItem('cerLang', q);
    lang = localStorage.getItem('cerLang') === 'en' ? 'en' : 'it';
  } catch (e) {}

  function norm(s) { return s.replace(/ /g, ' ').replace(/\s+/g, ' ').trim(); }
  function plain(h) { return h.replace(/<br\s*\/?>/g, ' ').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' '); }
  /* testo semplice (per textContent, attributi, titoli) */
  function T(s) {
    if (lang !== 'en' || !s) return s;
    var k = norm(s);
    if (Object.prototype.hasOwnProperty.call(EN, k)) return plain(EN[k]);
    for (var i = 0; i < PAT.length; i++) if (PAT[i][0].test(k)) return k.replace(PAT[i][0], PAT[i][1]);
    return s;
  }

  var root = document.documentElement;
  root.lang = lang;
  if (lang === 'en') {
    document.title = T(document.title);
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', T(md.getAttribute('content')));
  }

  var SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEMPLATE: 1 };
  function apply() {
    if (lang !== 'en' || !document.body) return;
    var all = document.body.getElementsByTagName('*'), hits = [], leaves = [];
    for (var i = 0; i < all.length; i++) {
      var el = all[i];
      if (SKIP[el.tagName] || el.closest('svg,[lang="it"]')) continue;
      ['alt', 'aria-label', 'title'].forEach(function (a) {
        var v = el.getAttribute(a); if (v) { var n = T(v); if (n !== v) el.setAttribute(a, n); }
      });
      var t = el.textContent;
      if (!t || t.length > 700) continue;
      var k = norm(t);
      if (Object.prototype.hasOwnProperty.call(EN, k)) hits.push(el);
      else if (!el.children.length) leaves.push(el);
    }
    /* solo l'elemento più interno che contiene la frase intera */
    hits = hits.filter(function (el) { return !hits.some(function (o) { return o !== el && el.contains(o); }); });
    hits.forEach(function (el) { el.innerHTML = EN[norm(el.textContent)]; });
    leaves.forEach(function (el) { var n = T(el.textContent); if (n !== el.textContent) el.textContent = n; });
    /* le recensioni restano in italiano: lo dichiariamo */
    document.querySelectorAll('.rv-card blockquote, .rv-name').forEach(function (e) { e.setAttribute('lang', 'it'); });
  }

  var FLAG = {
    it: '<svg viewBox="0 0 3 2" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path fill="#009246" d="M0 0h1v2H0z"/><path fill="#fff" d="M1 0h1v2H1z"/><path fill="#ce2b37" d="M2 0h1v2H2z"/></svg>',
    en: '<svg viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><clipPath id="ukt-ID"><path d="M30 15h30v15zv15H0zH0V0zV0h30z"/></clipPath><path fill="#012169" d="M0 0h60v30H0z"/><path stroke="#fff" stroke-width="6" d="M0 0l60 30m0-30L0 30"/><path stroke="#C8102E" stroke-width="4" d="M0 0l60 30m0-30L0 30" clip-path="url(#ukt-ID)"/><path stroke="#fff" stroke-width="10" d="M30 0v30M0 15h60"/><path stroke="#C8102E" stroke-width="6" d="M30 0v30M0 15h60"/></svg>'
  };
  function toggle() {
    if (!document.body || document.querySelector('.lang-flag')) return;
    var other = lang === 'en' ? 'it' : 'en';
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'lang-flag';
    b.lang = other;
    b.setAttribute('aria-label', other === 'en' ? 'English version' : 'Versione italiana');
    b.title = b.getAttribute('aria-label');
    b.innerHTML = FLAG[other].replace(/ID/g, 'f');
    function go() {
      try { localStorage.setItem('cerLang', other); } catch (e) {}
      var u = new URL(location.href);
      if (u.searchParams.has('lang')) { u.searchParams.delete('lang'); location.replace(u.href); }
      else location.reload();
    }
    b.addEventListener('click', go);
    document.body.appendChild(b);
    /* nel footer la lingua sta in fondo, nella riga legale, dopo Privacy e Cookie Policy */
    var legal = document.querySelector('.foot-legal');
    if (legal && !document.querySelector('.foot-lang')) {
      var fb = document.createElement('button');
      fb.type = 'button';
      fb.className = 'foot-lang';
      fb.lang = other;
      fb.innerHTML = '<span class="fl-flag">' + FLAG[other].replace(/ID/g, 'ft') + '</span>' + (other === 'en' ? 'English' : 'Italiano');
      fb.addEventListener('click', go);
      legal.appendChild(document.createTextNode(' · '));
      legal.appendChild(fb);
    }
    /* quando arriva il footer, la bandiera flottante lascia il posto a quella del footer */
    var foot = document.querySelector('.foot');
    if (foot && 'IntersectionObserver' in window) {
      /* sul telefono la bandiera resta solo sulla hero: piu giu coprirebbe il testo (resta quella del footer) */
      var inFoot = false, inHero = true, hero = document.querySelector('.hero'), mq = window.matchMedia('(max-width:900px)');
      var wa = document.querySelector('.wa-float');
      var upd = function () { b.classList.toggle('is-off', inFoot || (mq.matches && !inHero)); if (wa) wa.classList.toggle('is-off', inFoot); };
      new IntersectionObserver(function (es) { inFoot = es[0].isIntersecting; upd(); }).observe(foot);
      if (hero) new IntersectionObserver(function (es) { inHero = es[0].isIntersecting; upd(); }, { rootMargin: '0px 0px -60% 0px' }).observe(hero);
    }
  }

  window.cerT = T;
  window.cerI18n = { lang: lang, apply: function () { apply(); toggle(); } };
  /* secondo passaggio per ciò che sta dopo gli script (es. il pannello bozza) */
  document.addEventListener('DOMContentLoaded', function () { apply(); toggle(); });
})();
