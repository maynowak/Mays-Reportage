import { useParams } from 'react-router-dom';
import { NeonButton } from '../components/ui/NeonButton';
import { IconArrow } from '../components/ui/icons';
import { ReadingProgress } from '../components/layout/ReadingProgress';
import { ArticleSection } from '../components/reportage/ArticleBlocks';
import { ArticleToc } from '../components/reportage/ArticleToc';
import { RelatedReportagen } from '../components/reportage/RelatedReportagen';
import { ReportageHero } from '../components/reportage/ReportageHero';
import { getReportage, getReportageAlternates } from '../content/reportagen';
import type { Reportage } from '../content/types';
import {
  SCIENTIFIC_UPDATED_AT,
  scientificEntities,
  scientificKeywords,
  scientificReferences,
} from '../content/scientific';
import { getStory } from '../content/stories';
import { useLocale } from '../i18n/locale-context';
import { StoryReader } from '../story/StoryReader';
import { buildArticleJsonLd, useSeo } from '../lib/seo';
import { NotFoundPage } from './NotFoundPage';

export function ReportagePage() {
  const { slug } = useParams();
  const { locale } = useLocale();
  const reportage = getReportage(locale, slug);

  if (!reportage) {
    return <NotFoundPage />;
  }

  return <ReportageArticle reportage={reportage} />;
}

function ReportageArticle({ reportage }: { reportage: Reportage }) {
  const { locale, messages, staticPath, reportagePath } = useLocale();
  const story = getStory(locale, reportage.slug);
  const canonicalPath = reportagePath(reportage.slug);
  const seoTitle = reportage.seoTitle ?? reportage.title;
  const seoDescription = reportage.seoDescription ?? reportage.teaser;
  const keywords = [
    ...new Set(
      scientificKeywords.flatMap((entry) => (locale === 'en' ? entry.en : entry.de)),
    ),
  ];
  const about = scientificEntities
    .filter((entity) => entity.type === 'pathogen')
    .map((entity) => (locale === 'en' ? entity.nameEn : entity.nameDe));
  const mentions = scientificEntities
    .filter((entity) => entity.type !== 'pathogen')
    .map((entity) => (locale === 'en' ? entity.nameEn : entity.nameDe));

  useSeo({
    title: `${seoTitle} — Mays-Reportagen`,
    description: seoDescription,
    canonicalPath,
    locale,
    alternates: getReportageAlternates(reportage.id),
    image: reportage.hero.ogImage,
    imageAlt: reportage.hero.alt,
    type: 'article',
    preloadImage: reportage.hero.src,
    preloadSrcSet: reportage.hero.srcSet,
    jsonLd: buildArticleJsonLd({
      title: reportage.title,
      description: seoDescription,
      path: canonicalPath,
      image: reportage.hero.ogImage,
      publishedAt: reportage.publishedAt,
      dateModified: SCIENTIFIC_UPDATED_AT,
      section: reportage.tags[0] ?? 'Reportage',
      locale,
      keywords,
      about,
      mentions,
      citations: scientificReferences.map((reference) => ({
        id: reference.id,
        title: reference.originalTitle,
        url: reference.url,
        doi: reference.doi,
        datePublished: reference.publicationDate,
        institution: reference.institution,
        type: reference.type,
      })),
    }),
  });

  return (
    <div id="seitenanfang">
      <ReadingProgress />
      <ReportageHero reportage={reportage} />

      {story ? (
        <StoryReader story={story} researchDate={reportage.researchDate} />
      ) : (
        <div className="container article-layout">
          <ArticleToc sections={reportage.sections} />

          <article className="article-body" aria-label={messages.reportage.articleAria}>
            {reportage.sections.map((section) => (
              <ArticleSection key={section.id} section={section} />
            ))}

            <aside className="medical-note" id="hinweis" aria-labelledby="medical-note-title">
              <span className="medical-note__icon" aria-hidden="true">
                +
              </span>
              <div>
                <h2 id="medical-note-title">{messages.reportage.medicalNoteTitle}</h2>
                <p>{reportage.medicalNote}</p>
              </div>
            </aside>

            <footer className="article-footer">
              <p>
                {messages.reportage.articleFooterResearch.replace(
                  '{date}',
                  reportage.researchDate,
                )}{' '}
                {messages.reportage.articleFooterText}
              </p>
              <NeonButton variant="ghost" to={staticPath('archive')}>
                {messages.common.allReportages}
                <IconArrow className="btn__icon" />
              </NeonButton>
            </footer>
          </article>
        </div>
      )}

      <RelatedReportagen slug={reportage.slug} />
    </div>
  );
}
