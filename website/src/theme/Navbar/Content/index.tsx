import React, {useEffect, useRef} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useLocation} from '@docusaurus/router';
import {translate} from '@docusaurus/Translate';
import {useColorMode} from '@docusaurus/theme-common';
import {useNavbarMobileSidebar} from '@docusaurus/theme-common/internal';
import SearchBar from '@theme/SearchBar';
import Icon from '@site/src/components/Icon';
import LocalePicker from '@site/src/components/LocalePicker';
import Menu from '@site/src/components/Menu';
import {APPS, PRODUCTS, TOP_NAV} from '@site/src/data/navigation';
import {useDocResolver} from '@site/src/hooks/useDocResolver';
import {useInstallLinks} from '@site/src/components/InstallCommand';
import {useStoreLinks} from '@site/src/components/BuyLicense';

export function Brand({onClick}: {onClick?: () => void}) {
  const home = useBaseUrl('/');
  const logo = useBaseUrl('/img/logo.webp');
  return (
    <Link to={home} className="uvm-brand" onClick={onClick} aria-label={translate({id: 'nav.homeAria', message: 'UAVmatrix Docs home'})}>
      <img src={logo} alt="" width={28} height={28} decoding="async" />
      <span>UAVmatrix</span>
      <span className="uvm-brand__docs">{translate({id: 'nav.brandDocs', message: 'Docs'})}</span>
    </Link>
  );
}

function useCurrentArea(): string | undefined {
  const {pathname} = useLocation();
  const {siteConfig} = useDocusaurusContext();
  const rel = pathname.slice(siteConfig.baseUrl.length);
  return rel.split('/')[0] || undefined;
}

function ProductMenu() {
  const {resolve} = useDocResolver();
  const area = useCurrentArea();
  const {siteConfig} = useDocusaurusContext();
  const store = useStoreLinks();
  const current = PRODUCTS.find((p) => p.key === area)?.key;
  const appHref: Record<(typeof APPS)[number]['key'], string> = {
    mavcraft: store.mavcraft,
    'fleet-app': siteConfig.customFields?.fleetManagerUrl as string,
  };
  return (
    <Menu
      label={translate({id: 'product.menuLabel', message: 'Products'})}
      className="uvm-product"
      button={
        <>
          <span>{translate({id: 'product.menuLabel', message: 'Products'})}</span>
          <Icon name="down" className="uvm-ghost__chev" />
        </>
      }>
      {(close) => (
        <>
          {PRODUCTS.map((p) => {
            const to = resolve(p.to, {areaFallback: p.key === 'all' ? undefined : p.key});
            if (!to) return null;
            return (
              <Link
                key={p.key}
                to={to}
                role="menuitemradio"
                aria-checked={p.key === current}
                className="uvm-mi"
                onClick={close}>
                <span className="uvm-glyph">
                  <Icon name={p.icon} />
                </span>
                <span>
                  <span className="uvm-mi__title">{p.label}</span>
                  <span className="uvm-mi__sub">{p.sub}</span>
                </span>
                <Icon name="check" className="uvm-mi__tick" />
              </Link>
            );
          })}
          <div className="uvm-menu__sep" role="separator" />
          {APPS.map((a) => (
            <a
              key={a.key}
              href={appHref[a.key]}
              target="_blank"
              rel="noopener"
              role="menuitem"
              className={clsx('uvm-mi', `uvm-mi--${a.key}`)}
              onClick={close}>
              <span className="uvm-glyph">
                <Icon name={a.icon} />
              </span>
              <span>
                <span className="uvm-mi__title">{a.label}</span>
                <span className="uvm-mi__sub">{a.sub}</span>
              </span>
            </a>
          ))}
        </>
      )}
    </Menu>
  );
}

/** Short code for the language button: EN, ES, SR … and 简 / 繁 for the two Chinese locales. */
function localeCode(locale: string): string {
  if (locale === 'zh-Hans') return '简';
  if (locale === 'zh-Hant') return '繁';
  return locale.split('-')[0].toUpperCase();
}

/**
 * Keeps the top bar on one row in every language: when the items don't fit,
 * first drop the "Docs" pill and Sign In and narrow the search box, then hide the text
 * links, then tighten "Buy now", then the "Install" label, then the Products menu. Measured on the real DOM (no fixed breakpoints), on resize,
 * after web fonts load and when the route changes the product label.
 */
