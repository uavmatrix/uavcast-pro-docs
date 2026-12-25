import React from 'react';
import Link from '@docusaurus/Link';
import {translate} from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useNavbarMobileSidebar} from '@docusaurus/theme-common/internal';
import Icon from '@site/src/components/Icon';
import LocalePicker from '@site/src/components/LocalePicker';
import {AREAS, AREA_HOME} from '@site/src/data/navigation';
import {useDocResolver} from '@site/src/hooks/useDocResolver';
import {useTopNav} from '@site/src/theme/Navbar/Content';
import {InstallCommandBox, useInstallLinks} from '@site/src/components/InstallCommand';
import {BuyButton, PlansLink, useStoreLinks} from '@site/src/components/BuyLicense';

export default function NavbarMobilePrimaryMenu() {
  const mobileSidebar = useNavbarMobileSidebar();
  const {resolve} = useDocResolver();
  const nav = useTopNav();
  const {siteConfig} = useDocusaurusContext();
  const close = () => mobileSidebar.toggle();
  const install = useInstallLinks();
  const store = useStoreLinks();
  const areas = AREAS.map((a) => ({...a, href: resolve(AREA_HOME[a.key], {areaFallback: a.key})})).filter((a) => a.href);
  return (
    <div className="uvm-drawer">
      <div className="uvm-drawer__label">{translate({id: 'drawer.areas', message: 'Documentation'})}</div>
      <ul className="menu__list">
        {areas.map((a) => (
          <li key={a.key} className="menu__list-item">
            <Link className={`menu__link uvm-drawer__area uvm-area--${a.key}`} to={a.href!} onClick={close}>
              <span className="uvm-dot" />
              {a.label}
            </Link>
          </li>
        ))}
        {nav
          .filter((l) => !l.area)
          .map((l) => (
            <li key={l.id} className="menu__list-item">
              <Link className="menu__link uvm-drawer__area" to={l.href!} onClick={close}>
                <Icon name="history" size={14} />
                {l.label}
              </Link>
            </li>
          ))}
      </ul>
      <div className="uvm-drawer__label">{translate({id: 'drawer.install', message: 'Install UAVcast-Pro'})}</div>
      <div className="uvm-drawer__install">
        <InstallCommandBox compact />
        <Link className="menu__link uvm-drawer__area" to={install.command} onClick={close}>
          <Icon name="term" size={14} />
          {translate({id: 'drawer.installGuide', message: 'Installation guide'})}
        </Link>
      </div>
      <div className="uvm-drawer__label">{translate({id: 'drawer.buy', message: 'License'})}</div>
      <div className="uvm-drawer__buy">
        <BuyButton />
        <PlansLink />
      </div>
      <div className="uvm-drawer__label">{translate({id: 'nav.language', message: 'Language'})}</div>
      <LocalePicker className="uvm-drawer__langs" />
      <a className="uvm-btn uvm-btn--outline uvm-drawer__cta" href={store.mavcraft} target="_blank" rel="noopener">
        <Icon name="desktop" size={14} />
        {translate({id: 'drawer.mavcraft', message: 'Get MavCraft GCS, free'})}
        <Icon name="ext" size={13} />
      </a>
      <a className="uvm-btn uvm-btn--outline uvm-drawer__cta" href={siteConfig.customFields?.fleetManagerUrl as string} target="_blank" rel="noopener">
        {translate({id: 'nav.openFleet', message: 'Open Fleet Manager'})}
        <Icon name="ext" size={13} />
      </a>
    </div>
  );
}
