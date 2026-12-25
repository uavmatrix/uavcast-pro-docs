import React, {useEffect, useRef, useState} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {translate} from '@docusaurus/Translate';
import Icon from '@site/src/components/Icon';
import {track} from '@site/src/analytics';
import {useImage} from '@site/src/hooks/useImage';
import {localeMatches, useLocales} from '@site/src/hooks/useLocales';

/** Small country flag. A picture, because Windows shows flag emoji as two letters. */
function Flag({code}: {code: string}) {
  return <img className="uvm-langs__flag" src={useImage(`/img/flags/${code}.svg`)} alt="" width={21} height={14} loading="lazy" decoding="async" />;
}

/**
 * Searchable, scrolling list of languages. Used in the top bar menu and in the
 * phone drawer. Arrow keys move through the list, Enter in the search field
 * opens the first match.
 */
export default function LocalePicker({onPick, autoFocus = false, className}: {onPick?: () => void; autoFocus?: boolean; className?: string}) {
  const locales = useLocales();
  const current = locales.find((l) => l.current)!;
  const [query, setQuery] = useState('');
  const root = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const shown = locales.filter((l) => localeMatches(l, query));

  // Show the current language in the middle of the list, without scrolling the page.
  useEffect(() => {
    const box = list.current;
    const item = box?.querySelector<HTMLElement>('[aria-current="true"]');
    if (box && item) box.scrollTop = item.offsetTop - (box.clientHeight - item.offsetHeight) / 2;
    if (autoFocus) input.current?.focus({preventScroll: true});
  }, [autoFocus]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const links = [...(list.current?.querySelectorAll<HTMLAnchorElement>('a') ?? [])];
    const i = links.indexOf(document.activeElement as HTMLAnchorElement);
    if (e.key === 'Enter' && document.activeElement === input.current) {
      e.preventDefault();
      if (query.trim()) links[0]?.click();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      links[Math.min(i + 1, links.length - 1)]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (i <= 0) input.current?.focus();
      else links[i - 1].focus();
    }
  };

  const searchLabel = translate({id: 'nav.languageSearch', message: 'Search languages'});
  return (
    <div className={clsx('uvm-langs', className)} ref={root} onKeyDown={onKeyDown}>
      <div className="uvm-langs__search">
        <Icon name="search" size={14} />
        <input
          ref={input}
          type="text"
          value={query}
          placeholder={searchLabel}
          aria-label={searchLabel}
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          onChange={(e) => {
            setQuery(e.target.value);
            if (list.current) list.current.scrollTop = 0;
          }}
        />
      </div>
      <ul className="uvm-langs__list" ref={list} aria-label={translate({id: 'nav.language', message: 'Language'})}>
        {shown.map((l) => (
          <li key={l.locale}>
            {l.published ? (
              <Link
                to={l.href}
                hrefLang={l.htmlLang}
                aria-current={l.current || undefined}
                className="uvm-langs__item"
                onClick={() => {
                  if (!l.current) track('docs_locale_switch', {from: current.locale, to: l.locale}, {beacon: true});
                  onPick?.();
                }}
                autoAddBaseUrl={false}>
                <Flag code={l.flag} />
                <bdi lang={l.htmlLang}>{l.label}</bdi>
                {l.name !== l.label && (
                  <span className="uvm-langs__name" lang="en">
                    {l.name}
                  </span>
                )}
                <Icon name="check" size={14} className="uvm-langs__tick" />
              </Link>
            ) : (
              <span className="uvm-langs__item is-disabled">
                <Flag code={l.flag} />
                <bdi lang={l.htmlLang}>{l.label}</bdi>
                <span className="uvm-langs__name">{translate({id: 'nav.languageSoon', message: 'Soon'})}</span>
              </span>
            )}
          </li>
        ))}
      </ul>
      {/* Always in the page, so screen readers announce it when it fills. */}
      <p className="uvm-langs__none" role="status">
        {shown.length === 0 && translate({id: 'nav.languageNone', message: 'No language found'})}
      </p>
    </div>
  );
}
