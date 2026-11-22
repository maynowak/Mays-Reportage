export type Locale = 'de' | 'en';

export const LOCALES: readonly Locale[] = ['de', 'en'] as const;

export const DEFAULT_LOCALE: Locale = 'de';

export function isLocale(value: string | undefined): value is Locale {
  return value === 'de' || value === 'en';
}

export function otherLocale(locale: Locale): Locale {
  return locale === 'de' ? 'en' : 'de';
}
