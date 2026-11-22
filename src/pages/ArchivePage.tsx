import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { HeroPicture } from '../components/hero/CinematicHero';
import { IconArrow } from '../components/ui/icons';
import { listPublishedReportagen, listUpcoming } from '../content/reportagen';
import { formatReadingTime } from '../i18n/format';
import { useLocale } from '../i18n/locale-context';
import { STATIC_ROUTES } from '../i18n/routes';
import { useSeo } from '../lib/seo';
import { buildCollectionJsonLd } from '../lib/structured-data';

export function ArchivePage() {
  const { locale, messages, staticPath, reportagePath } = useLocale();
  const published = listPublishedReportagen(locale);
  const upcoming = listUpcoming(locale);
  const archivePath = staticPath('archive');

  useSeo({
    title: messages.seo.archive.title,
    description: messages.seo.archive.description,
    canonicalPath: archivePath,
    locale,
    alternates: STATIC_ROUTES.archive,
    image: '/media/phagen/og-phagen.jpg',
    imageAlt: messages.common.siteName,
    jsonLd: buildCollectionJsonLd({
      name: messages.archive.title,
      description: messages.seo.archive.description,
      path: archivePath,
      locale,
      items: published.map((reportage) => ({
        name: reportage.title,
        path: reportagePath(reportage.slug),
      })),
    }),
  });

  const countHeading =
    published.length === 1
      ? messages.archive.headingSingular
      : messages.archive.headingPlural.replace('{count}', String(published.length));

  return (
    <div className="page archive-page">
      <header className="page-hero">
        <div className="container page-hero__inner">
          <p className="section-kicker">{messages.archive.kicker}</p>
          <h1>{messages.archive.title}</h1>
          <p>{messages.archive.intro}</p>
        </div>
      </header>

      <section className="reportagen" aria-labelledby="archiv-titel">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="section-kicker">{messages.archive.archiveKicker}</p>
              <h2 id="archiv-titel">{countHeading}</h2>
            </div>
            <p className="section-head__note">{messages.archive.note}</p>
          </div>

          {published.map((reportage) => (
            <Link
              key={reportage.slug}
              className="featured-card"
              to={reportagePath(reportage.slug)}
              style={
                {
                  '--accent': reportage.accent.primary,
                  '--accent-2': reportage.accent.secondary,
                } as CSSProperties
              }
            >
              <div className="featured-card__media">
                <HeroPicture hero={reportage.hero} className="featured-card__image" />
                <span className="badge badge--live">{messages.common.titleStory}</span>
              </div>
              <div className="featured-card__body">
                <p className="featured-card__eyebrow">{reportage.eyebrow}</p>
                <h3>{reportage.title}</h3>
                <p>{reportage.teaser}</p>
                <ul className="featured-card__meta">
                  <li>{reportage.researchDate}</li>
                  <li>{formatReadingTime(locale, messages, reportage.readingTime)}</li>
                  <li>
                    {reportage.sources.length} {messages.common.sources}
                  </li>
                </ul>
                <span className="featured-card__cta">
                  {messages.archive.readReportage}
                  <IconArrow className="featured-card__icon" />
                </span>
              </div>
            </Link>
          ))}

          <div className="upcoming">
            <h3 className="upcoming__title">{messages.archive.inPreparation}</h3>
            <div className="upcoming__grid">
              {upcoming.map((item) => (
                <article
                  key={item.id}
                  className="upcoming-card"
                  style={{ '--accent': item.accent } as CSSProperties}
                >
                  <span className="badge">{messages.archive.planned}</span>
                  <p className="upcoming-card__topic">{item.topic}</p>
                  <h4>{item.title}</h4>
                  <p>{item.teaser}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
