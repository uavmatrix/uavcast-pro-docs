import fs from 'node:fs';
import path from 'node:path';
import prismTheme from './src/prism-theme';
import ENGLISH_ONLY from './src/data/english-only.json';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const SITE_URL = 'https://docs.uavmatrix.com';
const REPO = 'https://github.com/uavmatrix/uavcast-pro-docs';
/** Latest UAVcast-Pro release, shown in the hero and product card. Update on release. */
const UAVCAST_VERSION = '6.5.2';

/**
 * Locales, the same 36 languages as MavCraft. English lives at the root. A
 * locale is "published" (linked from the language menu, listed in hreflang and
 * the sitemap index) once its docs in
 * i18n/<path>/docusaurus-plugin-content-docs/current are translated. Until then
 * it shows as "Soon". `flag` is a file in static/img/flags. See README.md,
 * "Adding a language".
 */
const LOCALES = {
  en: {label: 'English', name: 'English', htmlLang: 'en', path: 'en', flag: 'gb'},
  es: {label: 'Español', name: 'Spanish', htmlLang: 'es', path: 'es', flag: 'es'},
  fr: {label: 'Français', name: 'French', htmlLang: 'fr', path: 'fr', flag: 'fr'},
  de: {label: 'Deutsch', name: 'German', htmlLang: 'de', path: 'de', flag: 'de'},
  it: {label: 'Italiano', name: 'Italian', htmlLang: 'it', path: 'it', flag: 'it'},
  nl: {label: 'Nederlands', name: 'Dutch', htmlLang: 'nl', path: 'nl', flag: 'nl'},
  pl: {label: 'Polski', name: 'Polish', htmlLang: 'pl', path: 'pl', flag: 'pl'},
  pt: {label: 'Português', name: 'Portuguese', htmlLang: 'pt', path: 'pt', flag: 'br'},
  fi: {label: 'Suomi', name: 'Finnish', htmlLang: 'fi', path: 'fi', flag: 'fi'},
  ru: {label: 'Русский', name: 'Russian', htmlLang: 'ru', path: 'ru', flag: 'ru'},
  uk: {label: 'Українська', name: 'Ukrainian', htmlLang: 'uk', path: 'uk', flag: 'ua'},
  tr: {label: 'Türkçe', name: 'Turkish', htmlLang: 'tr', path: 'tr', flag: 'tr'},
  hi: {label: 'हिन्दी', name: 'Hindi', htmlLang: 'hi', path: 'hi', flag: 'in'},
  th: {label: 'ไทย', name: 'Thai', htmlLang: 'th', path: 'th', flag: 'th'},
  vi: {label: 'Tiếng Việt', name: 'Vietnamese', htmlLang: 'vi', path: 'vi', flag: 'vn'},
  id: {label: 'Bahasa Indonesia', name: 'Indonesian', htmlLang: 'id', path: 'id', flag: 'id'},
  ms: {label: 'Bahasa Melayu', name: 'Malay', htmlLang: 'ms', path: 'ms', flag: 'my'},
  fil: {label: 'Filipino', name: 'Filipino', htmlLang: 'fil', path: 'fil', flag: 'ph'},
  ja: {label: '日本語', name: 'Japanese', htmlLang: 'ja', path: 'ja', flag: 'jp'},
  ko: {label: '한국어', name: 'Korean', htmlLang: 'ko', path: 'ko', flag: 'kr'},
  sv: {label: 'Svenska', name: 'Swedish', htmlLang: 'sv', path: 'sv', flag: 'se'},
  da: {label: 'Dansk', name: 'Danish', htmlLang: 'da', path: 'da', flag: 'dk'},
  nb: {label: 'Norsk bokmål', name: 'Norwegian', htmlLang: 'nb', path: 'nb', flag: 'no'},
  cs: {label: 'Čeština', name: 'Czech', htmlLang: 'cs', path: 'cs', flag: 'cz'},
  sk: {label: 'Slovenčina', name: 'Slovak', htmlLang: 'sk', path: 'sk', flag: 'sk'},
  hu: {label: 'Magyar', name: 'Hungarian', htmlLang: 'hu', path: 'hu', flag: 'hu'},
  ro: {label: 'Română', name: 'Romanian', htmlLang: 'ro', path: 'ro', flag: 'ro'},
  bg: {label: 'Български', name: 'Bulgarian', htmlLang: 'bg', path: 'bg', flag: 'bg'},
  hr: {label: 'Hrvatski', name: 'Croatian', htmlLang: 'hr', path: 'hr', flag: 'hr'},
  'sr-Latn': {label: 'Srpski', name: 'Serbian', htmlLang: 'sr-Latn', path: 'sr', flag: 'rs'},
  lt: {label: 'Lietuvių', name: 'Lithuanian', htmlLang: 'lt', path: 'lt', flag: 'lt'},
  el: {label: 'Ελληνικά', name: 'Greek', htmlLang: 'el', path: 'el', flag: 'gr'},
  he: {label: 'עברית', name: 'Hebrew', htmlLang: 'he', path: 'he', flag: 'il'},
  ar: {label: 'العربية', name: 'Arabic', htmlLang: 'ar', path: 'ar', flag: 'sa'},
  'zh-Hans': {label: '简体中文', name: 'Chinese (Simplified)', htmlLang: 'zh-Hans', path: 'zh-cn', flag: 'cn'},
  'zh-Hant': {label: '繁體中文', name: 'Chinese (Traditional)', htmlLang: 'zh-Hant', path: 'zh-tw', flag: 'tw'},
} as const;
type Locale = keyof typeof LOCALES;
const DEFAULT_LOCALE: Locale = 'en';
/** Languages written from right to left. */
const RTL: Locale[] = ['he', 'ar'];

