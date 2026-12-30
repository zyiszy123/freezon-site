// The shared reader builds the table of contents from the original headings.
const contents = document.querySelector('.reader-layout .contents');
if (contents) {
  const label = contents.querySelector('strong');
  const links = [...contents.querySelectorAll('a')];
  const headings = links.map(link => document.getElementById(link.hash.slice(1)));
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.textContent = label.textContent;
  toggle.setAttribute('aria-expanded', 'false');
  const list = document.createElement('div');
  list.id = 'guide-sections';
  list.append(...links);
  toggle.setAttribute('aria-controls', list.id);
  contents.append(toggle, list);
  toggle.onclick = () => {
    toggle.setAttribute('aria-expanded', String(toggle.getAttribute('aria-expanded') !== 'true'));
  };
  list.addEventListener('click', event => {
    if (event.target.closest('a')) toggle.setAttribute('aria-expanded', 'false');
  });

  let active;
  function updateSection() {
    const current = headings.findLastIndex(heading => heading.getBoundingClientRect().top <= 135);
    if (current === active) return;
    links[active]?.removeAttribute('aria-current');
    links[current]?.setAttribute('aria-current', 'location');
    active = current;
  }
  updateSection();
  window.addEventListener('scroll', updateSection, { passive: true });
  new ResizeObserver(updateSection).observe(document.querySelector('.reader-text'));
}

// Keep normal links for opening the original screenshots in another tab.
const figures = document.querySelectorAll('.guide-figure a');
if (figures.length && typeof HTMLDialogElement !== 'undefined') {
  const closeLabel = {
    en: 'Close', 'zh-Hans': '关闭', 'zh-Hant': '關閉', ja: '閉じる', ko: '닫기',
    'es-419': 'Cerrar', 'pt-BR': 'Fechar', de: 'Schließen', fr: 'Fermer', it: 'Chiudi',
  };
  const viewer = document.createElement('dialog');
  viewer.className = 'guide-viewer';
  const close = document.createElement('button');
  close.type = 'button';
  close.textContent = '×';
  close.setAttribute('aria-label', closeLabel[document.documentElement.lang] || closeLabel.en);
  const image = new Image();
  viewer.append(image, close);
  document.body.append(viewer);
  viewer.onclick = () => viewer.close();
  for (const link of figures) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      image.src = link.href;
      image.alt = link.querySelector('img').alt;
      viewer.setAttribute('aria-label', image.alt);
      viewer.showModal();
    });
  }
}
