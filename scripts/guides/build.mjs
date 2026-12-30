import { accessSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { englishRenderNotes, englishScreenshotNotes, guideActionLabels, guideHubCopy, guideLanguages, guidePagerLabels, guideProductLabels, locales, vaultOnlyLanguages } from './locales.mjs';
import { article } from './photo-vault.mjs';
import { appStoreURL, guideBundles, productLanguage, products, productURL } from './bundles.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const origin = 'https://freezonapp.com';
const slug = 'iphone-hidden-album-vs-photo-vault';
const flagship = {
  title: 'iPhone Hidden Album vs. Photo Vault: Which One Do You Actually Need?',
  deck: 'Compare how Apple Photos and Freezon unlock, store, and back up your photos.',
};
const languages = guideLanguages('vault');
const guidePath = (lang, topic = '') => `/guides/${lang === 'en' ? '' : `${lang}/`}${topic ? `${topic}/` : ''}`;
const productGuides = {
  vault: { topic: 'photo-vault', product: 'vault' },
  banner: { topic: 'banner', product: 'banner' },
};
const html = (value) => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'})[c]);
// An individual guide can have more translations than its product directory.
const pageLanguages = (topic, product) => guideContent.has(topic)
  ? languages.filter(lang => Object.hasOwn(guideContent.get(topic), lang))
  : guideLanguages(product);
const alternates = (topic, product = 'vault') => [...pageLanguages(topic, product), 'x-default'].map(lang =>
  `<link rel="alternate" hreflang="${lang}" href="${origin}${guidePath(lang === 'x-default' ? 'en' : lang, topic)}">`).join('\n  ');
const languageNav = (current, topic, product = 'vault') => `<nav class="guide-languages" aria-label="${html(locales[current][9])}">
  ${pageLanguages(topic, product).map(lang => `<a href="${guidePath(lang, topic)}" lang="${lang}" hreflang="${lang}"${current === lang ? ' aria-current="page"' : ''}>${html(locales[lang][0])}</a>`).join('\n  ')}
</nav>`;
const p = (value) => `<p>${html(value)}</p>`;
function guideParagraph(value) {
  const inline = /\[([^\]\n]+)\]\((https:\/\/(?:support\.apple\.com\/|freezonapp\.com\/guides\/)[\w/-]+)\)|\*\*([^*]+)\*\*|~~(\$\d+(?:\.\d{2})?)~~/g;
  let body = '';
  let offset = 0;
  for (const match of value.matchAll(inline)) {
    const [source, label, url, emphasis, formerPrice] = match;
    const { index } = match;
    body += html(value.slice(offset, index));
    if (url) body += `<a href="${html(url)}">${html(label)}</a>`;
    else if (emphasis) body += `<strong>${html(emphasis)}</strong>`;
    else body += `<del class="guide-former-price">${html(formerPrice)}</del>`;
    offset = index + source.length;
  }
  return `<p>${body}${html(value.slice(offset))}</p>`;
}

function guideComparison({ columns, rows, scrollHint }, headingId) {
  if (columns.length <= 4) {
    return `<table class="guide-comparison" aria-labelledby="${headingId}">
        <thead><tr>${columns.map(column => `<th scope="col">${html(column)}</th>`).join('')}</tr></thead>
        <tbody>${rows.map(([criterion, ...cells]) => `<tr><th scope="row">${html(criterion)}</th>${cells.map(cell => `<td>${html(cell)}</td>`).join('')}</tr>`).join('\n        ')}</tbody>
      </table>`;
  }
  return `<p class="guide-comparison-hint" id="${headingId}-hint">${html(scrollHint)}</p>
      <div class="guide-comparison-scroll" role="region" aria-labelledby="${headingId}" aria-describedby="${headingId}-hint" tabindex="0">
        <table class="guide-comparison guide-comparison-options" aria-labelledby="${headingId}">
          <thead><tr>${columns.map(column => `<th scope="col">${html(column)}</th>`).join('')}</tr></thead>
          <tbody>${rows.map(([criterion, ...cells]) => `<tr><th scope="row">${html(criterion)}</th>${cells.map(cell => `<td>${html(cell)}</td>`).join('')}</tr>`).join('\n          ')}</tbody>
        </table>
      </div>`;
}

const stripInlineMarkdown = (value) => String(value)
  .replace(/\[([^\]\n]+)\]\(https?:\/\/[^)]+\)/g, '$1')
  .replace(/\*\*([^*]+)\*\*/g, '$1')
  .replace(/~~([^~]+)~~/g, '$1')
  .trim();

