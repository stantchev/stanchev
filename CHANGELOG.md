# Changelog

All notable changes to **stanchev.bg** (SEO portfolio and services site) are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and versions follow
[Semantic Versioning](https://semver.org/) as closely as a content-driven site allows: a major
version marks a redesign or architecture change, a minor version marks new pages and features, and a
patch marks fixes.

| Version | Date | Summary |
|---|---|---|
| [3.2](#32---2026-12-15) | 2026-12-15 | Long-tail search targeting: 3 rewritten guides, 1 new post, service page metadata, old URL redirects |
| [3.1](#31---2026-11-26) | 2026-11-26 | Shopify and WooCommerce SEO pages, 5 new posts, CTR metadata, indexing fixes, Next.js 16.4.6 |
| [3.0](#30---2026-11-03) | 2026-11-03 | Full redesign, GEO and LLM SEO, web development services, content growth from 30 to 61 posts |
| [2.2](#22---2025-10-02) | 2025-10-02 | Theme system, Bulgarian localization, structured data, Off-Page SEO service |
| [2.0](#20---2025-10-01) | 2025-10-01 | Performance layer: critical CSS, service worker, loading states |
| [1.1.0](#110---2025-06-26) | 2025-06-26 | Content and layout refinements |
| [1.0.1](#101---2025-06-24) | 2025-06-24 | Header fixes |

---

## [3.2] - 2026-12-15

Focus: rank for the long-tail queries (five or more words) that Search Console showed with
impressions but almost no clicks. Each change below was mapped to the page that Google already shows
for the query, checked in Search Console before editing.

### Added
- **New post** `white-hat-seo-strategiya-za-obratni-vrazki`: white hat techniques and a six-step
  backlink strategy, with a dedicated cover image (1200x675, 74 KB).
- **Redirects** for old Cyrillic service URLs that Google still showed and that returned 404:
  `/услуги`, `/услуги/ключови-думи` and `/услуги/линк-билдинг` now redirect permanently to
  `/seo-uslugi`, `/seo-uslugi/keyword-research` and `/seo-uslugi/link-building`.
- **Short `metaTitle`** for 19 blog posts, so the title shown in Google fits without truncation.

### Changed
- **Rewritten guides:**
  - `seo-optimization-2025`: now "Как се прави SEO оптимизация: 10 стъпки (2026)", with a direct
    answer at the top and one section per step (about 1,430 words, up from about 590).
  - `seo-optimizacia-online-magazin`: full ecommerce guide covering categories, filters and
    duplicate content, Product schema with EUR prices, speed, and OpenCart, WooCommerce, Shopify and
    Magento specifics (about 1,320 words, up from about 680). Outdated FID replaced by INP and
    unverified statistics removed.
  - `seo-cena-2025`: title and summary now target "цена за SEO оптимизация на сайт", plus a short
    price overview section aligned with the existing price tables.
- **Service pages** (`services.ts`): titles, H1, keywords and one new FAQ each for OpenCart SEO
  (OpenCart 3 and 4), keyword research ("SEO анализ на ключови думи"), link building (white hat,
  backlink strategy) and LLM SEO (SEO with AI automation in Bulgaria).
- **`/web`:** keywords and FAQ for dynamic websites and for clients in Sofia and other cities.
- **Internal links** between the rewritten guides, the price post and the related service pages.
- Renamed `seo_problemi_i_reshenia_2025` to `seo-problemi-i-reshenia-2025`, with a permanent
  redirect from the old URL.

### Removed
- Search Console figures from this changelog; they are kept outside the repository.
- The `serp` npm script; SEO research tooling and data are now local only.

### Internal
- `.gitignore` now excludes `/seo/` and `scripts/serp-check.mjs` (competitor SERP checks and
  keyword research).
- PageSpeed Insights baseline before this release (mobile, lab data): Performance 99, LCP 1.4 s,
  CLS 0.041, TBT 60 ms. No speed changes were made in this release.

---

## [3.1] - 2026-11-26

Focus: broaden platform coverage, add content, fix the indexing problems found in Search Console,
and raise click-through on the highest-impression pages.

### Added
- **Shopify SEO** (`/seo-uslugi/shopify-seo`) and **WooCommerce SEO** (`/seo-uslugi/woocommerce-seo`)
  service pages, built on a new shared `PlatformSeoPage` component.
- `LazyFx` component that defers decorative visual effects until they are needed.
- Five blog posts:
  - `seo-rechnik` (SEO glossary)
  - `seo-konsultaciya-kak-protica` (how an SEO consultation works)
  - `kak-da-izmerim-ai-vidimost` (measuring AI visibility)
  - `google-business-profile-stapka-po-stapka` (Google Business Profile, step by step)
  - `zashto-saitat-ne-izliza-v-google` (why a site does not appear in Google)

### Changed
- **Metadata for CTR:** rewrote the title and description of `/seo-uslugi`, "SEO цени 2026" and
  "Какво прави SEO консултантът". The price signal (from 150 EUR per month, audit from 300 EUR) now
  appears in the title of the two pricing-intent pages.
- Expanded the WordPress, OpenCart, Magento and e-commerce SEO pages with more content, FAQ items
  and cross-links.
- `LocalBusiness` structured data now includes address, opening hours, map link and a Sofia
  service area. `services.ts` and site content were refreshed to match.
- Theme toggle, provider, header and stylesheet refinements, plus new icons.
- Upgraded **Next.js to 16.4.6** and `@next/mdx` to 16.4.6 (patch release). Type check and
  production build pass.

### Fixed
- The OG image endpoint (`/api/og/generate`) now responds with `X-Robots-Tag: noindex`. Five of
  these image URLs were listed under "crawled, currently not indexed" in Search Console.
- Added internal links from related posts to pages stuck under "discovered, currently not indexed"
  (back-button hijacking, React vs WordPress, headless WordPress).

### Known issues and next steps
- 4 URLs return 404 and 2 are excluded by `noindex`; they still need review.
- The off-topic cybersecurity posts are unlikely to be indexed and dilute topical focus.
- Request re-indexing for the rewritten pages after deploy.
- `npm audit` reports 7 transitive vulnerabilities (`js-yaml`, `minimatch`, `picomatch`,
  `source-map-js`) that `npm audit fix` can address.

---

## [3.0] - 2026-11-03

Major release: a full redesign and a shift from a portfolio site to a service-led SEO and web
development site. The release commit changed 183 files (+13,626 / -23,207 lines).

### Added
- **GEO and LLM SEO** positioning: dedicated service content, `public/llms.txt`, and posts on
  generative engine optimization and AI search reporting.
- **Web development services** under `/web`: website building, Next.js, React SPA, headless
  WordPress, custom plugins, speed optimization, SEO integration, LLM SEO, and maintenance.
- Central service registry (`src/resources/services.ts`) driving service pages, related links and
  the sitemap, with shared metadata and JSON-LD helpers (`components/seo/metadata.ts`, `JsonLd.tsx`).
- Legal pages: `cookie-policy` and `gdpr`.
- Content growth from **30 to 61 blog posts** and from **10 to 14 case studies** since 2.2,
  covering SEO after core updates, WordPress 7.0, Next.js 16 (Server vs Client Components, App Router
  migration, performance), headless WordPress, Search Console AI reports, and cybersecurity news.

### Changed
- Redesigned layout, navigation, service pages and components on the Once UI system.
- Rebuilt `sitemap.ts` to include blog, case studies, service pages and extra routes without
  duplicates.
- Upgraded to **Next.js 16.4 and React 19.3** (from Next.js 15.3.2 and React 19.0).

### Removed
- Obsolete build artefacts and legacy pages replaced by the new structure.

---

## [2.2] - 2025-10-02

### Added
- **Dynamic canonical tags**, keyword extraction from MDX frontmatter, Open Graph and Twitter Card
  metadata, article metadata and structured data for blog posts.
- **Time-based theme system** following Sofia time (light 08:00-20:00, dark otherwise), refreshed
  every 60 seconds unless the visitor has chosen a theme, with the choice kept in `localStorage`.
- **Bulgarian localization**: Sofia-timezone time display, Bulgarian date formatting and consistent
  "София, България" location text.
- **Off-Page SEO** service page at `/seo-uslugi/off-page-seo` with pricing and FAQ.
- New posts and a FAQ component.

### Changed
- Header navigation with `react-icons`, and a working theme toggle (`HiSun` / `HiMoon`).
- Uniform service cards (400 x 430 px, two per row on desktop, one on mobile) and a responsive
  About page layout.
- Modernized Sass syntax and CSS Modules.

### Fixed
- Icon rendering, homepage button alignment, mobile navigation overflow, and React key warnings.

---

## [2.0] - 2025-10-01

### Added
- **Performance layer:** critical CSS, a service worker (`sw.js`), a loading component and
  performance utilities.
- `README.md` for the project.
- Posts on cyber insurance and other security topics.

### Changed
- Tuned `next.config.mjs` and the root layout for faster first paint.

---

## [1.1.0] - 2025-06-26

### Changed
- Content and layout refinements across the main pages.

### Removed
- Leftover backup page `kontakti/page.tsx.bak`.

---

## [1.0.1] - 2025-06-24

### Fixed
- Header component issues.

---

## Notes on this changelog

- Versions 1.0.1 to 2.2 were reconstructed from tags and commit history; 3.0 and 3.1 reflect the
  current state of the repository. Between 2.2 and 3.0 about 420 commits were made without
  intermediate tags, so that period is summarized under 3.0.
