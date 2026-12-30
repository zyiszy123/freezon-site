# Freezon Website

Official product, support, and privacy pages for Freezon and Freezon Banner.

- Freezon: `/`, `/support/freezon/`, `/privacy/freezon/`
- Freezon Banner: `/freezon-banner/`, `/support/freezon-banner/`, `/privacy/freezon-banner/`
- Freezon Live: `/freezon-live/`, `/support/freezon-live/`, `/privacy/freezon-live/`
- English product pages: `/en/`, `/en/freezon-banner/`, and `/en/freezon-live/`. The old `?lang=en` product links still lead to these pages in browsers.
- German, French, and Italian Photo Vault pages: `/de/`, `/fr/`, and `/it/`.
- Guides: `/guides/` in English and `/guides/<locale>/` for other languages. Photo Vault has ten languages; Banner has seven.
- Legacy `/support/` and `/privacy/` links redirect to the Freezon pages.

The site uses static HTML, CSS, and JavaScript. No build is required. Language preference is stored locally in the browser.

After editing a product page's localized content or shared markup, run `node scripts/products/build.mjs` and commit the generated pages with their sources. Standalone product URLs include localized text, metadata, and images in HTML.

For Photo Vault only, edit `scripts/products/vault.mjs` and `scripts/products/vault-locales.json`, then run `node scripts/products/build.mjs --vault-only`. This writes the root, English, German, French, and Italian pages without regenerating Banner. Vault reading styles and the optional table of contents live in `assets/vault-reading.css` and `assets/vault-reading.js`.

For local preview, run `python3 -m http.server 4173 --bind 127.0.0.1`. Run the vault verification helper against that server, or set `FREEZON_VERIFY_BASE` to another preview URL.

Guides use `guides/<slug>/index.html` and the shared `assets/guides.css`. Use the confirmed article copy and a canonical URL matching the route. New guides share one set of English interface figures across languages. Prefer a SwiftUI render for new static illustrations; use `screenKind: "render"` in the article bundle so the first figure is labeled as an illustration. Existing guides keep their original screenshots. Add each new article to the appropriate product group and to `sitemap.xml`. End each article with a localized product features link and the product's existing QR image from `assets/appstore/` beside the download button. When available, use the article's App Store Connect campaign URL for the button.

Use article-specific cover art from the image generation gateway. Choose a modern visual that represents the topic; for photo vault guides, use contemporary digital imagery. For banner guides that show a phone screen, show short, readable text appropriate to the scene (for example, `ENCORE!` at a concert). Verify the spelling and readability at list thumbnail size. Save one 1200 x 630 WebP, ideally under 100 KiB, at `guides/media/<slug>/cover.webp`. The article, list, and share preview reuse that file for every language. A guide without a suitable cover uses a text-only listing.

For the first photo vault guide, update localized copy in `scripts/guides/photo-vault.mjs` and run `node scripts/guides/build.mjs`. Commit the generated locale pages together with their source. The generator also refreshes matching language links in the English pages and the localized sitemap entries. Serving the checked-in pages requires no build.

New guides are generated from reviewed locale packages in `scripts/guides/articles/`. Run the same guide builder to render all of the product's languages and update the product listings and sitemap. The Freezon editorial workspace prepares, verifies, and optionally publishes these packages. Commit only the public packages and generated pages; keep reviews and product evidence outside the website repo.

Keep all published translations in the article package, including seasonal guides. Banner requires seven languages; existing extra translations (for example, the Christmas guide) are listed directly on the local guide hub when there is no translated Banner directory. The builder checks the generated sitemap against the guide files, directory links and localized support/privacy pages. Do not add articles only to generated HTML or sitemap regions: rebuilding replaces those entries.

Only material intended for public distribution belongs in this repository. Product implementation evidence, diagnostic captures, and internal artwork records stay outside Git tracking.
