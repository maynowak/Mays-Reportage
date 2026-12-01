import {
  getFeaturedReportage,
  getReportageAlternates,
  listPublishedReportagen,
} from './reportagen';
import { isLegalComplete } from './legal';
import {
  buildArticleJsonLd,
  buildCollectionJsonLd,
  buildWebPageJsonLd,
  buildWebsiteJsonLd,
} from '../lib/structured-data';
import { getMessages } from '../i18n/messages';
import { reportagePath, STATIC_ROUTES } from '../i18n/routes';
import { LOCALES, type Locale } from '../i18n/types';
import {
  SCIENTIFIC_UPDATED_AT,
  scientificEntities,
  scientificKeywords,
  scientificReferences,
} from './scientific';

export interface StaticPageMeta {
  path: string;
  locale: Locale;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  type: 'website' | 'article';
  alternates: Partial<Record<Locale, string>>;
  xDefault?: string;
  priority: string;
  jsonLd?: Record<string, unknown>;
  publishedTime?: string;
  section?: string;
  lastModified?: string;
  noscriptHtml?: string;
  noIndex?: boolean;
}

const STATIC_UPDATED_AT = '2026-11-24';

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function keywordsForLocale(locale: Locale): string[] {
  return [...new Set(scientificKeywords.flatMap((entry) => (locale === 'en' ? entry.en : entry.de)))];
}

function entityNames(locale: Locale, type: 'pathogen' | 'other'): string[] {
  return scientificEntities
    .filter((entity) => (type === 'pathogen' ? entity.type === 'pathogen' : entity.type !== 'pathogen'))
    .map((entity) => (locale === 'en' ? entity.nameEn : entity.nameDe));
}

function citations() {
  return scientificReferences.map((reference) => ({
    id: reference.id,
    title: reference.originalTitle,
    url: reference.url,
    doi: reference.doi,
    datePublished: reference.publicationDate,
    institution: reference.institution,
    type: reference.type,
  }));
}

function buildNoscriptReportage(reportage: import('./types').Reportage, locale: Locale): string {
  const sourceIds = new Set(reportage.sources.map((source) => source.id));
  const further = scientificReferences.filter((reference) => !sourceIds.has(reference.id));
  const labels = {
    sources: locale === 'en' ? 'Sources' : 'Quellen',
    further: locale === 'en' ? 'Further scientific reading' : 'Weiterführende wissenschaftliche Quellen',
    glossary: locale === 'en' ? 'Scientific glossary' : 'Wissenschaftliches Glossar',
    note: locale === 'en' ? 'Medical note' : 'Medizinischer Hinweis',
    open: locale === 'en' ? 'Open original source' : 'Originalquelle öffnen',
    reviewPending: locale === 'en' ? 'Medical review pending' : 'Medizinische Fachprüfung ausstehend',
  };
  const sectionHtml = reportage.sections
    .map(
      (section) =>
        `<section><h2>${escapeHtml(section.title)}</h2>${section.paragraphs
          .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
          .join('')}</section>`,
    )
    .join('');
  const sourceHtml = reportage.sources
    .map(
      (source) =>
        `<li><strong>${escapeHtml(source.id)}</strong> ${escapeHtml(locale === 'en' ? source.labelEn : source.label)} — <a href="${escapeHtml(source.url)}" rel="noreferrer noopener">${labels.open}</a></li>`,
    )
    .join('');
  const furtherHtml = further
    .map(
      (reference) =>
        `<li><strong>${escapeHtml(reference.id)}</strong> ${escapeHtml(reference.originalTitle)} — ${escapeHtml(locale === 'en' ? reference.editorialSummary.en : reference.editorialSummary.de)} <a href="${escapeHtml(reference.url)}" rel="noreferrer noopener">${labels.open}</a>${reference.medicalReviewStatus === 'requires-medical-review' ? ` <em>(${labels.reviewPending})</em>` : ''}</li>`,
    )
    .join('');
  const glossaryHtml = scientificKeywords
    .slice(0, 14)
    .map(
      (entry) =>
        `<dt>${escapeHtml(locale === 'en' ? entry.en[0] : entry.de[0])}</dt><dd>${escapeHtml(locale === 'en' ? entry.en.slice(1).join(', ') : entry.de.slice(1).join(', '))}</dd>`,
    )
    .join('');

  return `<main><h1>${escapeHtml(reportage.title)}</h1><p>${escapeHtml(reportage.seoDescription ?? reportage.teaser)}</p><p>${escapeHtml(reportage.researchDate)}</p>${sectionHtml}<section id="quellen"><h2>${labels.sources}</h2><ol>${sourceHtml}</ol></section><section><h2>${labels.further}</h2><ul>${furtherHtml}</ul></section><section><h2>${labels.glossary}</h2><dl>${glossaryHtml}</dl></section><section><h2>${labels.note}</h2><p>${escapeHtml(reportage.medicalNote)}</p></section></main>`;
}

const OG_WIDTH = 1200;
const OG_HEIGHT = 630;

export { OG_WIDTH, OG_HEIGHT };

