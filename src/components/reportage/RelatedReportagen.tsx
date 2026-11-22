import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { getOtherReportagen, listUpcoming } from '../../content/reportagen';
import { useLocale } from '../../i18n/locale-context';
import { HeroPicture } from '../hero/CinematicHero';

export function RelatedReportagen({ slug }: { slug: string }) {
  const { locale, messages, reportagePath } = useLocale();
  const others = getOtherReportagen(locale, slug);
  const upcoming = listUpcoming(locale);

  return (
    <section className="related" aria-labelledby="related-title">
      <div className="container">
        <p className="section-kicker">{messages.reportage.relatedKicker}</p>
        <h2 id="related-title">{messages.reportage.relatedTitle}</h2>

        <div className="related__grid">
          {others.map((reportage) => (
            <Link
              key={reportage.slug}
              className="related__card related__card--published"
              to={reportagePath(reportage.slug)}
            >
              <HeroPicture hero={reportage.hero} className="related__image" />
              <div className="related__body">
                <span className="badge badge--live">{messages.reportage.relatedPublished}</span>
                <h3>{reportage.title}</h3>
                <p>{reportage.teaser}</p>
                <span className="related__link">{messages.reportage.relatedRead}</span>
              </div>
            </Link>
          ))}

          {upcoming.map((item) => (
            <article
              key={item.id}
              className="related__card related__card--upcoming"
              style={{ '--accent': item.accent } as CSSProperties}
            >
              <div className="related__upcoming-art" aria-hidden="true">
                <span />
              </div>
              <div className="related__body">
                <span className="badge">{messages.reportage.relatedUpcoming}</span>
                <p className="related__topic">{item.topic}</p>
                <h3>{item.title}</h3>
                <p>{item.teaser}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
