import { SITE_URL } from '../content/site';
import type { Locale } from '../i18n/types';

export interface CitationInput {
  id: string;
  title: string;
  url: string;
  doi?: string;
  datePublished?: string;
  institution?: string;
  type: 'study' | 'systematic-review' | 'guideline' | 'reportage' | 'documentary' | 'patient-information' | 'institutional-publication' | 'regulatory-document';
}

export function buildArticleJsonLd(input: {
  title: string;
  description: string;
  path: string;
  image: string;
  publishedAt: string;
  dateModified?: string;
  section: string;
  locale: Locale;
  keywords?: string[];
  about?: string[];
  mentions?: string[];
  citations?: CitationInput[];
}): Record<string, unknown> {
  const url = new URL(input.path, SITE_URL).href;
  const scholarlyTypes = new Set(['study', 'systematic-review']);
  return {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: input.title,
    description: input.description,
    url,
    image: [new URL(input.image, SITE_URL).href],
    datePublished: input.publishedAt,
    dateModified: input.dateModified ?? input.publishedAt,
    articleSection: input.section,
    inLanguage: input.locale,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    isAccessibleForFree: true,
    ...(input.keywords?.length ? { keywords: input.keywords.join(', ') } : {}),
    ...(input.about?.length
      ? { about: input.about.map((name) => ({ '@type': 'DefinedTerm', name })) }
      : {}),
    ...(input.mentions?.length
      ? { mentions: input.mentions.map((name) => ({ '@type': 'Thing', name })) }
      : {}),
    ...(input.citations?.length
      ? {
          citation: input.citations.map((citation) => ({
            '@type': scholarlyTypes.has(citation.type) ? 'ScholarlyArticle' : 'CreativeWork',
            name: citation.title,
            url: citation.url,
            ...(citation.doi ? { identifier: `https://doi.org/${citation.doi}` } : {}),
            ...(citation.datePublished ? { datePublished: citation.datePublished } : {}),
            ...(citation.institution
              ? { publisher: { '@type': 'Organization', name: citation.institution } }
              : {}),
          })),
        }
      : {}),
    publisher: {
      '@type': 'Organization',
      name: 'Mays-Reportagen',
    },
  };
}

export function buildWebsiteJsonLd(input: {
  name: string;
  description: string;
  path?: string;
  locale: Locale;
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: input.name,
    description: input.description,
    url: new URL(input.path ?? '/', SITE_URL).href,
    inLanguage: input.locale,
  };
}

export function buildWebPageJsonLd(input: {
  name: string;
  description: string;
  path: string;
  locale: Locale;
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: input.name,
    description: input.description,
    url: new URL(input.path, SITE_URL).href,
    inLanguage: input.locale,
    isPartOf: {
      '@type': 'WebSite',
      name: 'Mays-Reportagen',
      url: new URL('/', SITE_URL).href,
    },
  };
}

export function buildCollectionJsonLd(input: {
  name: string;
  description: string;
  path: string;
  locale: Locale;
  items: { name: string; path: string }[];
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: input.name,
    description: input.description,
    url: new URL(input.path, SITE_URL).href,
    inLanguage: input.locale,
    hasPart: input.items.map((item) => ({
      '@type': 'Article',
      name: item.name,
      url: new URL(item.path, SITE_URL).href,
    })),
  };
}