const faqHeadingPattern = /faq|frequently asked|よくある質問|常见问题|常見問題|자주 묻는 질문|preguntas frecuentes|perguntas frequentes|häufige fragen|questions fréquentes|domande frequenti/i;

function extractFaqEntries(sections = []) {
  const faqSection = sections.find(section => faqHeadingPattern.test(section.heading || ''));
  if (!faqSection) return [];
  const entries = [];
  for (const paragraph of faqSection.paragraphs || []) {
    const match = /^\*\*([^*]+)\*\*\s*(.+)$/.exec(paragraph);
    if (!match) continue;
    const question = stripInlineMarkdown(match[1]);
    const answer = stripInlineMarkdown(match[2]);
    if (question && answer) entries.push({ question, answer });
  }
  return entries;
}

function guideStructuredData({ lang, topic, title, description, product, canonical, cover, icon, publishedAt, updatedAt, faqEntries }) {
  if (!topic || topic === productGuides[product].topic) return '';
  const [, , , , , , , , , ] = locales[lang];
  const [, , productGuidesTitle] = guideProductLabels[lang][product];
  const articleNode = {
    '@type': 'Article',
    headline: title,
    description,
    inLanguage: lang,
    url: canonical,
    mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
    author: { '@type': 'Organization', name: 'Freezon', url: origin },
    publisher: {
      '@type': 'Organization',
      name: 'Freezon',
      url: origin,
      logo: { '@type': 'ImageObject', url: `${origin}/assets/${icon}` },
    },
  };
  if (cover) articleNode.image = [`${origin}${cover}`];
  if (publishedAt) articleNode.datePublished = publishedAt;
  if (updatedAt) articleNode.dateModified = updatedAt;

  const breadcrumbNode = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Freezon', item: `${origin}${productURL(lang, product)}` },
      { '@type': 'ListItem', position: 2, name: productGuidesTitle, item: `${origin}${directoryPath(lang, product)}` },
      { '@type': 'ListItem', position: 3, name: title, item: canonical },
    ],
  };

  const graph = [articleNode, breadcrumbNode];
  if (faqEntries && faqEntries.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: faqEntries.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    });
  }
  const payload = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
  return `\n  <script type="application/ld+json">${payload}</script>`;
}

function guidePricing({ heading, choose, defaultPeer, cards }, names, id, notes) {
  const card = (tiers, i) => `<div class="guide-plan-card${i === 0 ? ' guide-plan-ours' : ''}"${i === 0 ? '' : ` data-plan-peer="${i}"`}>
          <h3>${html(names[i])}</h3>
          ${tiers.map(([title, prices, benefits, formerPrice]) => `<div class="guide-plan-tier">
            <h4>${html(title)}</h4>
            <p class="guide-plan-price">${prices.map(price => `<strong>${html(price)}</strong>`).join('')}${formerPrice ? `<del class="guide-former-price">${html(formerPrice)}</del>` : ''}</p>
            ${benefits.length ? `<ul>${benefits.map(benefit => `<li>${html(benefit)}</li>`).join('')}</ul>` : ''}
          </div>`).join('\n          ')}
        </div>`;
  const peers = [defaultPeer, ...names.slice(1).map((_, i) => i + 1).filter(i => i !== defaultPeer)];
  return `<section class="guide-plan-section" aria-labelledby="${id}">
      <h2 id="${id}">${html(heading)}</h2>
      <div class="guide-plan-pair" data-plan-picker>
        ${card(cards[0], 0)}
        <label class="guide-plan-choice" hidden>
          <span>${html(choose)}</span>
          <select aria-controls="${id}-peers">${names.slice(1).map((name, i) => `<option value="${i + 1}"${i + 1 === defaultPeer ? ' selected' : ''}>${html(name)}</option>`).join('')}</select>
        </label>
        <div class="guide-plan-peers" id="${id}-peers">
          ${peers.map(i => card(cards[i], i)).join('\n          ')}
        </div>
      </div>
      ${notes.map(guideParagraph).join('\n      ')}
    </section>`;
}
const split = (data) => data.trim().split('\n').map(line => line.trim());
const campaignURL = (country) => `https://apps.apple.com/${country}/app/id6810494416?pt=129433115&ct=website_hidden_album_guide&mt=8`;
const featuresLink = (lang, className, product = 'vault') => `<a class="${className}" href="${productURL(lang, product)}#${products[product].anchor}">${html(guideActionLabels[lang].features)}</a>`;
function guideCover(topic) {
  const url = `/guides/media/${topic}/cover.webp`;
  return topic && existsSync(resolve(root, url.slice(1))) ? url : '';
}
const coverMeta = cover => cover ? `<meta property="og:image" content="${origin}${cover}">` : '';
const coverImage = (cover, thumbnail = false, altText = '') => cover
  ? `<img${thumbnail ? ' loading="lazy"' : ' class="guide-cover"'} src="${cover}" width="1200" height="630" decoding="async" alt="${html(thumbnail ? '' : altText)}">`
  : '';
