import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useAlternatePageUtils} from '@docusaurus/theme-common/internal';

export type LocaleLink = {
  locale: string;
  /** the language's own name, e.g. "Deutsch" */
  label: string;
  /** English name, e.g. "German" */
  name: string;
  /** file name in static/img/flags, e.g. "de" */
  flag: string;
  htmlLang: string;
  /** path prefix, e.g. "/es" ("/" for English) */
  prefix: string;
  href: string;
  current: boolean;
  /** has translated docs in this build (else shown as "coming soon") */
  published: boolean;
};

export function useLocales(): LocaleLink[] {
  const {
    i18n: {currentLocale, locales, localeConfigs, defaultLocale},
    siteConfig,
  } = useDocusaurusContext();
  const utils = useAlternatePageUtils();
  const published = new Set((siteConfig.customFields?.publishedLocales as string[]) ?? [defaultLocale]);
  const names = (siteConfig.customFields?.localeNames as Record<string, string> | undefined) ?? {};
  const flags = (siteConfig.customFields?.localeFlags as Record<string, string> | undefined) ?? {};
  return locales.map((locale) => {
    const cfg = localeConfigs[locale];
    const base = (cfg as {baseUrl?: string}).baseUrl ?? (locale === defaultLocale ? '/' : `/${locale}/`);
    return {
      locale,
      label: cfg.label,
      name: names[locale] ?? cfg.label,
      flag: flags[locale] ?? 'gb',
      htmlLang: cfg.htmlLang,
      prefix: base === '/' ? '/' : base.replace(/\/$/, ''),
      href: `pathname://${utils.createUrl({locale, fullyQualified: false})}`,
      current: locale === currentLocale,
      published: published.has(locale) || locale === currentLocale,
    };
  });
}

const fold = (s: string) =>
  s
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase();

/** Does a language match what was typed? Looks at its own name, its English name and its code. */
export function localeMatches(l: LocaleLink, query: string): boolean {
  const q = fold(query.trim()).replace(/^\//, '');
  return !q || [l.label, l.name, l.locale, l.prefix.slice(1)].some((v) => fold(v).includes(q));
}
