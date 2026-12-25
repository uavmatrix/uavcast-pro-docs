# UAVmatrix Docs (docs.uavmatrix.com)

The documentation site for UAVcast-Pro and UAVmatrix Fleet Manager, built with Docusaurus 3 (TypeScript, static output).

```bash
npm ci
npm start                 # dev server on http://localhost:3000 (search needs a production build)
npm run build             # production build, all 36 languages (a few minutes) -> build/
npm run build:en          # the same, English only
npm run serve             # serve build/ on http://0.0.0.0:4100
npm run check:redirects   # verify every redirect target exists in build/
npm run typecheck
```

Only one build can write to `build/` at a time. To verify a build somewhere else, run `npx docusaurus build --locale en --out-dir /tmp/docs-build`. If rspack panics with "Dependency … not found", delete `node_modules/.cache/rspack`.

## Where things live

| Path | What |
|---|---|
| `docs/` | Content (MDX). The folders are the URLs and the sidebar. Use `_category_.json` and `sidebar_position` to set order. |
| `static/img/screenshots/<product>/<screen>.webp` | Screenshots. Add `<screen>.dark.webp` for a dark-mode variant. |
| `src/theme/` | Overridden Docusaurus components (navbar, sidebar, doc page, TOC, footer, search, 404, code blocks). |
| `src/components/mdx/` | MDX components. They are global, so content needs no imports. |
| `src/data/` | Home page and navigation content. Links are lists of candidate doc paths, and the first page that exists wins. |
| `redirects/redirects.ts` | Old URL → new URL map, resolved and validated at build time. |
| `plugins/` | Search index, screenshot manifest and redirects. |
| `scripts/og/` | Source for the 1200×630 social image (`npm run og-image`). |
| `src/analytics/` | PostHog (cookieless, EU). Event names are a contract with the dashboard. Add `?ph_debug=1` to a URL to log events. |

## MDX components

```mdx
<Steps>

1. Open **Camera**.
2. Select **Start Camera**.

</Steps>

<Screenshot id="uavcast-pro/camera" alt="Camera page with the live preview" caption="Camera → Camera settings." />

<SymptomTable rows={[{symptom: 'Video is black', cause: 'Camera not running', start: '#check-1'}]} />

<CardGrid>
  <Card href="/guides/rtk-ntrip-caster/" title="RTK over 4G" description="RTCM3 from a caster to the flight controller." />
</CardGrid>
```

These work too: `<Tabs>`/`<TabItem>`, admonitions (`:::note|tip|info|warning|danger`) and code blocks with `title="…"`. Optional front matter: `requires: "UAVcast-Pro 6.5+"` (shown in the meta row), `hide_meta: true`.

A `<Screenshot>` whose image is missing renders a placeholder frame, so pages build before the screenshots exist. Images need to be WebP. The social image is the only exception and stays PNG.

## Languages

The docs are in the same 36 languages as MavCraft, configured in `docusaurus.config.ts` (`LOCALES`). Every page under `docs/` has a translation at the same path in `i18n/<path>/docusaurus-plugin-content-docs/current/`. `npm run check:translations` lists pages that are missing or still identical to the English source, and fails the pull request check. A missing page shows in English. A language is in the menu, in hreflang and in the sitemap index once nine of ten pages are translated, and shows as "Soon" before that.

After adding text to the site itself (navbar, home page, search), run `npm run write-translations -- --locale <code>` for each language and translate the new "message" values in `i18n/<path>/code.json`.

To add a language:

```bash
# 1. Add it to LOCALES in docusaurus.config.ts, with its flag in static/img/flags/
# 2. UI strings: creates i18n/<path>/code.json etc.; translate the "message" values
npm run write-translations -- --locale xx
# 3. Docs: translate every page, same file names and paths. Keep the {#heading-ids}.
# 4. Build it together with English
npx docusaurus build --locale en --locale xx
```

Arabic and Hebrew run from right to left. Docusaurus turns `left`/`right` in the CSS around for them, and the site CSS uses logical properties (`margin-inline-start`). The few exceptions, such as arrows and code, are at the end of `src/css/layout.css`.

Chinese uses the folders `i18n/zh-cn` and `i18n/zh-tw` (locales `zh-Hans`/`zh-Hant`, URLs `/zh-cn/`, `/zh-tw/`). Slugs stay in English in every language. Each locale gets its own offline search index (`/<locale>/search-docs.json`) and its own sitemap.

The MavCraft plugin developer guide is in English only (`src/data/english-only.json`). Links between those pages and translated pages must start at the docs root, such as `/mavcraft/plugins/index.mdx`, because `./` and `../` only look inside one language folder.

Pictures of MavCraft settings exist in every language: `i18n/<path>/static/img/mavcraft/settings/` holds the same file names as `static/img/mavcraft/settings/`. A language without its own picture shows the English one.

Pictures are in the build once, at the site root, because GitHub Pages stops at 1 GB. In components, get the URL of a picture with `useImage()` (`src/hooks/useImage.ts`): it picks the language's own picture if there is one, else the shared one. `plugins/shared-images` removes the copies Docusaurus makes for each language. An image folder that is used in another way must not be on its list.

## Search

Search runs offline. `plugins/search-index` indexes the built HTML of every locale, the ⌘K dialog searches it with MiniSearch, and the index loads on first use. When there is budget for it, the upgrade is Algolia DocSearch (free for open-source docs). It would replace `src/theme/SearchBar` and keep the same dialog look.

## Redirects and hosting

The site is hosted on **GitHub Pages** (the `gh-pages` branch, CNAME `docs.uavmatrix.com`). `trailingSlash: true` makes every page a folder, so GitHub Pages serves `/page/` directly, and `/page` gets a 301 to it.

`redirects/redirects.ts` lists about 390 old URLs. These are the 2019–2024 MkDocs site at the root and under `/4.x`, `/4x`, `/5.x`, `/5`, `/latest` and `/site`, plus `/licensing`, `/license`, `/installation/` and every `/docs/{4.x,5.x,6.x}/…` URL. Each target is a list of candidate pages, and the first one that exists in the build wins. The plugin writes static redirect pages through `@docusaurus/plugin-client-redirects`. Each one has a meta refresh and a canonical link to the absolute target, because GitHub Pages cannot send 301s. It fails on duplicate sources and records dropped or fallback targets in `.docusaurus/redirects-report.json`. `npm run check:redirects` verifies the result. `REDIRECTS_FILE=1` also writes a `_redirects` file, in case the site ever moves to a host with real 301s.

Screenshots of 2000px or wider get a 1440px WebP variant (`<id>.w1440.webp`), generated into the build with sharp and cached in `node_modules/.cache`. `<Screenshot>` serves the variants through `srcset`.

**Cutover (manual, not done yet):** `.github/workflows/deploy-website.yml` builds `website/` and publishes `website/build` to `gh-pages` with the CNAME. For now it only runs when started by hand. At cutover, disable `deploy.yml` and `test-deploy.yml` (they push the old `docs/` site to the same branch), then enable the workflow's `push` trigger and turn on "Enforce HTTPS" in the Pages settings. `website-build.yml` builds every PR that touches `website/`.
