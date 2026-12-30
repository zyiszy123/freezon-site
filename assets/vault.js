(() => {
  const messages = JSON.parse(document.getElementById('translations').textContent);
  const lang = () => document.documentElement.lang;
  const ui = () => messages[lang()];
  if (!ui()) return; // site.js is redirecting to a standalone locale
  const $ = (s) => document.querySelector(s);
  const hero = $('.demo');
  const screen = $('.screen');
  const locked = $('.shut');
  const privateAlbum = new Image();
  privateAlbum.src = '/assets/vault/private.webp';
  let timer;
  function select(mode, animate = true) {
    clearTimeout(timer);
    hero.dataset.mode = mode;
    hero.querySelectorAll('.choice').forEach((b) => b.setAttribute('aria-pressed', b.dataset.show === mode));
    hero.classList.add('locked');
    const reveal = () => {
      const src =
        mode === 'night'
          ? privateAlbum.src
          : mode === 'lock'
            ? locked.src
            : '/assets/vault-ui/' + lang() + '/photos-800.webp';
      screen.src = src;
      screen.alt = ui()[mode];
      if (mode !== 'lock') hero.classList.remove('locked');
    };
    if (!animate || matchMedia('(prefers-reduced-motion: reduce)').matches) reveal();
    else timer = setTimeout(reveal, 650);
  }
  hero.querySelectorAll('[data-show]').forEach((b) => (b.onclick = () => select(b.dataset.show)));
  const menu = $('.menu'),
    nav = $('#navigation');
  function menuOpen(open) {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', open);
    if (open) nav.querySelector('a').focus({ preventScroll: true });
  }
  menu.onclick = () => menuOpen(!nav.classList.contains('open'));
  document.addEventListener('click', (e) => {
    if (!menu.contains(e.target)) menuOpen(false);
    for (const d of document.querySelectorAll('details[open]')) if (!d.contains(e.target)) d.open = false;
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (nav.classList.contains('open')) {
      menuOpen(false);
      menu.focus();
    }
    document.querySelectorAll('details[open]').forEach((d) => {
      d.open = false;
      d.querySelector('summary').focus();
    });
  });
  const gallery = $('.gallery');
  const devices = gallery.querySelector('select');
  const poster = gallery.querySelector('img');
  const names = [
    '01_dual_vault',
    '02_pure_experience',
    '03_lossless_media',
    '04_icloud_backup',
    '05_photo_editing',
    '06_cross_vault_migration',
    '07_safe_cleanup',
    '08_encrypted_backup',
  ];
  const sizes = { iphone: 1320, duo: 2853, ipad: 2752 };
  devices.value = matchMedia('(max-width:600px)').matches ? 'iphone' : 'duo';
  let current = 0;
  function render(step = 0) {
    current = (current + step + names.length) % names.length;
    const device = devices.value;
    poster.src =
      '/assets/vault-campaign/' +
      lang() +
      '/' +
      device +
      '/' +
      names[current] +
      '-' +
      sizes[device] +
      '.webp';
    poster.alt = ui().titles[current];
    gallery.querySelector('strong').textContent = current + 1 + ' / ' + names.length + ' ' + poster.alt;
  }
  $('[data-vault-open]').onclick = () => {
    render();
    gallery.showModal();
  };
  $('[data-close]').onclick = () => gallery.close();
  $('[data-next]').onclick = () => render(1);
  $('[data-prev]').onclick = () => render(-1);
  devices.onchange = () => render();
  gallery.onkeydown = (e) => {
    if (e.target !== devices && ['ArrowRight', 'ArrowLeft'].includes(e.key))
      render(e.key === 'ArrowRight' ? 1 : -1);
  };
  let touch;
  poster.ontouchstart = (e) => {
    touch = e.touches.length === 1 ? e.touches[0] : null;
  };
  poster.ontouchend = (e) => {
    if (!touch) return;
    const dx = e.changedTouches[0].clientX - touch.clientX,
      dy = e.changedTouches[0].clientY - touch.clientY;
    if (Math.abs(dx) > Math.max(40, Math.abs(dy))) render(dx > 0 ? -1 : 1);
  };
  function localize() {
    if (!ui()) return;
    menu.setAttribute('aria-label', nav.getAttribute('aria-label') || 'Menu');
    menuOpen(false);
    document.querySelectorAll('[data-copy]').forEach((el) => (el.textContent = ui()[el.dataset.copy]));
    document
      .querySelectorAll('[data-label]')
      .forEach((el) => el.setAttribute('aria-label', ui()[el.dataset.label]));
    document
      .querySelectorAll('[data-guide]')
      .forEach((el) => (el.href = ui().guideRoot + el.dataset.guide + '/'));
    document.querySelectorAll('[data-i18n-image]').forEach((el) => {
      const src = el
        .getAttribute('src')
        .replace(/^(\/assets\/vault(?:-ui)?\/)[A-Za-z0-9-]+\//, '$1' + lang() + '/');
      if (src !== el.getAttribute('src')) el.src = src;
    });
    document.querySelectorAll('meta[property="og:image"],meta[name="twitter:image"]').forEach((meta) => {
      meta.content = meta.content.replace(/vault-campaign\/[^/]+\//, 'vault-campaign/' + lang() + '/');
    });
    select(hero.dataset.mode, false);
  }
  localize();
  document.addEventListener('freezon:languagechange', localize);
})();
