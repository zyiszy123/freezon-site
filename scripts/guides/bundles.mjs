import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { guideLanguages, locales, vaultOnlyLanguages } from './locales.mjs';

export const products = {
  vault: { route: '/', anchor: 'app-ui', key: 'freezon', app: 6810494416, icon: 'freezon-icon.png' },
  banner: { route: '/freezon-banner/', anchor: 'features', key: 'freezon-banner', app: 6810290208, icon: 'freezon-banner-icon.png' },
};

export const productLanguage = (lang, product) => product === 'banner' && ['es-419', 'pt-BR', ...vaultOnlyLanguages].includes(lang) ? 'en' : lang;
export const productURL = (lang, product) => {
  const route = products[product].route;
  const locale = productLanguage(lang, product);
  return locale === 'en' || vaultOnlyLanguages.includes(locale) ? `/${locale}${route}` : locale === 'zh-Hans' ? route : `${route}?lang=${locale}`;
};
// Keep attribution continuous for the guide published before it had a bundle.
export const campaignToken = slug => slug === 'christmas-led-sign-iphone-ipad'
  ? 'web_christmas_led_sign'
  : `web_${slug.slice(0, 17)}_${createHash('sha256').update(slug).digest('hex').slice(0, 8)}`;
export const appStoreURL = (slug, product, lang) => {
  const globalStore = lang === 'en' || (slug === 'christmas-led-sign-iphone-ipad' && lang.startsWith('zh-'));
  const path = globalStore ? '/app/apple-store/' : `/${locales[lang][1]}/app/`;
  return `https://apps.apple.com${path}id${products[product].app}?pt=129433115&ct=${campaignToken(slug)}&mt=8`;
};

export function guideBundles(dir, reservedSlug) {
  const reserved = new Set([reservedSlug, 'photo-vault', 'banner', ...Object.keys(locales).map(lang => lang.toLowerCase())]);
  return readdirSync(dir).filter(name => name.endsWith('.json')).sort().map(name => {
    const { slug, product, screens, content, screenLocale, screenKind, screenKinds: plannedKinds, screenSections: plannedSections, publishedAt, updatedAt } = JSON.parse(readFileSync(join(dir, name), 'utf8'));
    const check = (ok, message) => { if (!ok) throw new Error(`${name}: ${message}`); };
    const plain = (value, max = 2500) => typeof value === 'string' && value.trim() === value && value.length > 0 && value.length <= max && !/[\n\r<>]/.test(value);
    const isoDate = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value);
    check(publishedAt === undefined || isoDate(publishedAt), 'invalid publishedAt date');
    check(updatedAt === undefined || isoDate(updatedAt), 'invalid updatedAt date');
    check(typeof slug === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) && slug.length <= 90 && name === `${slug}.json` && !reserved.has(slug), 'invalid or reserved slug');
    check(Object.hasOwn(products, product), 'unknown product');
    check(Array.isArray(screens) && screens.length <= 6 && new Set(screens).size === screens.length && screens.every(screen => typeof screen === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(screen)), 'invalid screenshot keys');
    check(screenLocale === undefined || (screenLocale === 'en' && screens.length > 0), 'invalid shared screenshot language');
    check(screenKind === undefined || (screenKind === 'render' && screenLocale === 'en'), 'invalid guide figure kind');
    const screenKinds = plannedKinds === undefined ? undefined : plannedKinds;
    check(screenKinds === undefined || (Array.isArray(screenKinds) && screenKinds.length === screens.length &&
      screenKinds.every(kind => kind === 'capture' || kind === 'render') && screenKind === undefined), 'invalid per-screen figure kinds');
    const screenSections = plannedSections === undefined ? screens.map((_, i) => i + 1) : plannedSections;
    check(Array.isArray(screenSections) && screenSections.length === screens.length && screenSections.every(i => Number.isInteger(i) && i >= 0), 'invalid screenshot sections');
    const required = guideLanguages(product);
    check(content && required.every(lang => Object.hasOwn(content, lang)), `required languages for ${product}: ${required.join(', ')}`);
    for (const lang of Object.keys(content)) {
      check(Object.hasOwn(locales, lang), `unknown language: ${lang}`);
      const entry = content[lang];
      check(entry && plain(entry.title, 150) && plain(entry.deck, 360) && plain(entry.download, 80) &&
        (entry.releaseNotice === undefined || plain(entry.releaseNotice, 320)) &&
        (entry.figureNote === undefined || plain(entry.figureNote, 320)) &&
        Array.isArray(entry.sections) && entry.sections.length > 1 && entry.sections.length <= 12, `invalid article header or sections for ${lang}`);
      check(Array.isArray(entry.captions) && entry.captions.length === screens.length && entry.captions.every(caption => plain(caption, 240)), `missing screenshot captions for ${lang}`);
      for (const section of entry.sections) {
        check(section && (section.heading === '' || plain(section.heading, 150)) && Array.isArray(section.paragraphs) && section.paragraphs.length > 0 && section.paragraphs.length <= 12 && section.paragraphs.every(paragraph => plain(paragraph)), `invalid section for ${lang}`);
        check(Array.isArray(section.bullets) && section.bullets.length <= 8 && section.bullets.every(bullet => plain(bullet)), `invalid list for ${lang}`);
        if (section.comparison) {
          const { columns, rows, scrollHint } = section.comparison;
          check(section.heading && plain(scrollHint, 150) &&
            Array.isArray(columns) && columns.length >= 3 && columns.length <= 12 && columns.every(column => plain(column, 65)) &&
            Array.isArray(rows) && rows.length >= 2 && rows.length <= 12 &&
            rows.every(row => Array.isArray(row) && row.length === columns.length && row.every(cell => plain(cell, 150))),
          `invalid comparison table for ${lang}`);
          if (section.pricing) {
            const { heading, choose, defaultPeer, cards } = section.pricing;
            check(plain(heading, 100) && plain(choose, 90) && Number.isInteger(defaultPeer) &&
              defaultPeer > 0 && defaultPeer < columns.length - 1 && Array.isArray(cards) && cards.length === columns.length - 1 &&
              cards.every(card => Array.isArray(card) && card.length >= 1 && card.length <= 4 &&
                card.every(tier => Array.isArray(tier) && (tier.length === 3 || tier.length === 4) &&
                  plain(tier[0], 60) && Array.isArray(tier[1]) && tier[1].length >= 1 && tier[1].length <= 3 &&
                  tier[1].every(price => plain(price, 60)) && Array.isArray(tier[2]) && tier[2].length <= 6 &&
                  tier[2].every(benefit => plain(benefit, 130)) &&
                  (tier.length === 3 || plain(tier[3], 80)))),
            `invalid pricing comparison for ${lang}`);
          }
        }
      }
      check(screenSections.every(i => i < entry.sections.length), `screenshot section missing in ${lang}`);
    }
    return { slug, product, screens, screenLocale, screenKind, screenKinds, screenSections, publishedAt, updatedAt, content };
  });
}
