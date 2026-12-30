// Ugandans in Italy – automatic events calendar.
// The "Next event" cards and the calendar list are built from the EVENTS list below.
// As soon as an event ends, it disappears and the next one becomes the "Next event".
//
// To add or change an event, edit the list. For each event:
//   date:  'YYYY-MM-DD' (leave out if the date is not known yet)
//   time / endTime: 'HH:MM' Italian time (leave out for all-day events)
//   offset: '+01:00' in winter, '+02:00' in summer (Italian daylight saving time)
//   until: for an event without a date, the day after which it stops being listed
(function () {
  var EVENTS = [
    {
      date: '2026-12-31', offset: '+01:00',
      en: { title: 'USAI End-of-Year Party', tag: 'Varese', place: 'Varese', placeShort: 'Varese',
            desc: 'End-of-year party with USAI, the Ugandan students’ association in Italy.' },
      it: { title: 'Festa di fine anno USAI', tag: 'Varese', place: 'Varese', placeShort: 'Varese',
            desc: 'Festa di fine anno con USAI, l’associazione degli studenti ugandesi in Italia.' }
    },
    {
      date: '2027-01-24', time: '14:00', endTime: '16:00', offset: '+01:00',
      register: 'https://calendar.app.google/AovzLovfCoLeebKE6',
      en: { title: 'Easiest Ways to Have Italian Citizenship', short: 'Online session: Italian citizenship', tag: 'Online session', place: 'Online (Zoom)', placeShort: 'Zoom',
            desc: 'An online session on the easiest ways to obtain Italian citizenship and the important steps to take during your stay in Italy.', note: 'Register to receive the Zoom link.' },
      it: { title: 'I modi più semplici per ottenere la cittadinanza italiana', short: 'Sessione online: cittadinanza italiana', tag: 'Sessione online', place: 'Online (Zoom)', placeShort: 'Zoom',
            desc: 'Una sessione online sui modi più semplici per ottenere la cittadinanza italiana e sui passi importanti da compiere durante il tuo soggiorno in Italia.', note: 'Iscriviti per ricevere il link Zoom.' }
    },
    {
      date: '2027-01-30', offset: '+01:00',
      en: { title: 'Study in Italy – Information Session', tag: 'Online session', place: 'Online', placeShort: 'Online', desc: 'Information and guidance on studying in Italy.' },
      it: { title: 'Studiare in Italia – Sessione informativa', tag: 'Sessione online', place: 'Online', placeShort: 'Online', desc: 'Informazioni e orientamento per studiare in Italia.' }
    },
    {
      date: '2027-04-03', offset: '+02:00',
      en: { title: 'Sports Day & Picnic', place: 'Venue to be announced', placeShort: 'Venue TBA', desc: 'Sports, networking, fun and community bonding.' },
      it: { title: 'Giornata dello sport e picnic', place: 'Luogo da definire', placeShort: 'Luogo da definire', desc: 'Sport, networking, divertimento e spirito di comunità.' }
    },
    {
      date: '2027-06-05', offset: '+02:00',
      en: { title: "Martyrs' Day Gathering", place: 'City and venue to be announced', placeShort: 'Venue TBA', desc: "In honour of Martyrs' Day (3 June)." },
      it: { title: 'Incontro per la Giornata dei Martiri', place: 'Città e luogo da definire', placeShort: 'Luogo da definire', desc: 'In onore della Giornata dei Martiri (3 giugno).' }
    },
    {
      // Date not fixed yet: listed until the end of summer, never shown as "Next event".
      sortDate: '2027-07-15', until: '2027-09-21',
      badge: { en: ['SUMMER', '☀'], it: ['ESTATE', '☀'] },
      en: { title: 'Saturday Beach Day', when: 'A Saturday in summer 2027 · Genoa (Genova)', desc: 'A relaxed beach gathering for the community.' },
      it: { title: 'Giornata al mare', when: 'Un sabato d’estate 2027 · Genova', desc: 'Una giornata rilassante al mare per la comunità.' }
    },
    {
      date: '2027-10-02', offset: '+02:00',
      en: { title: 'Uganda Independence Day Celebration', place: 'Milan or Rome (to be confirmed)', placeShort: 'Milan or Rome', desc: 'Ugandan culture, identity and community in Italy.' },
      it: { title: 'Festa dell’Indipendenza dell’Uganda', place: 'Milano o Roma (da confermare)', placeShort: 'Milano o Roma', desc: 'Cultura, identità e comunità ugandese in Italia.' }
    },
    {
      sortDate: '2027-12-31', until: '2028-01-01',
      badge: { en: ['TBA', '…'], it: ['PRESTO', '…'] },
      en: { title: 'Additional Information Sessions', when: 'Dates and details to be communicated in 2027' },
      it: { title: 'Altre sessioni informative', when: 'Date e dettagli saranno comunicati nel 2027' }
    }
  ];

  var lang = document.documentElement.lang === 'it' ? 'it' : 'en';
  var L = {
    en: { months: ['January','February','March','April','May','June','July','August','September','October','November','December'],
          days: ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],
          next: 'Next event', seeCal: 'See the calendar', register: 'Register', addCal: 'Add to calendar', share: 'Share on WhatsApp',
          none: 'More events coming soon', noneSub: 'Dates will be announced by the Executive Committee.', at: 'at', on: 'on' },
    it: { months: ['gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre'],
          days: ['Domenica','Lunedì','Martedì','Mercoledì','Giovedì','Venerdì','Sabato'],
          next: 'Prossimo evento', seeCal: 'Vedi il calendario', register: 'Iscriviti', addCal: 'Aggiungi al calendario', share: 'Condividi su WhatsApp',
          none: 'Nuovi eventi in arrivo', noneSub: 'Le date saranno comunicate dal Comitato Esecutivo.', at: 'alle', on: 'su' }
  }[lang];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function parts(e) { var p = e.date.split('-'); return { y: +p[0], m: +p[1] - 1, d: +p[2] }; }
  function weekday(e) { var p = parts(e); return new Date(Date.UTC(p.y, p.m, p.d)).getUTCDay(); }
  function endOf(e) {
    if (e.date) return new Date(e.date + 'T' + (e.endTime || e.time && addHours(e.time, 2) || '23:59') + ':00' + e.offset);
    return new Date(e.until + 'T00:00:00+01:00');
  }
  function addHours(t, h) { var p = t.split(':'); return String(Math.min(23, +p[0] + h)).padStart(2, '0') + ':' + p[1]; }
  function sortKey(e) { return e.date || e.sortDate; }
  function badge(e) {
    if (e.badge) return e.badge[lang];
    var p = parts(e); return [L.months[p.m].slice(0, 3).toUpperCase().replace('GIU', 'GIU').replace('GEN', 'GEN'), String(p.d)];
  }
  function longDate(e) { var p = parts(e); return L.days[weekday(e)] + ' ' + p.d + ' ' + L.months[p.m] + ' ' + p.y; }
  function whenLine(e) {
    var x = e[lang]; if (x.when) return x.when;
    return longDate(e) + (e.time ? ' · ' + e.time : '') + (x.place ? ' · ' + x.place : '');
  }
  function heroSub(e) { var x = e[lang]; return L.days[weekday(e)] + (e.time ? ' · ' + e.time : '') + (x.placeShort ? ' · ' + x.placeShort : ''); }
  function gcalLink(e) {
    var x = e[lang], d = e.date.replace(/-/g, ''), dates;
    if (e.time) {
      dates = d + 'T' + e.time.replace(':', '') + '00/' + d + 'T' + (e.endTime || addHours(e.time, 2)).replace(':', '') + '00';
    } else {
      var p = parts(e), n = new Date(Date.UTC(p.y, p.m, p.d + 1));
      dates = d + '/' + n.getUTCFullYear() + String(n.getUTCMonth() + 1).padStart(2, '0') + String(n.getUTCDate()).padStart(2, '0');
    }
    var details = (x.desc || '') + (e.register ? ' ' + L.register + ': ' + e.register : '');
    return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent('Ugandans in Italy – ' + x.title) +
      '&dates=' + dates + '&ctz=Europe/Rome' + (x.place ? '&location=' + encodeURIComponent(x.place) : '') + '&details=' + encodeURIComponent(details);
  }
  function waLink(e) {
    var x = e[lang];
    var msg = 'Ugandans in Italy – ' + x.title + '. ' + whenLine(e) + '.' + (e.register ? ' ' + L.register + ': ' + e.register : '');
    return 'https://wa.me/?text=' + encodeURIComponent(msg);
  }

  var heroCard = document.querySelector('.hero-next');
  var feature = document.querySelector('.ev-feature');
  var list = document.querySelector('#events ol');
  var toggle = document.querySelector('.ev-toggle');
  if (!feature || !list) return;

  var titleFont = "font-family: 'Bricolage Grotesque', Inter, sans-serif; font-weight: 800";
  var stripe = '<div style="display: flex; height: 6px"><div style="flex: 1; background: #111111"></div><div style="flex: 1; background: #FCDC04"></div><div style="flex: 1; background: #D90000"></div><div style="flex: 1; background: #009246"></div><div style="flex: 1; background: #FFFFFF; box-shadow: inset 0 0 0 1px #E6E3DC"></div><div style="flex: 1; background: #CE2B37"></div></div>';
  var btnOutline = 'border: 1.5px solid #111111; color: #111111; text-decoration: none; padding: 0 18px; min-height: 46px; display: flex; align-items: center; border-radius: 999px; font-weight: 600; font-size: 15px';

  function render() {
    var now = new Date();
    var upcoming = EVENTS.filter(function (e) { return endOf(e) > now; })
      .sort(function (a, b) { return sortKey(a) < sortKey(b) ? -1 : 1; });
    var next = upcoming.filter(function (e) { return e.date; })[0];
    var rest = upcoming.filter(function (e) { return e !== next; });

    // Feature card in the Events section
    if (next) {
      var x = next[lang], b = badge(next);
      feature.innerHTML =
        '<div style="background: #FCDC04; padding: 24px; display: flex; flex-direction: column; gap: 16px">' +
          '<span style="align-self: flex-start; background: #111111; color: #FCDC04; font-size: 12px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; padding: 5px 12px; border-radius: 999px">' + esc(L.next + (x.tag ? ' · ' + x.tag : '')) + '</span>' +
          '<div style="display: flex; gap: 18px; align-items: center">' +
            '<div style="background: #111111; color: #FFFFFF; border-radius: 14px; width: 72px; height: 76px; display: flex; flex-direction: column; align-items: center; justify-content: center; flex-shrink: 0">' +
              '<span style="font-size: 12px; font-weight: 600; letter-spacing: 0.08em">' + esc(b[0]) + '</span>' +
              '<span style="' + titleFont + '; font-size: 32px; line-height: 1">' + esc(b[1]) + '</span>' +
            '</div>' +
            '<div><h3 style="margin: 0; ' + titleFont + '; font-size: clamp(21px, 5vw, 26px); line-height: 1.15">' + esc(x.title) + '</h3>' +
            '<div style="font-size: 14px; padding-top: 4px">' + esc(whenLine(next)) + '</div></div>' +
          '</div>' +
        '</div>' + stripe +
        '<div style="padding: 22px 24px 24px; display: flex; flex-direction: column; gap: 16px">' +
          (x.desc ? '<p style="margin: 0; color: #4A463F; font-size: 15px">' + esc(x.desc) + '</p>' : '') +
          '<div style="display: flex; flex-wrap: wrap; gap: 10px">' +
            (next.register ? '<a href="' + esc(next.register) + '" target="_blank" rel="noopener noreferrer" style="background: #D90000; color: #FFFFFF; text-decoration: none; padding: 0 22px; min-height: 46px; display: flex; align-items: center; border-radius: 999px; font-weight: 600; font-size: 15px">' + esc(L.register) + '</a>' : '') +
            '<a href="' + esc(gcalLink(next)) + '" target="_blank" rel="noopener noreferrer" style="' + btnOutline + '">' + esc(L.addCal) + '</a>' +
            '<a href="' + esc(waLink(next)) + '" target="_blank" rel="noopener noreferrer" style="' + btnOutline + '">' + esc(L.share) + '</a>' +
          '</div>' +
          (x.note ? '<span style="font-size: 13px; color: #6B665D">' + esc(x.note) + '</span>' : '') +
        '</div>';
    } else {
      feature.innerHTML =
        '<div style="background: #FCDC04; padding: 24px; display: flex; flex-direction: column; gap: 8px">' +
          '<h3 style="margin: 0; ' + titleFont + '; font-size: clamp(21px, 5vw, 26px); line-height: 1.15">' + esc(L.none) + '</h3>' +
          '<div style="font-size: 14px">' + esc(L.noneSub) + '</div>' +
        '</div>' + stripe;
    }

    // Green "Next event" card in the welcome banner
    if (heroCard) {
      var spans = heroCard.querySelectorAll('span');
      var title = heroCard.querySelector('div[style*="font-size: 23px"]');
      var sub = title && title.nextElementSibling;
      if (next) {
        var b2 = badge(next), x2 = next[lang];
        if (spans[2]) spans[2].textContent = b2[0];
        if (spans[3]) spans[3].textContent = b2[1];
        if (spans[1]) spans[1].style.display = '';
        if (title) title.textContent = x2.short || x2.title;
        if (sub) sub.textContent = heroSub(next);
        heroCard.setAttribute('aria-label', L.next + ': ' + (x2.short || x2.title) + ', ' + whenLine(next) + '. ' + L.seeCal);
      } else {
        if (spans[1]) spans[1].style.display = 'none';
        if (title) title.textContent = L.none;
        if (sub) sub.textContent = L.noneSub;
        heroCard.setAttribute('aria-label', L.none + '. ' + L.seeCal);
      }
    }

    // Calendar list (on phones only the first two show until "Show all" is tapped)
    list.innerHTML = rest.map(function (e, i) {
      var x = e[lang], b = badge(e);
      return '<li class="' + (i >= 2 ? 'ev-extra' : '') + '" style="display: flex; gap: 14px; align-items: flex-start; border: 1px solid #E6E3DC; border-radius: 14px; padding: 12px 14px; list-style: none">' +
        '<div style="width: 54px; flex-shrink: 0; border-radius: 10px; background: #F6F4EF; padding: 6px 0; display: flex; flex-direction: column; align-items: center; line-height: 1.1">' +
          '<span style="font-size: 10px; font-weight: 700; letter-spacing: 0.08em; color: #B00D24">' + esc(b[0]) + '</span>' +
          '<span style="' + titleFont + '; font-size: 20px">' + esc(b[1]) + '</span>' +
        '</div>' +
        '<div style="display: flex; flex-direction: column; gap: 2px; min-width: 0">' +
          '<div style="font-weight: 700; color: #B00D24">' + esc(x.title) + '</div>' +
          '<div style="font-size: 14px; color: #111111">' + esc(whenLine(e)) + '</div>' +
          (x.desc ? '<div style="font-size: 13px; color: #6B665D">' + esc(x.desc) + '</div>' : '') +
        '</div></li>';
    }).join('');
    if (toggle) toggle.style.visibility = rest.length > 2 ? '' : 'hidden';

    // Refresh by itself when the current "Next event" ends, if the page is left open
    if (next) {
      var wait = endOf(next) - now + 1000;
      if (wait < 2147483647) setTimeout(render, wait);
    }
  }

  // Desktop: the calendar list wraps around the "Next event" card so no empty space is left beside it
  var heading = Array.prototype.filter.call(feature.parentElement.querySelectorAll('h3'), function (h) { return !feature.contains(h); })[0];
  var narrow = window.matchMedia('(max-width: 860px)');
  function fit() {
    var items = list.querySelectorAll('li');
    if (narrow.matches) { feature.style.removeProperty('--evrows'); feature.style.alignSelf = ''; return; }
    feature.style.alignSelf = 'start';
    feature.style.setProperty('--evrows', String(items.length + 1));
    var target = feature.offsetHeight, gap = 10;
    var acc = heading ? heading.offsetHeight : 0, rows = 1;
    for (var i = 0; i < items.length && acc < target - 24; i++) { acc += gap + items[i].offsetHeight; rows++; }
    feature.style.setProperty('--evrows', String(rows));
    feature.style.alignSelf = 'stretch';
  }
  var origRender = render;
  render = function () { origRender(); fit(); };
  var rt;
  window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(fit, 120); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);

  render();
})();
