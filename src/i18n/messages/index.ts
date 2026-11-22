import type { Locale } from '../types';
import type { Messages } from './types';
import { de } from './de';
import { en } from './en';

export const messages: Record<Locale, Messages> = { de, en };

export function getMessages(locale: Locale): Messages {
  return messages[locale];
}

export type { Messages } from './types';