const appleSupport = { 'zh-Hans': 'zh-cn', 'zh-Hant': 'zh-tw', ja: 'ja-jp', ko: 'ko-kr', 'es-419': 'es-lamr', 'pt-BR': 'pt-br', de: 'de-de', fr: 'fr-fr', it: 'it-it' };
const screenshotNote = (lang, kind) => `<p class="guide-screenshot-note">${html(kind === 'render' ? englishRenderNotes[lang] : englishScreenshotNotes[lang])}</p>`;

function write(path, contents) {
  const file = resolve(root, path.replace(/^\//, ''));
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, contents);
}

function replaceRegion(path, key, content) {
  const source = readFileSync(resolve(root, path), 'utf8');
  const start = `<!-- ${key}:start -->`;
  const end = `<!-- ${key}:end -->`;
  const first = source.indexOf(start);
  const last = source.indexOf(end);
  if (first < 0 || last <= first || source.indexOf(start, first + 1) !== -1) throw new Error(`Missing or duplicate ${key} marker in ${path}`);
  write(path, `${source.slice(0, first + start.length)}\n${content}\n${source.slice(last)}`);
}

function layout(lang, topic, title, description, body, product = 'vault', hasComparison = false, guideStyleVersion = '20261126-1', meta = {}) {
  const [ , , guides, , , , support, privacy, skip ] = locales[lang];
  const canonical = origin + guidePath(lang, topic);
  const { icon, key } = products[product];
  const productLang = vaultOnlyLanguages.includes(lang) ? 'en' : productLanguage(lang, product);
  const cover = guideCover(topic);
  const directory = !topic || topic === productGuides.banner.topic;
  const resources = ['<link rel="stylesheet" href="/assets/vault-reading.css?v=20261230">'];
  if (directory) {
    resources.push('<link rel="stylesheet" href="/assets/guide-directory.css?v=20261230">');
    if (topic) resources.push('<script defer src="/assets/guide-directory.js?v=20261230"></script>');
  } else {
    if (product === 'banner') resources.push('<link rel="stylesheet" href="/assets/guide-banner.css?v=20261230">');
    resources.push('<script defer src="/assets/vault-reading.js?v=20261230"></script>');
    if (product === 'banner') resources.push('<script defer src="/assets/guide-banner.js?v=20261230"></script>');
  }
  const guideLandingPath = topic && topic !== productGuides[product].topic
    ? directoryPath(lang, product)
    : guidePath(lang);
  const structuredData = guideStructuredData({
    lang, topic, title, description, product, canonical, cover, icon,
    publishedAt: meta.publishedAt, updatedAt: meta.updatedAt, faqEntries: meta.faqEntries,
  });
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${html(title)}${topic ? ' | Freezon' : ''}</title>
  <meta name="description" content="${html(description)}">
  <link rel="canonical" href="${canonical}">
  ${alternates(topic, product)}
  <meta property="og:type" content="${topic ? 'article' : 'website'}">
  <meta property="og:site_name" content="Freezon">
  <meta property="og:title" content="${html(title)}">
  <meta property="og:description" content="${html(description)}">
  <meta property="og:url" content="${canonical}">
  ${coverMeta(cover)}${structuredData}
  <link rel="icon" href="/assets/${icon}">
  <link rel="stylesheet" href="/assets/site.css?v=20261027-1">
  ${topic ? '<link rel="stylesheet" href="/assets/app-store-qr.css?v=20261120-3">' : ''}
  <link rel="stylesheet" href="/assets/guides.css?v=${guideStyleVersion}">${hasComparison ? '\n  <link rel="stylesheet" href="/assets/guide-comparison.css?v=20261127-4">' : ''}
  ${resources.join('\n  ')}
</head>
<body class="guide-page">
  <a class="skip-link" href="#main-content">${html(skip)}</a>
  <header class="site-nav"><div class="nav-inner">
    <a class="brand-lockup" href="${productURL(lang, product)}"><img src="/assets/${icon}" width="32" height="32" alt="">Freezon</a>
    <nav class="guide-nav" aria-label="Freezon">
      ${topic ? `<a class="site-nav-link" href="${guideLandingPath}">${html(guides)}</a>` : ''}
      ${featuresLink(lang, 'site-nav-link', product)}
      <a class="site-nav-link" href="${topic ? `/support/${key}/?lang=${productLang}` : guideLandingPath}"${topic ? '' : ' aria-current="page"'}>${html(topic ? support : guides)}</a>
    </nav>
  </div></header>
  <main id="main-content" class="guide-shell">
    ${body}
  </main>
  <footer class="site-footer"><div class="footer-inner guide-footer">
    <p>Freezon</p>
    <nav class="footer-links" aria-label="Freezon">
      ${topic ? `<a href="${guideLandingPath}">${html(guides)}</a>` : ''}
      <a href="/support/${key}/?lang=${productLang}">${html(support)}</a>
      <a href="/privacy/${key}/?lang=${productLang}">${html(privacy)}</a>
    </nav>
  </div></footer>
</body>
</html>
`.replace(/^[ \t]+$/gm, '');
}

function heading(title, description, lang, topic, product = 'vault') {
  return `<header class="guide-header"><h1>${html(title)}</h1><p class="guide-deck">${html(description)}</p>
    ${languageNav(lang, topic, product)}</header>`;
}

function figure(lang, screen, caption, product = 'vault', topic, screenLocale) {
  const imageLang = screenLocale ?? (vaultOnlyLanguages.includes(lang) ? 'en' : lang);
  const articleImage = topic && [`${imageLang}/`, `${productLanguage(imageLang, product)}/`, '']
    .map(folder => `/guides/media/${topic}/${folder}${screen}.webp`)
    .find(url => existsSync(resolve(root, url.slice(1))));
  const bannerLocale = productLanguage(imageLang, product);
  const galleryScreen = product === 'banner' && /^(ipad|iphone)-(\d{2}-[a-z0-9-]+)$/.exec(screen);
  const galleryImage = galleryScreen && `/assets/banner/${bannerLocale}/${galleryScreen[1]}/${galleryScreen[2]}.webp`;
  const image = articleImage || galleryImage || (product === 'banner' ? `/assets/banner-guide-screens/${bannerLocale}/${screen}.webp` : null);
  if (image) {
    accessSync(resolve(root, image.slice(1)));
    return `<figure class="guide-figure"><a href="${image}"><img src="${image}" loading="lazy" decoding="async" alt="${html(caption)}"></a><figcaption>${html(caption)}</figcaption></figure>`;
  }
  const images = [480, 800].map(width => `/assets/app-screens/${imageLang}/${screen}-${width}.webp`);
  for (const image of images) accessSync(resolve(root, image.slice(1)));
  const [small, large] = images;
  return `<figure class="guide-figure">
        <a href="${large}" aria-label="${html(caption)}">
          <img src="${small}" srcset="${small} 480w, ${large} 800w" sizes="(max-width: 360px) 80vw, 260px" width="480" height="1044" loading="lazy" decoding="async" alt="${html(caption)}">
        </a>
        <figcaption>${html(caption)}</figcaption>
      </figure>`;
}

function downloadActions(lang, install, storeURL, product = 'vault') {
  return `          <div class="store-download-group">
            <div class="guide-download-actions">
              <a class="button button-primary" href="${html(storeURL)}">${html(install)}</a>
              ${featuresLink(lang, 'text-link', product)}
            </div>
            <figure class="store-qr-download">
              <div class="store-qr-code"><img src="/assets/appstore/${products[product].key}-qr.svg" width="112" height="112" loading="lazy" decoding="async" alt=""></div>
              <figcaption>${html(guideActionLabels[lang].scan)}</figcaption>
            </figure>
          </div>`;
}

function localizedArticle(lang, data) {
  const [title, deck, intro, summary, comparison, header, unlock, storage, backup,
    situation1, sharing1, sharing2, situation2, vault, daily, privateAlbum, unlockCaption, originals,
    originalLead, originalCopy, backups, backupCopy, backupCaption, decision, chooseApple, chooseFreezon, close, install, appleSource] = split(data);
  const [ , country ] = locales[lang];
  const rows = [unlock, storage, backup].map(row => row.split('|'));
  return { title, deck, body: `<article class="guide-article">
    ${heading(title, deck, lang, slug)}
    ${coverImage(guideCover(slug), false, title)}
    ${p(intro)}${p(summary)}
    <section aria-labelledby="comparison">
      <h2 id="comparison">${html(comparison)}</h2>
      <table class="guide-comparison" aria-labelledby="comparison">
        <thead><tr>${header.split('|').map(cell => `<th scope="col">${html(cell)}</th>`).join('')}</tr></thead>
        <tbody>${rows.map(([label, apple, freezon]) => `<tr><th scope="row">${html(label)}</th><td>${html(apple)}</td><td>${html(freezon)}</td></tr>`).join('\n')}</tbody>
      </table>
    </section>
    <section><h2>${html(situation1)}</h2>${p(sharing1)}${p(sharing2)}
      <p><a href="https://support.apple.com/${appleSupport[lang]}/104987">${html(appleSource)}</a></p>
    </section>
    <section><h2>${html(situation2)}</h2>${guideParagraph(vault)}<ul><li>${html(daily)}</li><li>${html(privateAlbum)}</li></ul>
      ${vaultOnlyLanguages.includes(lang) ? `${screenshotNote(lang)}\n      ` : ''}${figure(lang, 'unlock', unlockCaption)}
    </section>
    <section><h2>${html(originals)}</h2><p><strong>${html(originalLead)}</strong></p>${p(originalCopy)}</section>
    <section><h2>${html(backups)}</h2>${p(backupCopy)}
      ${figure(lang, 'backup', backupCaption)}
      <p><strong>${html(decision)}</strong></p><ul><li>${html(chooseApple)}</li><li>${html(chooseFreezon)}</li></ul>
      <div class="guide-download">
        ${p(close)}
${downloadActions(lang, install, campaignURL(country))}
      </div>
    </section>
    ${guidePager(lang, slug, 'vault')}
  </article>` };
}

const bundleDir = resolve(root, 'scripts/guides/articles');
const bundles = existsSync(bundleDir) ? guideBundles(bundleDir, slug) : [];
const guideContent = new Map(bundles.map(bundle => [bundle.slug, bundle.content]));
function directoryPath(lang, product) {
  return guidePath(guideLanguages(product).includes(lang) ? lang : 'en', productGuides[product].topic);
}
const bundlesByProduct = Object.fromEntries(Object.keys(products).map(product =>
  [product, bundles.filter(bundle => bundle.product === product)]));
const readingOrder = {
  vault: [slug, ...bundlesByProduct.vault.map(bundle => bundle.slug)],
  banner: bundlesByProduct.banner.map(bundle => bundle.slug),
};

function guidePager(lang, topic, product) {
  const topics = readingOrder[product];
  const index = topics.indexOf(topic);
  if (index < 0) return '';
  const [label, previous, next] = guidePagerLabels[lang];
  const link = (neighbor, rel, text, arrow) => {
    if (!neighbor) return '';
    const targetLang = pageLanguages(neighbor, product).includes(lang) ? lang : 'en';
    const title = neighbor === slug
      ? (targetLang === 'en' ? flagship.title : split(article[targetLang])[0])
      : guideContent.get(neighbor)[targetLang].title;
    return `<a class="guide-pager-link" rel="${rel}" href="${guidePath(targetLang, neighbor)}">
        <span class="guide-pager-label">${rel === 'prev' ? `<span aria-hidden="true">${arrow}</span> ` : ''}${html(text)}${rel === 'next' ? ` <span aria-hidden="true">${arrow}</span>` : ''}</span>
        <span class="guide-pager-title">${html(title)}</span>
      </a>`;
  };
  const links = [
    link(topics[index - 1], 'prev', previous, '←'),
    link(topics[index + 1], 'next', next, '→'),
  ].filter(Boolean);
  return links.length ? `<nav class="guide-pager" aria-label="${html(label)}">
      ${links.join('\n      ')}
    </nav>` : '';
}

const bundlePages = bundles.flatMap(({ slug: topic, product, screens, screenLocale, screenKind, screenKinds, screenSections, publishedAt, updatedAt, content }) => pageLanguages(topic, product).map(lang => {
  const { title, deck, releaseNotice, figureNote, sections, download, captions } = content[lang];
  const hasWideComparison = sections.some(section => section.pricing || (section.comparison && section.comparison.columns.length > 4));
  const images = new Map();
  screenSections.forEach((section, i) => {
    const figures = images.get(section) ?? [];
    figures.push(figure(lang, screens[i], captions[i], product, topic, screenLocale));
    images.set(section, figures);
  });
  const firstScreenshot = screenLocale === 'en' || (product === 'vault' && vaultOnlyLanguages.includes(lang)) ? Math.min(...screenSections) : -1;
  const pager = guidePager(lang, topic, product);
  const cover = coverImage(guideCover(topic), false, title);
  const body = `<article class="guide-article">
    ${heading(title, deck, lang, topic, product)}${hasWideComparison ? '' : `\n    ${cover}`}
    ${sections.map(({ heading: title, paragraphs, bullets, comparison, pricing }, i) => `${pricing ? `${guidePricing(pricing, comparison.columns.slice(1), `pricing-${i}`, paragraphs)}
    ` : ''}<section>
      ${title ? `<h2${comparison ? ` id="comparison-${i}"` : ''}>${html(title)}</h2>` : ''}${comparison ? `\n      ${guideComparison(comparison, `comparison-${i}`)}` : ''}
      ${i === 0 && releaseNotice ? `<p class="guide-release-note">${html(releaseNotice)}</p>\n      ` : ''}${pricing ? '' : paragraphs.map(guideParagraph).join('\n      ')}
      ${bullets.length ? `<ul>${bullets.map(item => `<li>${html(item)}</li>`).join('')}</ul>` : ''}
      ${i === firstScreenshot ? `${figureNote ? `<p class="guide-screenshot-note">${html(figureNote)}</p>` : screenshotNote(lang, screenKind ?? (screenKinds?.every(kind => kind === 'render') ? 'render' : undefined))}\n      ` : ''}${(images.get(i) ?? []).join('\n      ')}
    </section>${hasWideComparison && i === 0 && cover ? `\n    ${cover}` : ''}`).join('\n    ')}
    <div class="guide-download">${downloadActions(lang, download, appStoreURL(topic, product, lang), product)}</div>${pager ? `\n    ${pager}` : ''}
  </article>${sections.some(section => section.pricing) ? '\n    <script defer src="/assets/guide-price-picker.js?v=20261127-1"></script>' : ''}`;
  return [`${guidePath(lang, topic)}index.html`, layout(lang, topic, title, deck, body, product, hasWideComparison, '20261126-1', { publishedAt, updatedAt, faqEntries: extractFaqEntries(sections) })];
}));

// The directory can feature useful starting points without changing article pager order.
const bannerScenes = {
  'iphone-concert-scrolling-led-sign': 'events',
  'ipad-rotating-digital-sign-craft-fair-cafe': 'business',
  'big-text-communication-board-iphone-ipad': 'communication',
  'set-up-scrolling-text-on-iphone': 'basics',
  'draw-a-birthday-led-sign': 'events',
  'christmas-led-sign-iphone-ipad': 'events',
  'use-iphone-ipad-as-a-teleprompter': 'filming',
  'iphone-airport-pickup-sign': 'communication',
  'draw-neon-concert-sign-ipad': 'events',
  'ipad-full-screen-led-sign': 'business',
  'make-neon-text-on-iphone-ipad': 'basics',
  'iphone-concert-light-stick': 'events',
  'on-air-in-a-meeting-desk-sign-ipad': 'business',
  'mirror-text-iphone-ipad-teleprompter': 'filming',
  'concert-sign-message-ideas': 'events',
  'big-text-sign-loud-bar-club-iphone': 'communication',
  'show-full-screen-text-iphone-ipad': 'basics',
  'share-led-banner-iphone-ipad': 'basics',
  'free-led-banner-app-iphone': 'basics',
};

function bannerFilters(lang) {
  const scenes = ['all', 'basics', 'events', 'communication', 'business', 'filming'];
  const labels = {
    en: ['All', 'Basics', 'Concerts & celebrations', 'Communication', 'Work & stores', 'Filming'],
    'zh-Hans': ['全部', '入门设置', '演出与庆祝', '日常沟通', '商家与办公', '拍摄提词'],
    'zh-Hant': ['全部', '入門設定', '演出與慶祝', '日常溝通', '商店與辦公', '拍攝提詞'],
    ja: ['すべて', '基本設定', 'ライブとお祝い', '日常の会話', 'お店と仕事', '撮影とプロンプター'],
    ko: ['전체', '기본 설정', '공연과 축하', '일상 대화', '매장과 업무', '촬영과 프롬프터'],
    'es-419': ['Todo', 'Primeros pasos', 'Conciertos y fiestas', 'Comunicación', 'Tiendas y oficinas', 'Grabación'],
    'pt-BR': ['Tudo', 'Primeiros passos', 'Shows e festas', 'Comunicação', 'Lojas e escritórios', 'Gravação'],
  }[lang];
  return `<div class="guide-filters" hidden role="group" aria-label="${html(guideProductLabels[lang].banner[2])}">
        ${scenes.map((scene, i) => `<button type="button" data-filter="${scene}" aria-pressed="${i === 0}">${html(labels[i])}</button>`).join('\n        ')}
      </div>`;
}

function guideCard(lang, topic, { title, deck }, scene) {
  const cover = guideCover(topic);
  return `<li${scene ? ` data-scene="${scene}"` : ''}>
        <a class="guide-list-link${cover ? '' : ' guide-list-link-text'}" href="${guidePath(lang, topic)}"><div><h3>${html(title)}</h3>${p(deck)}</div>${coverImage(cover, true)}</a>
      </li>`;
}

function bundleCards(lang, product) {
  const cards = bundlesByProduct[product].filter(({content}) => Object.hasOwn(content, lang));
  if (product === 'banner') {
    const order = Object.keys(bannerScenes);
    cards.sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug));
  }
  return cards.map(({ slug: topic, content }) => guideCard(lang, topic, content[lang],
    product === 'banner' ? bannerScenes[topic] || 'basics' : null)).join('\n');
}

function productGuideCount(product) {
  return (product === 'vault' ? 1 : 0) + bundlesByProduct[product].length;
}

function productGuideCard(lang, product) {
  const copy = guideHubCopy[lang];
  const [productTitle, deck] = guideProductLabels[lang][product];
  const cover = guideCover(product === 'vault' ? 'hide-live-photos-iphone-keep-motion' : 'iphone-concert-scrolling-led-sign');
  const localLinks = guideLanguages(product).includes(lang) ? '' : bundlesByProduct[product]
    .filter(({ content }) => content[lang])
    .map(({ slug, content }) => `\n    <p><a href="${guidePath(lang, slug)}">${html(content[lang].title)}</a></p>`).join('');
  const anchor = product === 'vault' ? 'photo-vault-guides' : 'banner-guides';
  return `<article class="guide-product-card" id="${anchor}">
    <a class="guide-product-card-link" href="${directoryPath(lang, product)}">
      <div class="guide-product-visual">
        <img src="${cover}" width="1200" height="630" decoding="async" alt="">
      </div>
      <div class="guide-product-copy">
        <h2><img src="/assets/${products[product].icon}" width="36" height="36" alt="">${html(productTitle)}</h2>
        <span class="guide-product-count">${html(copy.guideCount(productGuideCount(product)))}</span>
        <p>${html(deck)}</p>
        <span class="guide-product-action" aria-hidden="true">→</span>
      </div>
    </a>${localLinks}
  </article>`;
}

function guideHubBody(lang) {
  const copy = guideHubCopy[lang];
  const available = ['vault', 'banner'];
  return `<div class="guide-article guide-hub-article">
    ${heading(locales[lang][3], copy.deck, lang, '')}
    <div class="guide-product-grid">
      ${available.map(product => productGuideCard(lang, product)).join('\n')}
    </div>
  </div>`;
}

function guideIndexBody(lang, product) {
  const copy = guideHubCopy[lang];
  const { topic } = productGuides[product];
  const [, deck, title] = guideProductLabels[lang][product];
  const translatedFlagship = lang === 'en' ? null : split(article[lang]);
  const flagshipContent = translatedFlagship
    ? { title: translatedFlagship[0], deck: translatedFlagship[1] }
    : flagship;
  const cards = product === 'vault'
    ? guideCard(lang, slug, flagshipContent) + bundleCards(lang, product)
    : bundleCards(lang, product);
  return `<article class="guide-article guide-index-article">
    <header class="guide-header">
      <a class="guide-back-link" href="${guidePath(lang)}"><span aria-hidden="true">←</span> ${html(copy.allGuides)}</a>
      <h1>${html(title)}</h1>
      <p class="guide-deck">${html(deck)}</p>
      ${languageNav(lang, topic, product)}
    </header>
    <div class="guide-list-section">
      ${product === 'banner' ? `${bannerFilters(lang)}
      <p class="guide-list-count" role="status">${html(copy.guideCount(productGuideCount(product)))}</p>` : `<p class="guide-list-count">${html(copy.guideCount(productGuideCount(product)))}</p>`}
      <ul class="guide-list" role="list">${cards}</ul>
    </div>
  </article>`;
}

for (const [path, page] of bundlePages) write(path, page);
for (const lang of languages) {
  const copy = guideHubCopy[lang];
  write(`${guidePath(lang)}index.html`, layout(lang, '', locales[lang][3], copy.deck, guideHubBody(lang), 'vault', false, '20261211-2'));
  for (const product of ['vault', 'banner'].filter(product => guideLanguages(product).includes(lang))) {
    const [, deck, title] = guideProductLabels[lang][product];
    write(`${guidePath(lang, productGuides[product].topic)}index.html`,
      layout(lang, productGuides[product].topic, title, deck, guideIndexBody(lang, product), product, false, '20261211-2'));
  }
}
for (const lang of languages.filter(lang => lang !== 'en')) {
  const data = article[lang];
  if (!data || split(data).length !== 29 || split(data).slice(5, 9).some(row => row.split('|').length !== 3)) {
    throw new Error(`Incomplete article translation: ${lang}`);
  }
  const translated = localizedArticle(lang, data);
  write(`${guidePath(lang, slug)}index.html`, layout(lang, slug, translated.title, translated.deck, translated.body));
}

replaceRegion(`guides/${slug}/index.html`, 'guide-alternates', alternates(slug));
replaceRegion(`guides/${slug}/index.html`, 'guide-languages', languageNav('en', slug));
replaceRegion(`guides/${slug}/index.html`, 'guide-cover-meta', coverMeta(guideCover(slug)));
replaceRegion(`guides/${slug}/index.html`, 'guide-cover', coverImage(guideCover(slug), false, flagship.title));
replaceRegion(`guides/${slug}/index.html`, 'guide-download-actions', downloadActions('en', 'View Freezon on the App Store',
  'https://apps.apple.com/app/apple-store/id6810494416?pt=129433115&ct=website_hidden_album_guide&mt=8'));
replaceRegion(`guides/${slug}/index.html`, 'guide-related-links', guidePager('en', slug, 'vault'));
replaceRegion('sitemap.xml', 'localized-guides', languages.filter(lang => lang !== 'en').flatMap(lang =>
  ['', slug].map(topic => `  <url><loc>${origin}${guidePath(lang, topic)}</loc></url>`)).join('\n'));
replaceRegion('sitemap.xml', 'guide-product-pages', languages.flatMap(lang =>
  ['vault', 'banner'].filter(product => guideLanguages(product).includes(lang)).map(product =>
    `  <url><loc>${origin}${guidePath(lang, productGuides[product].topic)}</loc></url>`)).join('\n'));
replaceRegion('sitemap.xml', 'article-bundles', bundlePages.map(([path]) =>
  `  <url><loc>${origin}${path.slice(0, -'index.html'.length)}</loc></url>`).join('\n'));

// Compare with files on disk, not just the bundles: a separately published
// translation must not silently disappear when the next guide is built.
const sitemap = readFileSync(resolve(root, 'sitemap.xml'), 'utf8');
const urls = new Set();
for (const [, url] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  if (urls.has(url)) throw new Error(`Duplicate sitemap URL: ${url}`);
  urls.add(url);
}
for (const { key } of Object.values(products)) {
  for (const section of ['support', 'privacy']) {
    const page = readFileSync(resolve(root, section, key, 'index.html'), 'utf8');
    for (const [, url] of page.matchAll(/hreflang="(?!x-default")[^"]+" href="([^"]+)"/g)) {
      if (!urls.has(url)) throw new Error(`Missing localized sitemap URL: ${url}`);
    }
  }
}
const directoryLinks = new Set();
const pages = readdirSync(resolve(root, 'guides'), { recursive: true })
  .filter(path => path.endsWith('index.html')).map(path => `/guides/${path.slice(0, -'index.html'.length)}`);
const routes = new Set(pages);
const directories = new Set(languages.flatMap(lang => [
  guidePath(lang), ...Object.keys(products).map(product => directoryPath(lang, product)),
]));
for (const path of routes) {
  if (!urls.has(origin + path)) throw new Error(`Missing guide in sitemap: ${path}`);
  const page = readFileSync(resolve(root, path.slice(1), 'index.html'), 'utf8');
  for (const [, href] of page.matchAll(/<a\s[^>]*?href="([^"]+)"/g)) {
    const link = new URL(href, origin + path);
    if (link.origin !== origin || !link.pathname.startsWith('/guides/') || link.pathname.startsWith('/guides/media/')) continue;
    if (!routes.has(link.pathname)) throw new Error(`Broken guide link: ${path} -> ${href}`);
    if (directories.has(path)) directoryLinks.add(link.pathname);
  }
}
for (const path of routes) {
  if (!directories.has(path) && !directoryLinks.has(path)) throw new Error(`Guide missing from directory: ${path}`);
}
