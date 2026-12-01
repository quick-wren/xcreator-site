# XCreator — content-site system (Phase 0 scaffold)

Monorepo for the xcreator.org site system. Two Astro apps, one Cloudflare
Pages project per domain when deployed (deployment is NOT done yet).

| App | Domain | Design |
| --- | --- | --- |
| `apps/portal` | `www.xcreator.org` (+ `xcreator.org`) | Dark ink-navy, tech feel |
| `apps/law` | `law.xcreator.org` | Light paper, editorial, authoritative |

## Build

Requires Node 20+ (built with Node 24, Astro 7.4).

```bash
cd apps/portal && npm install && npm run build   # -> dist/
cd ../law     && npm install && npm run build   # -> dist/
```

`npm run dev` serves each app locally for editing. Both apps must pass
`npm run build` before any deploy.

## Structure

```
site/
  apps/portal/                 # portal: hero, domain cards, latest updates
    src/pages/index.astro      # zh (default)
    src/pages/en/index.astro   # en
    src/layouts/Base.astro
    src/styles/global.css
    public/robots.txt llms.txt favicon.svg
  apps/law/                    # law: taxonomy + articles, bilingual
    src/content/articles/<lang>/<slug>.md   # content (content collection)
    src/content.config.ts      # frontmatter schema
    src/data/taxonomy.ts       # planned index: 中国法 + 五常商务法
    src/layouts/Base.astro     # site chrome + SEO head
    src/layouts/Article.astro  # breadcrumb, meta block, disclaimer,
                               # TOC, FAQ, sources, update log, related
    src/pages/zh/index.astro   # law home (zh)
    src/pages/en/index.astro   # law home (en)
    src/pages/[lang]/cn/[slug].astro  # article route
    src/pages/index.astro      # redirect / -> /zh/
    public/robots.txt llms.txt favicon.svg
```

## Content workflow

A new article is one Markdown file per language:
`src/content/articles/zh/<slug>.md` and `.../en/<slug>.md`.

Required frontmatter: `title, description, lang, region, category, lawName,
lawNameEn, jurisdiction, version, effectiveDate, reviewedDate, sources[]`
(each source is `{label, url}` — official portals only), plus `faqs[]`
(rendered as a visible FAQ section and as FAQPage JSON-LD).

Rules (see `../plan.md`): overview level only; state only provisions you
have verified; every article carries official source links, a visible
disclaimer (“一般法律信息，不构成法律意见”), and `reviewedDate`.
Add the article to `src/data/taxonomy.ts` with its slug to list it on the
law home; items with `slug: null` render as “筹备中 / Planned”.

## SEO / GEO baseline (both apps)

Per-page `<title>` + meta description + canonical + `hreflang` alternates,
Open Graph tags, `sitemap-index.xml` (via `@astrojs/sitemap`), `robots.txt`
(AI crawlers explicitly allowed: GPTBot, ClaudeBot, PerplexityBot,
Google-Extended, CCBot), `llms.txt`, JSON-LD (Article + BreadcrumbList +
FAQPage on articles; WebSite / CollectionPage on homes), semantic HTML.

## Design tokens

- **Portal**: ink-navy `#070D1F`, gold `#C9A227`, subtle grid + glow,
  Inter + Noto Sans SC, letterspaced wordmark.
- **Law**: paper `#FDFCF8`, deep navy `#1B2A4A`, bronze `#9A7B2D`,
  Noto Serif SC / Newsreader headings (authority), Noto Sans SC / Inter
  body at line-height 1.9, 720–780px measure, drop cap on the lede,
  bronze-ruled blockquotes for quoted provisions, styled comparison tables.

## Fonts

Google Fonts (display=swap) with system fallbacks: Inter, Newsreader,
Noto Sans SC, Noto Serif SC.

## Not done (deliberate)

- No deploy to Cloudflare Pages, no DNS changes, no GitHub repo.
- No site search backend yet (portal search box is decorative; Pagefind
  is the planned next step).
- No update-monitoring crawler yet (planned for the Oracle instance,
  Phase 1).
- Law update monitoring, tools (calculators), and the second domain are
  later phases — see `../plan.md`.
