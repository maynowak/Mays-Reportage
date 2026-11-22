import type { Messages } from './messages/types';
import type { Locale } from './types';

export function formatReadingTime(
  locale: Locale,
  messages: Messages,
  value: string,
): string {
  return locale === 'en'
    ? `${value} ${messages.common.readingTime}`
    : `${messages.common.readingTime} ${value}`;
}

export function formatTemplate(template: string, values: Record<string, string | number>): string {
  return Object.entries(values).reduce(
    (result, [key, value]) => result.replaceAll(`{${key}}`, String(value)),
    template,
  );
}
