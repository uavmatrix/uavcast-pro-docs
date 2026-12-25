import React, {useState} from 'react';
import clsx from 'clsx';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {useImage} from '@site/src/hooks/useImage';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Translate, {translate} from '@docusaurus/Translate';
import Layout from '@theme/Layout';
import {openSearch} from '@site/src/theme/SearchBar';
import Icon from '@site/src/components/Icon';
import {GoalArt} from '@site/src/components/Home/Illustrations';
import {AREA_BY_KEY, AREA_HOME} from '@site/src/data/navigation';
import {FEATURES, GOALS, POPULAR, PRODUCT_LINKS, RECENT, START_HERE, SUGGESTED_QUERIES, TROUBLESHOOTING} from '@site/src/data/home';
import {useDocResolver} from '@site/src/hooks/useDocResolver';
import {InstallHero} from '@site/src/components/InstallCommand';
import {useStoreLinks} from '@site/src/components/BuyLicense';
import {MAVCRAFT_REPO} from '@site/src/data/store';

function useResolved<T extends {to: readonly string[]}>(items: T[]) {
  const {resolve} = useDocResolver();
  return items.map((i) => ({...i, href: resolve(i.to, {homeOk: false})})).filter((i): i is T & {href: string} => !!i.href);
}

function SearchKbd() {
  return <kbd className="uvm-searchbtn__kbd">⌘K</kbd>;
}

type CardLink = {key: string; label: string; href: string; external?: boolean};

