import { Link } from 'react-router-dom';
import { NeonButton } from '../components/ui/NeonButton';
import { IconArrow } from '../components/ui/icons';
import { getFeaturedReportage } from '../content/reportagen';
import { useLocale } from '../i18n/locale-context';
import { STATIC_ROUTES } from '../i18n/routes';
import { useSeo } from '../lib/seo';
import { buildWebPageJsonLd } from '../lib/structured-data';

export function AboutPage() {
  const { locale, messages, staticPath, reportagePath } = useLocale();
  const featured = getFeaturedReportage(locale);

  useSeo({
    title: messages.seo.about.title,
    description: messages.seo.about.description,
    canonicalPath: staticPath('about'),
    locale,
    alternates: STATIC_ROUTES.about,
    image: '/media/phagen/og-phagen.jpg',
    imageAlt: messages.common.siteName,
    jsonLd: buildWebPageJsonLd({
      name: messages.seo.about.title,
      description: messages.seo.about.description,
      path: staticPath('about'),
      locale,
    }),
  });

  return (
    <div className="page">
      <header className="page-hero">
        <div className="container page-hero__inner">
          <p className="section-kicker">{messages.about.kicker}</p>
          <h1>
            {messages.about.titleLead}{' '}
            <span className="text-gradient">{messages.about.titleAccent}</span>
          </h1>
          <p>{messages.about.intro}</p>
        </div>
      </header>

      <section className="about-section">
        <div className="container about-section__grid">
          <div>
            <p className="section-kicker">{messages.about.whyKicker}</p>
            <h2>{messages.about.whyTitle}</h2>
          </div>
          <div>
            {messages.about.whyParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="about-section">
        <div className="container">
          <p className="section-kicker">{messages.about.workKicker}</p>
          <h2>{messages.about.workTitle}</h2>
          <div className="principles">
            {messages.about.principles.map((principle, index) => (
              <article className="principle" key={principle.title}>
                <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <h3>{principle.title}</h3>
                <p>{principle.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-section">
        <div className="container about-note" id="hinweis">
          <p className="section-kicker">{messages.about.transparencyKicker}</p>
          <h2>{messages.about.transparencyTitle}</h2>
          <p>{messages.about.transparencyText}</p>
          <p className="about-note__fine">{messages.about.transparencyFine}</p>
        </div>
      </section>

      <section className="about-cta">
        <div className="container about-cta__inner">
          <div>
            <p className="section-kicker">{messages.about.ctaKicker}</p>
            <h2>{messages.about.ctaTitle}</h2>
          </div>
          <NeonButton to={reportagePath(featured.slug)} className="btn--hero">
            {messages.about.ctaButton}
            <IconArrow className="btn__icon" />
          </NeonButton>
        </div>
      </section>

      <p className="container page-back">
        <Link to={staticPath('home')} className="inline-link">
          {messages.about.back}
        </Link>
      </p>
    </div>
  );
}
