import { createContext, useContext } from 'react';
import type { Locale } from './types';
import type { Messages } from './messages/types';
import { messages } from './messages';
import { staticPath, type StaticRouteKey } from './routes';

export interface LocaleContextValue {
  locale: Locale;
  messages: Messages;
  staticPath: (key: StaticRouteKey) => string;
  reportagePath: (slug: string) => string;
  alternatePath: (locale: Locale) => string;
}

export function defaultLocaleValue(locale: Locale): LocaleContextValue {
  return {
    locale,
    messages: messages[locale],
    staticPath: (key) => staticPath(key, locale),
    reportagePath: (slug) => `${locale === 'de' ? '/reportagen' : '/en/reportages'}/${slug}`,
    alternatePath: (target) => staticPath('home', target),
  };
}

export const LocaleContext = createContext<LocaleContextValue>(defaultLocaleValue('de'));

export function useLocale(): LocaleContextValue {
  return useContext(LocaleContext);
}
