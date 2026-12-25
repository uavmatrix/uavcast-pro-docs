import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

const prod = process.env.NODE_ENV === 'production';

/**
 * URL of a picture under static/, e.g. /img/mavcraft/fly-main.webp.
 *
 * Every language shows the English picture from the site root, unless it has
 * its own one in i18n/<path>/static/. That way the build holds the pictures
 * once instead of 36 times (plugins/shared-images removes the copies).
 * The dev server serves one language only, so there the local URL is right.
 */
export function useImage(image: string): string {
  const {siteConfig, i18n} = useDocusaurusContext();
  const local = useBaseUrl(image);
  const own = (siteConfig.customFields?.localeImages as string[] | undefined) ?? [];
  if (!prod || i18n.currentLocale === i18n.defaultLocale || own.includes(image)) return local;
  return image;
}