const COLLAPSE_LEVELS = 5;
function useBarCollapse(ref: React.RefObject<HTMLDivElement | null>, deps: unknown[]) {
  useEffect(() => {
    const bar = ref.current;
    if (!bar) return undefined;
    const fit = () => {
      for (let level = 0; level <= COLLAPSE_LEVELS; level += 1) {
        for (let i = 1; i <= COLLAPSE_LEVELS; i += 1) bar.classList.toggle(`is-c${i}`, i <= level);
        // Reading scrollWidth forces layout with the classes just set.
        if (bar.scrollWidth <= bar.clientWidth + 1) break;
      }
      bar.classList.add('is-fitted');
    };
    fit();
    const ro = new ResizeObserver(() => fit());
    ro.observe(bar);
    document.fonts?.ready.then(fit).catch(() => undefined);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

export function LocaleMenu({compact}: {compact?: boolean}) {
  const {i18n} = useDocusaurusContext();
  return (
    <Menu
      align="right"
      popup="dialog"
      className="uvm-lang"
      ariaLabel={translate({id: 'nav.language', message: 'Language'})}
      button={
        <>
          <Icon name="globe" />
          {!compact && <span className="uvm-mono uvm-lang__code">{localeCode(i18n.currentLocale)}</span>}
        </>
      }>
      {(close) => <LocalePicker autoFocus onPick={close} />}
    </Menu>
  );
}

export function ThemeToggle() {
  const {colorMode, setColorMode} = useColorMode();
  const next = colorMode === 'dark' ? 'light' : 'dark';
  return (
    <button
      type="button"
      className="uvm-iconbtn"
      onClick={() => setColorMode(next)}
      title={translate({id: 'nav.theme', message: 'Switch between dark and light mode'})}
      aria-label={translate({id: 'nav.theme', message: 'Switch between dark and light mode'})}>
      <Icon name="sun" className="uvm-theme-sun" />
      <Icon name="moon" className="uvm-theme-moon" />
    </button>
  );
}

export function useTopNav() {
  const {resolve} = useDocResolver();
  return TOP_NAV.map((l) => ({...l, href: resolve(l.to, {areaFallback: l.area})})).filter((l) => l.href);
}

export default function NavbarContent() {
  const mobileSidebar = useNavbarMobileSidebar();
  const nav = useTopNav();
  const area = useCurrentArea();
  const install = useInstallLinks();
  const store = useStoreLinks();
  const {pathname} = useLocation();
  const barRef = useRef<HTMLDivElement>(null);
  useBarCollapse(barRef, [pathname]);

  return (
    <div className="navbar__inner uvm-bar" ref={barRef}>
      <button
        type="button"
        className="uvm-iconbtn uvm-only-mobile"
        aria-label={translate({id: 'nav.openMenu', message: 'Open navigation'})}
        aria-expanded={mobileSidebar.shown}
        onClick={mobileSidebar.toggle}>
        <Icon name="menu" />
      </button>
      <Brand />
      <nav className="uvm-navlinks" aria-label={translate({id: 'nav.primary', message: 'Primary'})}>
        {nav.map((l) => (
          <Link
            key={l.id}
            to={l.href!}
            className={clsx(l.area && area === l.area && 'is-active')}
            aria-current={l.area && area === l.area ? 'true' : undefined}>
            {l.label}
          </Link>
        ))}
      </nav>
      <ProductMenu />
      <div className="uvm-spacer" />
      <Link
        to={install.command}
        className="uvm-navinstall uvm-hide-md"
        title={translate({id: 'nav.installTitle', message: 'Install UAVcast-Pro: the one-line install command'})}
        aria-label={translate({id: 'nav.installTitle', message: 'Install UAVcast-Pro: the one-line install command'})}>
        <Icon name="term" size={14} />
        <span className="uvm-navinstall__label">{translate({id: 'nav.install', message: 'Install'})}</span>
      </Link>
      <SearchBar />
      <LocaleMenu />
      <ThemeToggle />
      <a
        className="uvm-btn uvm-btn--primary uvm-navbuy uvm-hide-md"
        href={store.buy}
        target="_blank"
        rel="noopener"
        title={translate({id: 'nav.buyTitle', message: 'Buy UAVcast-Pro in the UAVmatrix store'})}
        aria-label={translate({id: 'nav.buyTitle', message: 'Buy UAVcast-Pro in the UAVmatrix store'})}>
        <span className="uvm-navbuy__label">{translate({id: 'nav.buyNow', message: 'Buy now'})}</span>
      </a>
      <a className="uvm-navsignin uvm-hide-md" href={store.signIn} target="_blank" rel="noopener">
        {translate({id: 'nav.signIn', message: 'Sign In'})}
      </a>
    </div>
  );
}
