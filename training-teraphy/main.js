(function () {
  'use strict';

  var PHONE = '523324932918';

  function buildWhatsAppUrl(service, name, time) {
    service = (service || '').trim();
    name = (name || '').trim();
    time = (time || '').trim();

    var text = 'Hola Citlalli, quiero agendar una cita' + (service ? ' de ' + service : '') + '.';
    if (time) text += ' Me acomoda: ' + time + '.';
    text += ' Mi nombre es ' + (name ? name + '.' : '');

    return 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(text);
  }

  function makeWhatsAppLink(el, service) {
    el.href = buildWhatsAppUrl(service);
    el.target = '_blank';
    el.rel = 'noopener noreferrer';
  }

  document.querySelectorAll('[data-service]').forEach(function (el) {
    makeWhatsAppLink(el, el.getAttribute('data-service'));
  });
  document.querySelectorAll('[data-wa]').forEach(function (el) {
    makeWhatsAppLink(el, '');
  });

  var form = document.getElementById('booking-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var url = buildWhatsAppUrl(data.get('service'), data.get('name'), data.get('time'));
      var fallback = document.getElementById('wa-fallback');
      var link = document.getElementById('wa-fallback-link');
      if (link) link.href = url;
      if (fallback) fallback.hidden = false;
      try { window.open(url, '_blank'); } catch (err) { /* the fallback link stays visible */ }
    });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  window.TT = { buildWhatsAppUrl: buildWhatsAppUrl };
})();
