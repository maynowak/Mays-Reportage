import { SITE_URL } from '../content/site';
import type { Locale } from '../i18n/types';

export function buildArticleJsonLd(input: {
  title: string;
  description: string;
  path: string;
  image: string;
  publishedAt: string;
  section: string;
  locale: Locale;
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: input.title,
    description: input.description,
    url: new URL(input.path, SITE_URL).href,
    image: [new URL(input.image, SITE_URL).href],
    datePublished: input.publishedAt,
    dateModified: input.publishedAt,
    articleSection: input.section,
    inLanguage: input.locale,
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