/** Relative paths of every .md/.mdx file under `dir` (empty if it doesn't exist). */
function docFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return (fs.readdirSync(dir, {recursive: true}) as string[])
    .filter((f) => /\.mdx?$/.test(f))
    .map((f) => f.split(path.sep).join('/'));
}

// Pages in src/data/english-only.json (the MavCraft plugin developer guide and
// the pages of single plugins) are English-only on purpose. All others are translated.
const SOURCE_DOCS = docFiles(path.join(__dirname, 'docs')).filter((f) => !ENGLISH_ONLY.some((p) => f.startsWith(p)));

/**
 * Source docs that have no translation for this locale yet. A file that is
 * missing, or still byte-identical to the English source (copied in but not
 * translated), counts as missing.
 */
function missingDocs(l: Locale): string[] {
  const dir = path.join(__dirname, 'i18n', LOCALES[l].path, 'docusaurus-plugin-content-docs', 'current');
  const translated = new Set(docFiles(dir));
  return SOURCE_DOCS.filter(
    (f) =>
      !translated.has(f) ||
      fs.readFileSync(path.join(dir, f)).equals(fs.readFileSync(path.join(__dirname, 'docs', f))),
  );
}

// A language is in the menu, hreflang and sitemaps once nine of ten pages are
// translated. A page that is missing shows in English. CI asks for the rest
// (npm run check:translations), so one new page doesn't switch off 35 languages.
const publishedLocales = (Object.keys(LOCALES) as Locale[]).filter(
  (l) => l === DEFAULT_LOCALE || missingDocs(l).length <= SOURCE_DOCS.length / 10,
);

/** Reading time from the raw MDX source (≈ 220 wpm, code and JSX stripped). */
function readingMinutes(source: string): number {
  const text = source
    .replace(/^---[\s\S]*?---/, '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#>*_`|[\]()-]/g, ' ');
  const cjk = (text.match(/[\u3040-\u30ff㐀-鿿]/g) ?? []).length;
  const thai = (text.match(/[\u0e00-\u0e7f]/g) ?? []).length; // written without spaces
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220 + cjk / 400 + thai / 1000));
}

