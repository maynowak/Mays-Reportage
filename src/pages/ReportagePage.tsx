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

  useSeo({
    title: `${reportage.title} — Mays-Reportagen`,
    description: reportage.teaser,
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
      description: reportage.teaser,
      path: canonicalPath,
      image: reportage.hero.ogImage,
      publishedAt: reportage.publishedAt,
      section: reportage.tags[0] ?? 'Reportage',
      locale,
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
