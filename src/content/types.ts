import type { Locale } from '../i18n/types';

export type { Locale };

export interface Source {
  id: string;
  /** German bibliographic description; original titles may remain unchanged. */
  label: string;
  /** English description of the same central source. */
  labelEn: string;
  url: string;
}

export function sourceLabel(source: Source, locale: Locale): string {
  return locale === 'en' ? source.labelEn : source.label;
}

export interface Stat {
  value: string;
  label: string;
  note?: string;
}

export type Block =
  | { kind: 'callout'; tone: 'fact' | 'warning' | 'info'; title: string; text: string; source?: string }
  | { kind: 'steps'; title: string; items: { title: string; text: string }[] }
  | { kind: 'stats'; items: Stat[] }
  | { kind: 'table'; caption: string; head: string[]; rows: string[][] }
  | { kind: 'quote'; text: string; attribution: string }
  | { kind: 'list'; title: string; items: string[] }
  | { kind: 'entries'; title: string; items: { id: string; title: string; text: string; source?: string }[] }
  | { kind: 'sources'; items: Source[] };

export interface Section {
  id: string;
  kicker: string;
  title: string;
  paragraphs: string[];
  blocks: Block[];
}

/** Language-independent image data. Alt text and captions are localized. */
export interface HeroMedia {
  src: string;
  srcSet: string;
  sizes: string;
  width: number;
  height: number;
  ogImage: string;
}

export interface HeroImage extends HeroMedia {
  alt: string;
  caption?: string;
}

export interface Accent {
  primary: string;
  secondary: string;
  warm: string;
}

/** All visible editorial text of one reportage in one language. */
export interface ReportageContent {
  slug: string;
  title: string;
  /** Search/social title; the visible H1 remains `title`. */
  seoTitle?: string;
  /** Search/social description; falls back to `teaser` when absent. */
  seoDescription?: string;
  eyebrow: string;
  headlineLead: string;
  headlineAccent: string;
  subheadline: string;
  teaser: string;
  readingTime: string;
  researchDate: string;
  tags: string[];
  heroAlt: string;
  heroCaption?: string;
  facts: Stat[];
  sections: Section[];
  medicalNote: string;
}

export type ReportageTranslation =
  | { status: 'published'; content: ReportageContent }
  | { status: 'draft'; content: ReportageContent }
  | { status: 'missing' };

/**
 * A reportage exists once. Its language-independent data (sources, priority,
 * images, accent) is shared; translations live next to each other and expose
 * their own publication status.
 */
export interface ReportageEntry {
  id: string;
  priority: number;
  publishedAt: string;
  accent: Accent;
  hero: HeroMedia;
  sources: Source[];
  translations: Record<Locale, ReportageTranslation>;
}

/** Runtime view used by pages and components for one locale. */
export interface Reportage extends ReportageContent {
  id: string;
  locale: Locale;
  priority: number;
  publishedAt: string;
  accent: Accent;
  hero: HeroImage;
  sources: Source[];
}

export interface UpcomingReportage {
  id: string;
  accent: string;
  translations: Record<Locale, { title: string; topic: string; teaser: string }>;
}

export function buildReportage(
  entry: ReportageEntry,
  locale: Locale,
  content: ReportageContent,
): Reportage {
  return {
    ...content,
    id: entry.id,
    locale,
    priority: entry.priority,
    publishedAt: entry.publishedAt,
    accent: entry.accent,
    hero: {
      ...entry.hero,
      alt: content.heroAlt,
      caption: content.heroCaption,
    },
    sources: entry.sources,
  };
}
