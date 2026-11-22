import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { CinematicHero, HeroPicture } from '../components/hero/CinematicHero';
import { ScienceBand } from '../components/science/ScienceBand';
import { NeonButton } from '../components/ui/NeonButton';
import { IconArrow } from '../components/ui/icons';
import {
  getFeaturedReportage,
  listPublishedReportagen,
  listUpcoming,
} from '../content/reportagen';
import { formatReadingTime } from '../i18n/format';
import { useLocale } from '../i18n/locale-context';
import { STATIC_ROUTES } from '../i18n/routes';
import { useSeo } from '../lib/seo';
import { buildWebsiteJsonLd } from '../lib/structured-data';

export function HomePage() {
  const { locale, messages, staticPath, reportagePath } = useLocale();
  const featured = getFeaturedReportage(locale);
  const published = listPublishedReportagen(locale);
  const upcoming = listUpcoming(locale);
  const storyPath = reportagePath(featured.slug);

  useSeo({
    title: messages.seo.home.title,
    description: messages.seo.home.description,
    canonicalPath: staticPath('home'),
    locale,
    alternates: STATIC_ROUTES.home,
    image: featured.hero.ogImage,
    imageAlt: featured.hero.alt,
    preloadImage: '/media/phagen/phagen-hero-1280.webp',
    preloadSrcSet: featured.hero.srcSet,
    jsonLd: buildWebsiteJsonLd({
      name: messages.common.siteName,
      description: messages.seo.home.description,
      path: staticPath('home'),
      locale,
    }),
  });

  return (
    <div id="seitenanfang">
      <CinematicHero reportage={featured} flushBottom />
      <ScienceBand variant="transition" />

      <section className="facts" aria-label={messages.home.factsAria}>
        <div className="container facts__grid">
          {featured.facts.map((fact) => (
            <div className="fact" key={fact.label}>
              <span className="fact__value">{fact.value}</span>
              <span className="fact__label">{fact.label}</span>
              {fact.note && <span className="fact__note">{fact.note}</span>}
            </div>
          ))}
        </div>
        <p className="container facts__source">{messages.home.factsSource}</p>
      </section>

      <section className="positioning" aria-labelledby="positioning-title" id="magazin">
        <div className="container positioning__grid">
          <div className="positioning__copy">
            <p className="section-kicker">{messages.home.positioningKicker}</p>
            <h2 id="positioning-title">
              {messages.home.positioningTitleLead} <br />
              {messages.home.positioningTitleAccent}
            </h2>
            <p>{messages.home.positioningText}</p>
            <div className="positioning__actions">
              <Link className="text-link" to={staticPath('archive')}>
                {messages.home.allReportages}
                <IconArrow className="text-link__icon" />
              </Link>
              <Link className="text-link" to={staticPath('about')}>
                {messages.home.howWeWork}
                <IconArrow className="text-link__icon" />
              </Link>
            </div>
          </div>

          <ul className="trust-list">
            <li>
              <strong>{messages.home.trustIndependenceTitle}</strong>
              <span>{messages.home.trustIndependenceText}</span>
            </li>
            <li>
              <strong>{messages.home.trustSourcesTitle}</strong>
              <span>{messages.home.trustSourcesText}</span>
            </li>
            <li>
              <strong>{messages.home.trustTransparencyTitle}</strong>
              <span>{messages.home.trustTransparencyText}</span>
            </li>
          </ul>
        </div>
      </section>

      <section className="explainer" id="wie-es-funktioniert">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="section-kicker">{messages.home.explainerKicker}</p>
              <h2>{messages.home.explainerTitle}</h2>
            </div>
            <Link className="text-link" to={storyPath}>
              {messages.home.allBackground}
              <IconArrow className="text-link__icon" />
            </Link>
          </div>

          <div className="explainer__grid">
            {messages.home.explainers.map((item, index) => (
              <Link
                key={item.title}
                className="explainer__card"
                to={`${storyPath}#${item.target}`}
                style={{ '--delay': `${index * 70}ms` } as CSSProperties}
              >
                <span className="explainer__index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <span className="explainer__more" aria-hidden="true">
                  {messages.home.more}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="reportagen" id="reportagen">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="section-kicker">{messages.home.archiveKicker}</p>
              <h2>{messages.home.archiveTitle}</h2>
            </div>
            <div className="section-head__aside">
              <p className="section-head__note">{messages.home.archiveNote}</p>
              <Link className="text-link" to={staticPath('archive')}>
                {messages.home.archiveOpen}
                <IconArrow className="text-link__icon" />
              </Link>
            </div>
          </div>

          {published.map((reportage) => {
            const path = reportagePath(reportage.slug);
            return (
              <Link
                key={reportage.slug}
                className="featured-card"
                to={path}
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
                    {messages.home.readTitleStory}
                    <IconArrow className="featured-card__icon" />
                  </span>
                </div>
              </Link>
            );
          })}

          <div className="upcoming">
            <h3 className="upcoming__title">{messages.home.inPreparation}</h3>
            <div className="upcoming__grid">
              {upcoming.map((item) => (
                <article
                  key={item.id}
                  className="upcoming-card"
                  style={{ '--accent': item.accent } as CSSProperties}
                >
                  <span className="badge">{messages.home.planned}</span>
                  <p className="upcoming-card__topic">{item.topic}</p>
                  <h4>{item.title}</h4>
                  <p>{item.teaser}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="trust-band" aria-labelledby="trust-band-title">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="section-kicker">{messages.home.trustKicker}</p>
              <h2 id="trust-band-title">{messages.home.trustTitle}</h2>
            </div>
            <p className="section-head__note">{messages.home.trustNote}</p>
          </div>

          <div className="trust-band__grid">
            <Link className="trust-card" to={`${storyPath}#quellen`}>
              <span className="trust-card__label">{messages.home.trustSourceLabel}</span>
              <strong>{featured.researchDate}</strong>
              <span>
                {featured.sources.length} {messages.home.trustSourceText}
              </span>
            </Link>
            <Link className="trust-card" to={`${storyPath}#forschung`}>
              <span className="trust-card__label">{messages.home.trustResearchLabel}</span>
              <strong>{messages.home.trustResearchStrong}</strong>
              <span>{messages.home.trustResearchText}</span>
            </Link>
            <Link className="trust-card" to={staticPath('credits')}>
              <span className="trust-card__label">{messages.home.trustImageLabel}</span>
              <strong>{messages.home.trustImageStrong}</strong>
              <span>{messages.home.trustImageText}</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="closing-cta">
        <div className="container closing-cta__inner">
          <p className="section-kicker">{messages.home.closingKicker}</p>
          <h2>
            {messages.home.closingTitleLead} <br />
            {messages.home.closingTitleAccent}
          </h2>
          <p>{messages.home.closingText}</p>
          <div className="closing-cta__actions">
            <NeonButton to={storyPath}>
              {messages.home.readTitleStory}
              <IconArrow className="btn__icon" />
            </NeonButton>
            <NeonButton variant="ghost" to={staticPath('about')}>
              {messages.home.howWeWork}
            </NeonButton>
          </div>
        </div>
      </section>
    </div>
  );
}
