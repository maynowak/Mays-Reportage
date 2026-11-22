import { Link } from 'react-router-dom';
import { getFeaturedReportage } from '../content/reportagen';
import { useLocale } from '../i18n/locale-context';
import { useSeo } from '../lib/seo';

export function NotFoundPage() {
  const { locale, messages, staticPath, reportagePath } = useLocale();
  const featured = getFeaturedReportage(locale);

  useSeo({
    title: messages.seo.notFound.title,
    description: messages.seo.notFound.description,
    canonicalPath: `${staticPath('home') === '/' ? '' : staticPath('home')}/404`,
    locale,
    image: '/media/phagen/og-phagen.jpg',
    imageAlt: messages.common.siteName,
    noIndex: true,
  });

  return (
    <div className="page not-found">
      <div className="container not-found__inner">
        <p className="section-kicker">{messages.notFound.kicker}</p>
        <h1>{messages.notFound.title}</h1>
        <p>{messages.notFound.text}</p>
        <div className="not-found__actions">
          <Link className="btn btn--primary" to={staticPath('home')}>
            {messages.notFound.home}
          </Link>
          <Link className="btn btn--ghost" to={reportagePath(featured.slug)}>
            {messages.notFound.read}
          </Link>
        </div>
      </div>
    </div>
  );
}
