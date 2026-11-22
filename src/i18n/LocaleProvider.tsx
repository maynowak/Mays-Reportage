import { useEffect, useMemo, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { alternatePathFor } from './alternate';
import { LocaleContext, type LocaleContextValue } from './locale-context';
import { messages } from './messages';
import { localeFromPathname, reportagePath, staticPath } from './routes';

export function LocaleProvider({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const locale = localeFromPathname(pathname);

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      messages: messages[locale],
      staticPath: (key) => staticPath(key, locale),
      reportagePath: (slug) => reportagePath(locale, slug),
      alternatePath: (target) => alternatePathFor(pathname, target),
    }),
    [locale, pathname],
  );

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.setAttribute('xml:lang', locale);
  }, [locale]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}
