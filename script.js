// Ugandans in Italy – small interactive behaviours for the static site.
(function () {
  var isItalian = document.documentElement.lang === 'it';
  var t = isItalian
    ? { more: 'Mostra di più', less: 'Mostra meno', viewAll: 'Vedi tutte le foto', hide: 'Nascondi foto', noResults: 'Nessuna attività corrisponde alla ricerca.' }
    : { more: 'See more', less: 'See less', viewAll: 'View all photos', hide: 'Hide photos', noResults: 'No businesses match your search.' };

  // "See more" / "See less" on leaders and businesses
  document.querySelectorAll('[data-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open));
      btn.querySelectorAll('svg').forEach(function (svg) { svg.style.transform = open ? 'rotate(180deg)' : 'none'; });
      if (btn.firstChild && btn.firstChild.nodeType === 3) btn.firstChild.nodeValue = open ? t.less : t.more;
      Array.prototype.forEach.call(btn.parentElement.children, function (el) {
        if (el.classList.contains('js-more')) el.hidden = !open;
      });
      // business cards keep their extra content one level up
      var card = btn.closest('.js-biz');
      if (card) card.querySelectorAll('.js-more').forEach(function (el) { el.hidden = !open; });
    });
  });

  // Gallery albums: one open at a time
  var albumButtons = document.querySelectorAll('[data-album]');
  function showAlbum(id) {
    document.querySelectorAll('[data-album-panel]').forEach(function (p) { p.hidden = p.getAttribute('data-album-panel') !== id; });
    albumButtons.forEach(function (b) {
      var open = b.getAttribute('data-album') === id;
      b.setAttribute('aria-expanded', String(open));
      b.textContent = open ? t.hide : t.viewAll;
      b.style.background = open ? '#FCDC04' : 'transparent';
      b.style.color = open ? '#111111' : '#FCDC04';
    });
    var panel = id && document.querySelector('[data-album-panel="' + id + '"]');
    if (panel) panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
  albumButtons.forEach(function (b) {
    b.addEventListener('click', function () {
      showAlbum(b.getAttribute('aria-expanded') === 'true' ? null : b.getAttribute('data-album'));
    });
  });
  document.querySelectorAll('[data-album-close]').forEach(function (b) {
    b.addEventListener('click', function () { showAlbum(null); });
  });

  // Business directory search and filters
  var cards = Array.prototype.slice.call(document.querySelectorAll('.js-biz'));
  var q = document.getElementById('biz-search');
  var cat = document.getElementById('biz-cat');
  var city = document.getElementById('biz-city');
  if (cards.length && q && cat && city) {
    var note = document.createElement('p');
    note.textContent = t.noResults;
    note.hidden = true;
    note.style.cssText = 'margin: 0; color: #4A463F;';
    cards[0].parentElement.after(note);
    function filter() {
      var text = q.value.trim().toLowerCase();
      var c = cat.selectedIndex > 0 ? cat.value.toLowerCase() : '';
      var ct = city.selectedIndex > 0 ? city.value.toLowerCase() : '';
      var shown = 0;
      cards.forEach(function (card) {
        var ok = (!text || card.textContent.toLowerCase().indexOf(text) >= 0) &&
                 (!c || (card.getAttribute('data-cat') || '').toLowerCase() === c) &&
                 (!ct || (card.getAttribute('data-city') || '').toLowerCase().indexOf(ct) >= 0);
        card.hidden = !ok;
        if (ok) shown++;
      });
      note.hidden = shown > 0;
    }
    q.addEventListener('input', filter);
    cat.addEventListener('change', filter);
    city.addEventListener('change', filter);
    var searchBtn = document.querySelector('.js-biz-search');
    if (searchBtn) searchBtn.addEventListener('click', filter);
  }

  // Contact form: opens the visitor's email app with the message filled in
  var form = document.querySelector('.js-contact');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (document.getElementById('c-name') || {}).value || '';
      var email = (document.getElementById('c-email') || {}).value || '';
      var topic = (document.getElementById('c-topic') || {}).value || '';
      var msg = (document.getElementById('c-msg') || {}).value || '';
      var subject = 'Website: ' + topic + (name ? ' – ' + name : '');
      var body = msg + '\n\n' + name + (email ? '\n' + email : '');
      window.location.href = 'mailto:ugandansinitaly@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    });
  }
})();
