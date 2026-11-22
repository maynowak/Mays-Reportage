import type { Locale } from './types';

/**
 * Explicit route table. Every public URL maps to exactly one locale and one
 * editorial route – there is deliberately no automatic slug translation.
 */
export type StaticRouteKey =
  | 'home'
  | 'archive'
  | 'about'
  | 'imprint'
  | 'privacy'
  | 'credits';

export const STATIC_ROUTES: Record<StaticRouteKey, Record<Locale, string>> = {
  home: { de: '/', en: '/en' },
  archive: { de: '/reportagen', en: '/en/reportages' },
  about: { de: '/ueber-uns', en: '/en/about' },
  imprint: { de: '/impressum', en: '/en/imprint' },
  privacy: { de: '/datenschutz', en: '/en/privacy' },
  credits: { de: '/bildnachweis', en: '/en/image-credits' },
};

export const REPORTAGE_SEGMENT: Record<Locale, string> = {
  de: '/reportagen',
  en: '/en/reportages',
};

export function localeFromPathname(pathname: string): Locale {
  return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'de';
}

export function staticPath(key: StaticRouteKey, locale: Locale): string {
  return STATIC_ROUTES[key][locale];
}

export function reportagePath(locale: Locale, slug: string): string {
  return `${REPORTAGE_SEGMENT[locale]}/${slug}`;
}

export function isReportagePath(pathname: string): boolean {
  return (
    /^\/reportagen\/[^/]+$/.test(pathname) ||
    /^\/en\/reportages\/[^/]+$/.test(pathname)
  );
}
