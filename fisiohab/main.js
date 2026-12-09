(() => {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('main-nav');
  const mobileCta = document.querySelector('.mobile-cta');

  // Menú móvil
  const setNav = (open) => {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    toggle.querySelector('use').setAttribute('href', open ? '#i-x' : '#i-menu');
  };
  toggle.addEventListener('click', () => setNav(!nav.classList.contains('open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setNav(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('open')) { setNav(false); toggle.focus(); } });

  // Sombra del encabezado y CTA móvil
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 8);
    mobileCta.classList.toggle('show', y > 520);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Aparición escalonada
  const items = document.querySelectorAll('.reveal');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('in'));
  } else {
    document.querySelectorAll('.card-grid, .steps, .split, .branches, .gallery').forEach((group) => {
      group.querySelectorAll('.reveal').forEach((el, i) => el.style.setProperty('--d', `${i * 70}ms`));
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach((el) => io.observe(el));
  }

  // Abierto o cerrado, según la hora de Guadalajara
  // Horario de la fachada: L–V 10–14 y 16–20, Sáb 10–15
  const schedule = { 1: [[600, 840], [960, 1200]], 2: [[600, 840], [960, 1200]], 3: [[600, 840], [960, 1200]], 4: [[600, 840], [960, 1200]], 5: [[600, 840], [960, 1200]], 6: [[600, 900]], 0: [] };
  try {
    const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Mexico_City', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date());
    const get = (t) => parts.find((p) => p.type === t).value;
    const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
    const mins = Number(get('hour')) * 60 + Number(get('minute'));
    const open = schedule[day].some(([a, b]) => mins >= a && mins < b);

    const pill = document.querySelector('[data-open-pill]');
    pill.textContent = open ? 'Abierto ahora' : 'Cerrado ahora';
    pill.classList.toggle('is-open', open);
    pill.hidden = false;

    const badge = document.querySelector('[data-open-status]');
    if (open) { badge.classList.add('is-open'); badge.querySelector('span').textContent = 'Abierto ahora'; }

    const rows = document.querySelectorAll('.hours tbody tr');
    const rowIndex = day === 0 ? 2 : day === 6 ? 1 : 0;
    rows[rowIndex]?.classList.add('today');
  } catch (_) { /* sin Intl: se deja el horario estático */ }

  const year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();
})();