function pagesForLocale(locale: Locale): StaticPageMeta[] {
  const messages = getMessages(locale);
  const featured = getFeaturedReportage(locale);
  const published = listPublishedReportagen(locale);
  const genericImage = featured.hero.ogImage;
  const genericAlt = featured.hero.alt;
  const legalNoIndex = !isLegalComplete;

  return [
    {
      path: STATIC_ROUTES.home[locale],
      locale,
      title: messages.seo.home.title,
      description: messages.seo.home.description,
      image: genericImage,
      imageAlt: featured.hero.alt,
      type: 'website',
      alternates: STATIC_ROUTES.home,
      xDefault: '/',
      priority: '1.0',
      lastModified: STATIC_UPDATED_AT,
      jsonLd: buildWebsiteJsonLd({
        name: messages.common.siteName,
        description: messages.seo.home.description,
        path: STATIC_ROUTES.home[locale],
        locale,
      }),
    },
    {
      path: STATIC_ROUTES.archive[locale],
      locale,
      title: messages.seo.archive.title,
      description: messages.seo.archive.description,
      image: genericImage,
      imageAlt: genericAlt,
      type: 'website',
      alternates: STATIC_ROUTES.archive,
      priority: '0.9',
      lastModified: STATIC_UPDATED_AT,
      jsonLd: buildCollectionJsonLd({
        name: messages.archive.title,
        description: messages.seo.archive.description,
        path: STATIC_ROUTES.archive[locale],
        locale,
        items: published.map((reportage) => ({
          name: reportage.title,
          path: reportagePath(locale, reportage.slug),
        })),
      }),
    },
    ...published.map((reportage) => {
      const seoTitle = reportage.seoTitle ?? reportage.title;
      const seoDescription = reportage.seoDescription ?? reportage.teaser;
      return {
        path: reportagePath(locale, reportage.slug),
        locale,
        title: `${seoTitle} — Mays-Reportagen`,
        description: seoDescription,
        image: reportage.hero.ogImage,
        imageAlt: reportage.hero.alt,
        type: 'article' as const,
        alternates: getReportageAlternates(reportage.id),
        priority: '0.9',
        lastModified: SCIENTIFIC_UPDATED_AT,
        noscriptHtml: buildNoscriptReportage(reportage, locale),
        jsonLd: buildArticleJsonLd({
          title: reportage.title,
          description: seoDescription,
          path: reportagePath(locale, reportage.slug),
          image: reportage.hero.ogImage,
          publishedAt: reportage.publishedAt,
          dateModified: SCIENTIFIC_UPDATED_AT,
          section: reportage.tags[0] ?? 'Reportage',
          locale,
          keywords: keywordsForLocale(locale),
          about: entityNames(locale, 'pathogen'),
          mentions: entityNames(locale, 'other'),
          citations: citations(),
        }),
        publishedTime: reportage.publishedAt,
        section: reportage.tags[0] ?? 'Reportage',
      };
    }),
    {
      path: STATIC_ROUTES.about[locale],
      locale,
      title: messages.seo.about.title,
      description: messages.seo.about.description,
      image: genericImage,
      imageAlt: genericAlt,
      type: 'website',
      alternates: STATIC_ROUTES.about,
      priority: '0.5',
      lastModified: STATIC_UPDATED_AT,
      jsonLd: buildWebPageJsonLd({
        name: messages.seo.about.title,
        description: messages.seo.about.description,
        path: STATIC_ROUTES.about[locale],
        locale,
      }),
    },
    {
      path: STATIC_ROUTES.imprint[locale],
      locale,
      title: messages.seo.imprint.title,
      description: messages.seo.imprint.description,
      image: genericImage,
      imageAlt: genericAlt,
      type: 'website',
      alternates: STATIC_ROUTES.imprint,
      priority: '0.2',
      lastModified: STATIC_UPDATED_AT,
      noIndex: legalNoIndex,
      jsonLd: buildWebPageJsonLd({
        name: messages.seo.imprint.title,
        description: messages.seo.imprint.description,
        path: STATIC_ROUTES.imprint[locale],
        locale,
      }),
    },
    {
      path: STATIC_ROUTES.privacy[locale],
      locale,
      title: messages.seo.privacy.title,
      description: messages.seo.privacy.description,
      image: genericImage,
      imageAlt: genericAlt,
      type: 'website',
      alternates: STATIC_ROUTES.privacy,
      priority: '0.2',
      lastModified: STATIC_UPDATED_AT,
      noIndex: legalNoIndex,
      jsonLd: buildWebPageJsonLd({
        name: messages.seo.privacy.title,
        description: messages.seo.privacy.description,
        path: STATIC_ROUTES.privacy[locale],
        locale,
      }),
    },
    {
      path: STATIC_ROUTES.credits[locale],
      locale,
      title: messages.seo.credits.title,
      description: messages.seo.credits.description,
      image: genericImage,
      imageAlt: genericAlt,
      type: 'website',
      alternates: STATIC_ROUTES.credits,
      priority: '0.3',
      lastModified: STATIC_UPDATED_AT,
      jsonLd: buildWebPageJsonLd({
        name: messages.seo.credits.title,
        description: messages.seo.credits.description,
        path: STATIC_ROUTES.credits[locale],
        locale,
      }),
    },
  ];
}

export function buildStaticPages(): StaticPageMeta[] {
  return LOCALES.flatMap((locale) => pagesForLocale(locale));
}
