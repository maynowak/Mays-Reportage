import { phagenEntry } from './bakteriophagen';
import { reportagePath } from '../i18n/routes';
import type { Locale } from '../i18n/types';
import { LOCALES } from '../i18n/types';
import type { Reportage, ReportageEntry, UpcomingReportage } from './types';
import { buildReportage } from './types';

/** Single editorial registry. A reportage exists once, with both translations. */
export const reportageRegistry: ReportageEntry[] = [phagenEntry];

export const upcomingReportagen: UpcomingReportage[] = [
  {
    id: 'resistance',
    accent: '#c2412d',
    translations: {
      de: {
        title: 'Resistenz ohne Grenzen',
        topic: 'Antibiotikaresistenzen',
        teaser:
          'Wie Erreger gegen unsere stärksten Medikamente immun werden – und welche Wege aus der Krise führen.',
      },
      en: {
        title: 'Resistance without borders',
        topic: 'Antibiotic resistance',
        teaser:
          'How pathogens become immune to our strongest medicines – and which paths lead out of the crisis.',
      },
    },
  },
  {
    id: 'microbiome',
    accent: '#6d5bd0',
    translations: {
      de: {
        title: 'Die unsichtbare Fabrik',
        topic: 'Mikrobiom',
        teaser:
          'Was die Gemeinschaft aus Bakterien, Viren und Pilzen in und auf uns wirklich leistet.',
      },
      en: {
        title: 'The invisible factory',
        topic: 'Microbiome',
        teaser:
          'What the community of bacteria, viruses and fungi in and on us actually achieves.',
      },
    },
  },
  {
    id: 'one-health',
    accent: '#008b84',
    translations: {
      de: {
        title: 'Ein Gesundheitswesen, das rechnet',
        topic: 'One Health',
        teaser:
          'Warum menschliche Gesundheit ohne Tier- und Umweltgesundheit nicht zu haben ist.',
      },
      en: {
        title: 'A health system that does the maths',
        topic: 'One Health',
        teaser:
          'Why human health is impossible without animal and environmental health.',
      },
    },
  },
];

function publishedContent(entry: ReportageEntry, locale: Locale) {
  const translation = entry.translations[locale];
  return translation.status === 'published' ? translation.content : undefined;
}

export function listPublishedReportagen(locale: Locale): Reportage[] {
  return reportageRegistry
    .flatMap((entry) => {
      const content = publishedContent(entry, locale);
      return content ? [buildReportage(entry, locale, content)] : [];
    })
    .sort((a, b) => b.priority - a.priority || a.slug.localeCompare(b.slug));
}

export function getFeaturedReportage(locale: Locale): Reportage {
  const [featured] = listPublishedReportagen(locale);
  if (!featured) throw new Error(`Keine veröffentlichte Reportage für ${locale} vorhanden.`);
  return featured;
}

export function getReportage(locale: Locale, slug: string | undefined): Reportage | undefined {
  if (!slug) return undefined;
  for (const entry of reportageRegistry) {
    const content = publishedContent(entry, locale);
    if (content?.slug === slug) return buildReportage(entry, locale, content);
  }
  return undefined;
}

export function getOtherReportagen(locale: Locale, slug: string): Reportage[] {
  return listPublishedReportagen(locale).filter((reportage) => reportage.slug !== slug);
}

export function getReportageEntry(id: string): ReportageEntry | undefined {
  return reportageRegistry.find((entry) => entry.id === id);
}

export function getTranslationStatus(id: string, locale: Locale) {
  return getReportageEntry(id)?.translations[locale].status ?? 'missing';
}

export function getReportageAlternates(id: string): Partial<Record<Locale, string>> {
  const entry = getReportageEntry(id);
  if (!entry) return {};
  const alternates: Partial<Record<Locale, string>> = {};
  for (const locale of LOCALES) {
    const content = publishedContent(entry, locale);
    if (content) alternates[locale] = reportagePath(locale, content.slug);
  }
  return alternates;
}

export function findReportageEntryBySlug(locale: Locale, slug: string): ReportageEntry | undefined {
  return reportageRegistry.find((entry) => {
    const content = publishedContent(entry, locale);
    return content?.slug === slug;
  });
}

export interface UpcomingView {
  id: string;
  accent: string;
  title: string;
  topic: string;
  teaser: string;
}

export function listUpcoming(locale: Locale): UpcomingView[] {
  return upcomingReportagen.map((item) => ({
    id: item.id,
    accent: item.accent,
    ...item.translations[locale],
  }));
}