function CardLinks({links}: {links: CardLink[]}) {
  return (
    <ul className="uvm-hcard__links">
      {links.map((l) => (
        <li key={l.key}>
          {l.external ? (
            <a href={l.href} target="_blank" rel="noopener">
              {l.label}
              <Icon name="ext" size={12} />
            </a>
          ) : (
            <Link to={l.href}>
              {l.label}
              <Icon name="arrow" size={13} />
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}

/**
 * Start page hero, built like the UAVmatrix Store landing (uavmatrix.com): centred
 * headline on a grid with an orange glow, then one card per app. The MavCraft card
 * is always dark, as on the Store, and links out because MavCraft has no docs here yet.
 */
function Hero() {
  const {siteConfig} = useDocusaurusContext();
  const version = siteConfig.customFields?.uavcastVersion as string;
  const {resolve} = useDocResolver();
  const store = useStoreLinks();
  const uavcast = resolve(['/uavcast-pro/'], {areaFallback: 'uavcast-pro'});
  const fleet = resolve(['/fleet-manager/'], {areaFallback: 'fleet-manager'});
  const img = {
    uavcast: useImage('/img/home/uavcast-pro.webp'),
    mavcraft: useImage('/img/home/mavcraft.webp'),
    fleet: useImage('/img/home/fleet-manager.webp'),
  };
  const uavcastLinks: CardLink[] = [
    ...useResolved(PRODUCT_LINKS.uavcast.slice(0, 2)).map((l) => ({key: l.id, label: l.label, href: l.href})),
    {key: 'buy', label: translate({id: 'buy.license', message: 'Buy a license'}), href: store.buy, external: true},
  ];
  const fleetLinks: CardLink[] = useResolved(PRODUCT_LINKS.fleet.slice(0, 3)).map((l) => ({key: l.id, label: l.label, href: l.href}));
  const mavcraftLinks: CardLink[] = [
    {key: 'download', label: translate({id: 'home.mavcraft.download', message: 'Download for Windows, macOS and Linux'}), href: store.mavcraft, external: true},
    {key: 'compare', label: translate({id: 'home.mavcraft.compare', message: 'Compare with Mission Planner'}), href: store.mavcraftCompare, external: true},
    {key: 'source', label: translate({id: 'home.mavcraft.source', message: 'Source code on GitHub'}), href: MAVCRAFT_REPO, external: true},
  ];
  return (
    <section className="uvm-hero">
      <div className="uvm-wrap uvm-hero__inner">
        <div className="uvm-hero__chip">
          <span className="uvm-hero__chipdot" />
          <Translate id="home.chip" values={{version}}>
            {'UAVmatrix Docs · UAVcast-Pro {version} · MavCraft GCS · Fleet Manager'}
          </Translate>
        </div>
        <h1 className="uvm-hero__title">
          <Translate id="home.titleLine1">Set up, fly and manage.</Translate>{' '}
          <span className="uvm-hero__accent">
            <Translate id="home.titleLine2">Find the answer fast.</Translate>
          </span>
        </h1>
        <p className="uvm-hero__sub">
          <Translate id="home.subApps">
            Guides and reference for every UAVmatrix app, from first boot to a fleet streaming live video and telemetry over 4G/5G.
          </Translate>
        </p>
        <button type="button" className="uvm-bigsearch" onClick={() => openSearch()}>
          <Icon name="search" size={18} />
          <span className="uvm-bigsearch__ph">
            <Translate id="home.searchPlaceholder">Search guides, settings and error messages</Translate>
          </span>
          <SearchKbd />
        </button>
        <div className="uvm-chips">
          <span>
            <Translate id="home.popular">Popular:</Translate>
          </span>
          {SUGGESTED_QUERIES.slice(0, 4).map((s) => (
            <button key={s.q} type="button" className="uvm-chip" onClick={() => openSearch(s.q)}>
              {s.label}
            </button>
          ))}
        </div>

        <div className="uvm-hcards">
          <article className="uvm-hcard">
            <div className="uvm-hcard__top">
              <span className="uvm-hcard__kicker">
                <Translate id="home.uavcast.kicker">On the drone</Translate>
              </span>
              <span className="uvm-hcard__pill">v{version}</span>
            </div>
            <h2 className="uvm-hcard__title">{uavcast ? <Link to={uavcast}>UAVcast-Pro</Link> : 'UAVcast-Pro'}</h2>
            <p className="uvm-hcard__body">
              <Translate id="home.uavcast.short">4G/5G link, two live cameras and MAVLink telemetry from a Raspberry Pi or Jetson on the drone.</Translate>
            </p>
            <img className="uvm-hcard__img" src={img.uavcast} alt={translate({id: 'home.uavcast.imgAlt', message: 'UAVcast-Pro flight map with two live cameras'})} width={960} height={631} loading="eager" decoding="async" />
            <CardLinks links={uavcastLinks} />
          </article>

          <article className="uvm-hcard uvm-hcard--mavcraft">
            <div className="uvm-hcard__top">
              <span className="uvm-hcard__kicker">
                <Translate id="home.mavcraft.kicker">On your computer</Translate>
              </span>
              <span className="uvm-hcard__pill uvm-hcard__pill--free">
                <Translate id="home.mavcraft.free">Free · open source</Translate>
              </span>
            </div>
            <h2 className="uvm-hcard__title">
              <a href={store.mavcraft} target="_blank" rel="noopener">
                Mav<span className="uvm-hcard__craft">Craft</span> GCS
              </a>
              <span className="uvm-hcard__tag">
                <Translate id="home.mavcraft.alpha">Alpha</Translate>
              </span>
            </h2>
            <p className="uvm-hcard__body">
              <Translate id="home.mavcraft.short">A modern ground station for ArduPilot and PX4 drones. Connects straight to UAVcast-Pro, with no VPN to set up.</Translate>
            </p>
            <img className="uvm-hcard__img" src={img.mavcraft} alt={translate({id: 'home.mavcraft.imgAlt', message: 'MavCraft GCS connected to UAVcast-Pro'})} width={960} height={600} loading="eager" decoding="async" />
            <CardLinks links={mavcraftLinks} />
          </article>

          <article className="uvm-hcard">
            <div className="uvm-hcard__top">
              <span className="uvm-hcard__kicker">
                <Translate id="home.fleet.kicker">In the browser</Translate>
              </span>
            </div>
            <h2 className="uvm-hcard__title">{fleet ? <Link to={fleet}>Fleet Manager</Link> : 'Fleet Manager'}</h2>
            <p className="uvm-hcard__body">
              <Translate id="home.fleet.short">Drones, ground stations and people in one organization, with every flight on a live map.</Translate>
            </p>
            <img className="uvm-hcard__img" src={img.fleet} alt={translate({id: 'home.fleet.imgAlt', message: 'Fleet Manager live map'})} width={960} height={516} loading="lazy" decoding="async" />
            <CardLinks links={fleetLinks} />
          </article>
        </div>

        <div className="uvm-hero__install">
          <InstallHero />
        </div>
      </div>
    </section>
  );
}

function SectionHead({kicker, title, link}: {kicker: string; title?: string; link?: {href?: string; label: string}}) {
  return (
    <div className="uvm-sechead">
      <div>
        <h2 className={clsx('uvm-sechead__k', !title && 'uvm-sechead__k--only')}>{kicker}</h2>
        {title && <p className="uvm-sechead__t">{title}</p>}
      </div>
      {link?.href && (
        <Link to={link.href} className="uvm-sechead__a">
          {link.label} <Icon name="arrow" size={13} />
        </Link>
      )}
    </div>
  );
}

function Goals() {
  const {resolve} = useDocResolver();
  return (
    <section className="uvm-section">
      <div className="uvm-wrap">
        <SectionHead
          kicker={translate({id: 'home.goals.kicker', message: 'Start with your goal'})}
          title={translate({id: 'home.goals.title', message: 'Pick the path that matches what you’re doing'})}
        />
        <div className="uvm-goals">
          {GOALS.map((g) => {
            const links = g.links.map((l) => ({...l, href: resolve(l.to, {homeOk: false})})).filter((l) => l.href).slice(0, 4);
            const main = links[0]?.href ?? resolve(AREA_HOME[g.area], {areaFallback: g.area});
            return (
              <div key={g.key} className={clsx('uvm-goal', `uvm-area--${g.area}`)}>
                <div className="uvm-goal__art">
                  <GoalArt kind={g.key} />
                  <span className="uvm-goal__tag">{g.tag}</span>
                </div>
                <div className="uvm-goal__body">
                  <h3 className="uvm-goal__title">
                    {main ? (
                      <Link to={main} className="uvm-stretch">
                        {g.title}
                      </Link>
                    ) : (
                      g.title
                    )}
                  </h3>
                  <p>{g.body}</p>
                </div>
                {links.length > 0 && (
                  <ul className="uvm-goal__links">
                    {links.map((l) => (
                      <li key={l.id}>
                        <Link to={l.href!}>
                          {l.label}
                          <Icon name="arrow" size={13} />
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** UAVcast-Pro feature shortcuts (the product cards themselves are in the hero). */
function Features() {
  const features = useResolved(FEATURES);
  if (features.length === 0) return null;
  return (
    <section className="uvm-section">
      <div className="uvm-wrap">
        <SectionHead
          kicker={translate({id: 'home.features.kicker', message: 'UAVcast-Pro'})}
          title={translate({id: 'home.features.title', message: 'Browse by feature'})}
        />
        <div className="uvm-features">
          {features.map((f) => (
            <Link key={f.id} to={f.href} className="uvm-feature">
              <span className="uvm-feature__ico">
                <Icon name={f.icon} />
              </span>
              <span className="uvm-feature__t">{f.label}</span>
              <span className="uvm-feature__d">{f.desc}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function StartHere() {
  const store = useStoreLinks();
  const cards = useResolved(START_HERE);
  if (!cards.length) return null;
  return (
    <section className="uvm-section">
      <div className="uvm-wrap">
        <SectionHead
          kicker={translate({id: 'home.start.kicker', message: 'Start here'})}
          title={translate({id: 'home.start.title', message: 'New to UAVcast-Pro?'})}
        />
        <div className="uvm-paths">
          {cards.map((c) => (
            <div key={c.key} className={clsx('uvm-pathwrap', c.key === 'license' && 'uvm-pathwrap--buy')}>
            <Link to={c.href} className="uvm-path">
              <div className="uvm-path__meta">
                <Icon name={c.icon} size={13} />
                {c.meta}
              </div>
              <div className="uvm-path__ttl">
                {c.title} <Icon name="arrow" size={14} />
              </div>
              <p>{c.desc}</p>
              {c.steps && (
                <ol>
                  {c.steps.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
              )}
              {c.bullets && (
                <ul>
                  {c.bullets.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              )}
            </Link>
            {c.key === 'license' && (
              <a href={store.buy} className="uvm-path__buy" target="_blank" rel="noopener">
                <Icon name="key" size={13} />
                {translate({id: 'buy.license', message: 'Buy a license'})}
                <Icon name="ext" size={12} />
              </a>
            )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Popular() {
  const all = useResolved(POPULAR);
  const [tab, setTab] = useState<'all' | 'uavcast' | 'fleet'>('all');
  const {resolve} = useDocResolver();
  const guides = resolve(['/guides/'], {areaFallback: 'guides'});
  const items = all
    .filter((p) => (tab === 'all' ? true : tab === 'fleet' ? p.area === 'fleet-manager' : p.area !== 'fleet-manager'))
    .slice(0, 6);
  if (!all.length) return null;
  return (
    <div className="uvm-popular">
      <div className="uvm-sechead uvm-sechead--row">
        <h2 className="uvm-sechead__k uvm-sechead__k--only">
          <Translate id="home.popular.kicker">Popular articles</Translate>
        </h2>
        <div className="uvm-seg" role="group" aria-label={translate({id: 'home.popular.filter', message: 'Filter articles'})}>
          {(
            [
              ['all', translate({id: 'home.popular.all', message: 'All'})],
              ['uavcast', 'UAVcast-Pro'],
              ['fleet', 'Fleet Manager'],
            ] as const
          ).map(([k, label]) => (
            <button key={k} type="button" aria-pressed={tab === k} onClick={() => setTab(k)}>
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="uvm-glist">
        {items.map((p) => (
          <Link key={p.id} to={p.href} className="uvm-grow">
            <div>
              <div className="uvm-grow__t">{p.label}</div>
              <div className="uvm-grow__d">{p.desc}</div>
            </div>
            <span className={clsx('uvm-tag', `uvm-area--${p.area}`)}>
              <span className="uvm-dot" />
              {AREA_BY_KEY[p.area].label}
            </span>
          </Link>
        ))}
      </div>
      {guides && (
        <Link to={guides} className="uvm-more">
          <Translate id="home.popular.allGuides">All guides</Translate> <Icon name="arrow" size={13} />
        </Link>
      )}
    </div>
  );
}

function Troubleshooting() {
  const items = useResolved(TROUBLESHOOTING).slice(0, 6);
  const {resolve} = useDocResolver();
  const hub = resolve(['/troubleshooting/'], {areaFallback: 'troubleshooting'});
  const logs = resolve(['/troubleshooting/logs/', '/troubleshooting/collect-logs/'], {homeOk: false});
  if (!items.length) return null;
  return (
    <aside className="uvm-trouble uvm-area--troubleshooting">
      <div className="uvm-trouble__head">
        <span className="uvm-trouble__ico">
          <Icon name="life" />
        </span>
        <h2>
          <Translate id="home.trouble.title">Something’s not working?</Translate>
        </h2>
        {hub && (
          <Link to={hub} className="uvm-sechead__a">
            <Translate id="home.trouble.all">All fixes</Translate> <Icon name="arrow" size={13} />
          </Link>
        )}
      </div>
      <ul>
        {items.map((t) => (
          <li key={t.id}>
            <Link to={t.href}>
              <span>{t.label}</span>
              <Icon name="right" size={14} />
            </Link>
          </li>
        ))}
      </ul>
      <div className="uvm-trouble__foot">
        <Icon name="download" size={14} />
        <span>
          <Translate
            id="home.trouble.foot"
            values={{
              path: <b>{translate({id: 'home.trouble.path', message: 'Application › Logging', description: 'Menu path in the UAVcast-Pro web app; use the app’s own translated labels'})}</b>,
            }}>
            {'Contacting support? Attach the log archive from {path} in UAVcast-Pro.'}
          </Translate>{' '}
          {logs && (
            <Link to={logs}>
              <Translate id="home.trouble.how">How</Translate>
            </Link>
          )}
        </span>
      </div>
    </aside>
  );
}

function CopyValue({value}: {value: string}) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="uvm-copyval"
      onClick={() => {
        void navigator.clipboard?.writeText(value).then(() => {
          setDone(true);
          setTimeout(() => setDone(false), 1600);
        });
      }}
      aria-label={translate({id: 'home.copy', message: 'Copy {value}'}, {value})}>
      <span className="uvm-mono">{value}</span>
      <Icon name={done ? 'check' : 'copy'} size={13} />
    </button>
  );
}

function Support() {
  const {siteConfig} = useDocusaurusContext();
  const email = siteConfig.customFields?.supportEmail as string;
  const discord = siteConfig.customFields?.discordUrl as string;
  const {resolve} = useDocResolver();
  const fmSupport = resolve(['/fleet-manager/support/'], {homeOk: false});
  return (
    <section className="uvm-section">
      <div className="uvm-wrap">
        <div className="uvm-support">
          <div className="uvm-support__intro">
            <div className="uvm-label uvm-support__k">
              <Translate id="home.support.kicker">Contact support</Translate>
            </div>
            <h2>
              <Translate id="home.support.title">Still stuck? Talk to the people who build it.</Translate>
            </h2>
            <p>
              <Translate id="home.support.body">Support is handled by the UAVcast-Pro developers. Include your UAVcast-Pro version and the log archive, and we can usually answer in one reply.</Translate>
            </p>
          </div>
          <div className="uvm-support__ch">
            <div className="uvm-channel">
              <Icon name="mail" />
              <div className="uvm-channel__t">
                <Translate id="home.support.email">Email</Translate>
              </div>
              <p>
                <Translate id="home.support.emailBody">License, installation and flight issues. Attach your logfiles.</Translate>
              </p>
              <CopyValue value={email} />
            </div>
            <div className="uvm-channel">
              <Icon name="chat" />
              <div className="uvm-channel__t">
                <Translate id="home.support.discord">Discord community</Translate>
              </div>
              <p>
                <Translate id="home.support.discordBody">Ask other pilots, share setups and get release news first.</Translate>
              </p>
              <a className="uvm-channel__a" href={discord} target="_blank" rel="noopener">
                <Translate id="home.support.join">Join the server</Translate> <Icon name="ext" size={13} />
              </a>
            </div>
            <div className="uvm-channel">
              <Icon name="map" />
              <div className="uvm-channel__t">
                <Translate id="home.support.fm">In Fleet Manager</Translate>
              </div>
              <p>
                <Translate id="home.support.fmBody">Owners and admins get help from FleetBot and support tickets inside the app.</Translate>
              </p>
              {fmSupport ? (
                <Link className="uvm-channel__a" to={fmSupport}>
                  <Translate id="home.support.fmLink">Fleet Manager support</Translate> <Icon name="arrow" size={13} />
                </Link>
              ) : (
                <a className="uvm-channel__a" href={siteConfig.customFields?.fleetManagerUrl as string} target="_blank" rel="noopener">
                  fleet-manager.uavmatrix.com <Icon name="ext" size={13} />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Recent() {
  const {resolve} = useDocResolver();
  const {i18n} = useDocusaurusContext();
  const changelog = resolve(['/uavcast-pro/changelog/', '/reference/changelog/', '/changelog/'], {homeOk: false});
  const fmt = new Intl.DateTimeFormat(i18n.localeConfigs[i18n.currentLocale]?.htmlLang ?? 'en', {day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC'});
  return (
    <section className="uvm-section">
      <div className="uvm-wrap">
        <SectionHead
          kicker={translate({id: 'home.recent.kicker', message: 'Recent changes'})}
          link={{href: changelog, label: translate({id: 'home.recent.all', message: 'Full changelog'})}}
        />
        <ol className="uvm-recent">
          {RECENT.map((r) => (
            <li key={r.date + r.label}>
              <time dateTime={r.date}>{fmt.format(new Date(`${r.date}T00:00:00Z`))}</time>
              <span className={clsx('uvm-recent__v', r.label === 'Fleet Manager' ? 'uvm-area--fleet-manager' : 'uvm-area--uavcast-pro')}>
                <span className="uvm-dot" />
                {r.label === 'Fleet Manager' ? 'Fleet Manager' : `UAVcast-Pro ${r.label}`}
              </span>
              <p>{r.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function JsonLd() {
  const {siteConfig, i18n} = useDocusaurusContext();
  const logo = `${siteConfig.url}${useBaseUrl('/img/logo.webp')}`;
  const home = `${siteConfig.url}${useBaseUrl('/')}`;
  const data = [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': 'https://uavmatrix.com/#organization',
      name: 'UAVmatrix',
      url: 'https://uavmatrix.com',
      logo,
      sameAs: ['https://github.com/uavmatrix', siteConfig.customFields?.discordUrl],
      contactPoint: {'@type': 'ContactPoint', email: siteConfig.customFields?.supportEmail, contactType: 'customer support'},
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${home}#website`,
      name: 'UAVmatrix Docs',
      url: home,
      inLanguage: i18n.localeConfigs[i18n.currentLocale]?.htmlLang,
      publisher: {'@id': 'https://uavmatrix.com/#organization'},
      potentialAction: {
        '@type': 'SearchAction',
        target: {'@type': 'EntryPoint', urlTemplate: `${home}search/?q={search_term_string}`},
        'query-input': 'required name=search_term_string',
      },
    },
  ];
  return (
    <Head>
      <script type="application/ld+json">{JSON.stringify(data)}</script>
    </Head>
  );
}

export default function Home() {
  const title = translate({id: 'home.metaTitleApps', message: 'UAVmatrix Docs: UAVcast-Pro, MavCraft GCS and Fleet Manager documentation'});
  const description = translate({
    id: 'home.metaDescription',
    message:
      'Install UAVcast-Pro, stream drone video and MAVLink telemetry over 4G/LTE to Mission Planner or QGroundControl, and manage your fleet with UAVmatrix Fleet Manager.',
  });
  return (
    <Layout description={description} wrapperClassName="uvm-home">
      <Head>
        <title>{title}</title>
        <meta property="og:title" content={title} />
      </Head>
      <JsonLd />
      <main>
        <Hero />
        <Goals />
        <Features />
        <StartHere />
        <section className="uvm-section">
          <div className="uvm-wrap uvm-split">
            <Popular />
            <Troubleshooting />
          </div>
        </section>
        <Support />
        <Recent />
      </main>
    </Layout>
  );
}
