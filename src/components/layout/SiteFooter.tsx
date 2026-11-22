import { Link } from 'react-router-dom';
import { getFeaturedReportage } from '../../content/reportagen';
import { useLocale } from '../../i18n/locale-context';
import { Logo } from './Logo';

export function SiteFooter() {
  const { messages, locale, staticPath, reportagePath } = useLocale();
  const featured = getFeaturedReportage(locale);
  const storyPath = reportagePath(featured.slug);

  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <Logo compact />
          <p>{messages.footer.description}</p>
        </div>

        <nav className="site-footer__column" aria-label={messages.footer.magazine}>
          <h2>{messages.footer.magazine}</h2>
          <Link to={staticPath('home')}>{messages.footer.home}</Link>
          <Link to={staticPath('archive')}>{messages.footer.allReportages}</Link>
          <Link to={staticPath('about')}>{messages.footer.about}</Link>
        </nav>

        <nav className="site-footer__column" aria-label={messages.footer.titleStory}>
          <h2>{messages.footer.titleStory}</h2>
          <Link to={storyPath}>{messages.footer.bacteriophages}</Link>
          <Link to={`${storyPath}#forschung`}>{messages.footer.research}</Link>
          <Link to={`${storyPath}#quellen`}>{messages.footer.sources}</Link>
        </nav>

        <nav className="site-footer__column" aria-label={messages.footer.transparency}>
          <h2>{messages.footer.transparency}</h2>
          <Link to={staticPath('credits')}>{messages.footer.imageCredits}</Link>
          <Link to={`${staticPath('about')}#hinweis`}>{messages.footer.medicalNote}</Link>
          <a href="https://github.com/maynowak/Mays-Reportage" target="_blank" rel="noreferrer noopener">
            {messages.footer.sourceCode}
          </a>
          <a
            href="https://github.com/maynowak/Mays-Reportage/blob/main/LICENSE"
            target="_blank"
            rel="noreferrer noopener"
          >
            {messages.footer.license}
          </a>
        </nav>

        <nav className="site-footer__column" aria-label={messages.footer.legal}>
          <h2>{messages.footer.legal}</h2>
          <Link to={staticPath('imprint')}>{messages.footer.imprint}</Link>
          <Link to={staticPath('privacy')}>{messages.footer.privacy}</Link>
        </nav>
      </div>

      <div className="container site-footer__bottom">
        <span>© 2026 Mays-Reportagen</span>
        <span>{messages.footer.tagline}</span>
        <span>{messages.footer.disclaimer}</span>
      </div>
    </footer>
  );
}
