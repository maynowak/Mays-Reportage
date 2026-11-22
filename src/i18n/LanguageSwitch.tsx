import { Link, useLocation } from 'react-router-dom';
import { useLocale } from './locale-context';
import type { Locale } from './types';

const FLAGS: Record<Locale, string> = {
  de: '🇩🇪',
  en: '🇬🇧',
};

export function LanguageSwitch({ className = '' }: { className?: string }) {
  const { locale, messages, alternatePath } = useLocale();
  const { hash } = useLocation();

  const entries: Array<{ locale: Locale; code: string; label: string }> = [
    { locale: 'de', code: 'DE', label: messages.common.german },
    { locale: 'en', code: 'EN', label: messages.common.english },
  ];

  return (
    <nav
      className={`lang-switch${className ? ` ${className}` : ''}`}
      aria-label={messages.common.languageSwitch}
    >
      {entries.map((entry, index) => {
        const current = entry.locale === locale;
        return (
          <span className="lang-switch__item" key={entry.locale}>
            {index > 0 && (
              <span className="lang-switch__sep" aria-hidden="true">
                |
              </span>
            )}
            <Link
              to={`${alternatePath(entry.locale)}${hash}`}
              hrefLang={entry.locale}
              lang={entry.locale}
              className={`lang-switch__link${current ? ' is-current' : ''}`}
              aria-current={current ? 'page' : undefined}
              aria-label={`${entry.code} – ${entry.label}`}
              title={entry.label}
            >
              <span className="lang-switch__flag" aria-hidden="true">
                {FLAGS[entry.locale]}
              </span>
              <span>{entry.code}</span>
            </Link>
          </span>
        );
      })}
    </nav>
  );
}
