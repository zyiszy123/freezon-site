// Enhance the static article without replacing existing headings or fragment IDs.
const contentsLabels = {
  en: 'On this page',
  'zh-Hans': '本页目录',
  'zh-Hant': '本頁目錄',
  ja: '目次',
  ko: '목차',
  de: 'Inhalt',
  fr: 'Sommaire',
  it: 'In questa pagina',
  'es-419': 'En esta página',
  'pt-BR': 'Nesta página',
};
for (const article of document.querySelectorAll(
  'article.guide-article:not(.guide-index-article), article.language-panel',
)) {
  const headings = [...article.querySelectorAll('h2')];
  if (headings.length < 2) continue;
  const lang = article.lang || document.documentElement.lang;
  const toc = document.createElement('aside');
  toc.className = 'contents';
  const label = document.createElement('strong');
  label.textContent = contentsLabels[lang] || contentsLabels.en;
  toc.append(label);
  for (const [i, heading] of headings.entries()) {
    if (!heading.id) heading.id = 'section-' + lang + '-' + (i + 1);
    const link = document.createElement('a');
    link.href = '#' + heading.id;
    link.textContent = heading.textContent;
    toc.append(link);
  }
  const layout = document.createElement('div');
  layout.className = 'reader-layout';
  const body = document.createElement('div');
  body.className = 'reader-text';
  const content = [...article.children].filter(
    (el) => !el.matches('.guide-header,.document-header,.guide-cover,.privacy-highlights,script'),
  );
  layout.append(toc, body);
  content[0].before(layout);
  body.append(...content);
}