/**
 * Pictures of an app that itself is translated can exist per language:
 * i18n/<path>/static/img/... replaces the English file at the same path in
 * static/. The first folder wins. Docusaurus sets the locale before it loads
 * this file, once for each language it builds.
 */
const localeStatic = `i18n/${LOCALES[process.env.DOCUSAURUS_CURRENT_LOCALE as Locale]?.path ?? DEFAULT_LOCALE}/static`;

/** URL paths of the pictures this language has of its own (see src/hooks/useImage). */
const localeImages = fs.existsSync(path.join(__dirname, localeStatic))
  ? (fs.readdirSync(path.join(__dirname, localeStatic), {recursive: true}) as string[])
      .filter((f) => /\.(webp|png|jpe?g|svg)$/.test(f))
      .map((f) => `/${f.split(path.sep).join('/')}`)
  : [];

const config: Config = {
  title: 'UAVmatrix Docs',
  titleDelimiter: '|',
  tagline:
    'Documentation for UAVcast-Pro and UAVmatrix Fleet Manager: stream drone video and MAVLink telemetry over 4G/LTE, and manage a fleet from the browser.',
  favicon: 'img/favicon.ico',
  url: SITE_URL,
  baseUrl: '/',
  staticDirectories: [...(fs.existsSync(path.join(__dirname, localeStatic)) ? [localeStatic] : []), 'static'],
  trailingSlash: true,
  organizationName: 'uavmatrix',
  projectName: 'uavcast-pro-docs',

  // DOCS_LINKS_WARN=1 relaxes link checks for local experiments only; CI and npm run build throw.
  onBrokenLinks: process.env.DOCS_LINKS_WARN ? 'warn' : 'throw',
  onBrokenAnchors: process.env.DOCS_LINKS_WARN ? 'warn' : 'throw',
  onDuplicateRoutes: 'throw',

  future: {
    v4: true,
    faster: true,
  },

  markdown: {
    format: 'detect',
    // future.v4 turns these off; the docs use {#custom-id} headings and HTML comments.
    mdx1Compat: {comments: true, admonitions: true, headingIds: true},
    hooks: {
      onBrokenMarkdownLinks: process.env.DOCS_LINKS_WARN ? 'warn' : 'throw',
      onBrokenMarkdownImages: 'throw',
    },
    async parseFrontMatter(params) {
      const result = await params.defaultParseFrontMatter(params);
      if (params.filePath.includes(`${path.sep}docs${path.sep}`) || params.filePath.includes(`${path.sep}i18n${path.sep}`)) {
        result.frontMatter.reading_time ??= readingMinutes(params.fileContent);
      }
      return result;
    },
  },

  i18n: {
    defaultLocale: DEFAULT_LOCALE,
    locales: Object.keys(LOCALES) as [Locale, ...Locale[]],
    localeConfigs: Object.fromEntries(
      (Object.keys(LOCALES) as Locale[]).map((l) => [
        l,
        {
          label: LOCALES[l].label,
          htmlLang: LOCALES[l].htmlLang,
          path: LOCALES[l].path,
          baseUrl: l === DEFAULT_LOCALE ? '/' : `/${LOCALES[l].path}/`,
          direction: RTL.includes(l) ? 'rtl' : 'ltr',
        },
      ]),
    ),
  },

  customFields: {
    uavcastVersion: UAVCAST_VERSION,
    publishedLocales,
    /** English name of each language, so the language menu can be searched by it. */
    localeNames: Object.fromEntries((Object.keys(LOCALES) as Locale[]).map((l) => [l, LOCALES[l].name])),
    localeFlags: Object.fromEntries((Object.keys(LOCALES) as Locale[]).map((l) => [l, LOCALES[l].flag])),
    localeImages,
    repo: REPO,
    discordUrl: 'https://discord.gg/xwqMTXh',
    supportEmail: 'support@uavmatrix.com',
    fleetManagerUrl: 'https://fleet-manager.uavmatrix.com',
    storeUrl: 'https://uavmatrix.com',
    // PostHog project "Documentation" (EU Cloud). The token is public by design (write-only).
    posthog: {
      token: 'phc_sG4ch7VdDYEiwGT2iTQk3BVfL5ucUCnVU66EtbKvqZFp',
      host: 'https://eu.i.posthog.com',
      uiHost: 'https://eu.posthog.com',
    },
  },

  clientModules: ['./src/analytics/client.ts'],

  headTags: [
    // Inlined so the URLs stay /fonts/… and match the preload below (CSS
    // processed by the bundler would get hashed asset URLs instead).
    {tagName: 'style', attributes: {}, innerHTML: fs.readFileSync(path.join(__dirname, 'src/css/fonts.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ')},
    {tagName: 'link', attributes: {rel: 'preload', href: '/fonts/nunito-sans-latin-wght-normal.woff2', as: 'font', type: 'font/woff2', crossorigin: 'anonymous'}},
    {tagName: 'meta', attributes: {name: 'theme-color', content: '#ffffff', media: '(prefers-color-scheme: light)'}},
    {tagName: 'meta', attributes: {name: 'theme-color', content: '#171717', media: '(prefers-color-scheme: dark)'}},
  ],

  presets: [
    [
      'classic',
      {
        docs: {
          path: process.env.DOCS_PATH ?? 'docs',
          routeBasePath: '/',
          sidebarPath: './sidebars.ts',
          editUrl: `${REPO}/edit/master/website/`,
          showLastUpdateTime: true,
          showLastUpdateAuthor: false,
          breadcrumbs: true,
          sidebarCollapsible: true,
          sidebarCollapsed: true,
        },
        blog: false,
        theme: {
          customCss: ['./src/css/custom.css', './src/css/layout.css', './src/css/article.css', './src/css/home.css', './src/css/search.css'],
        },
        sitemap: {
          lastmod: 'date',
          changefreq: null,
          priority: null,
          ignorePatterns: ['/tags/**', '/search/', '/search/**', '/**/tags/**'],
          filename: 'sitemap.xml',
        },
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    './plugins/screenshots/index.ts',
    ['./plugins/search-index/index.ts', {publishedLocales}],
    './plugins/redirects/index.ts',
    ['./plugins/markdown-export/index.ts', {publishedLocales}],
    ['./plugins/shared-images/index.ts', {localeImages}],
  ],

  themeConfig: {
    image: 'img/og/uavmatrix-docs.png',
    metadata: [
      {name: 'keywords', content: 'UAVcast-Pro, UAVmatrix, Fleet Manager, drone 4G LTE, MAVLink, ArduPilot, PX4, QGroundControl, Mission Planner, Raspberry Pi drone video'},
      {property: 'og:site_name', content: 'UAVmatrix Docs'},
      {property: 'og:image:width', content: '1200'},
      {property: 'og:image:height', content: '630'},
      {name: 'twitter:card', content: 'summary_large_image'},
    ],
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    docs: {
      sidebar: {hideable: false, autoCollapseCategories: false},
    },
    navbar: {
      title: 'UAVmatrix',
      hideOnScroll: false,
      // Items are rendered by src/theme/Navbar/Content from src/data/navigation.ts.
      // The top bar is our own (src/theme/Navbar). With no item at all Docusaurus
      // turns the phone drawer off on pages without a sidebar, such as the start page.
      items: [{type: 'html', position: 'left', value: '<span hidden></span>'}],
    },
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 3,
    },
    prism: {
      theme: prismTheme,
      darkTheme: prismTheme,
      additionalLanguages: ['bash', 'powershell', 'batch', 'ini', 'diff'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
