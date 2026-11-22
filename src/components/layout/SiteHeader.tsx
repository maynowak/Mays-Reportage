import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { getFeaturedReportage } from '../../content/reportagen';
import { LanguageSwitch } from '../../i18n/LanguageSwitch';
import { useLocale } from '../../i18n/locale-context';
import { isReportagePath } from '../../i18n/routes';
import { Logo } from './Logo';

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { messages, locale, staticPath, reportagePath } = useLocale();
  const featured = getFeaturedReportage(locale);

  const navigation = [
    { label: messages.header.nav.home, to: staticPath('home') },
    { label: messages.header.nav.archive, to: staticPath('archive') },
    {
      label: messages.header.nav.research,
      to: `${reportagePath(featured.slug)}#forschung`,
    },
    { label: messages.header.nav.about, to: staticPath('about') },
  ];

  const overHero =
    location.pathname === '/' ||
    location.pathname === '/en' ||
    isReportagePath(location.pathname);

  const isActive = (to: string) => {
    const [path, hash] = to.split('#');
    if (path !== location.pathname) return false;
    if (hash) return location.hash === `#${hash}`;
    return location.hash === '';
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.classList.add('menu-open');
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.classList.remove('menu-open');
    };
  }, [menuOpen]);

  return (
    <header
      className={`site-header${overHero ? ' is-over-hero' : ''}${scrolled ? ' is-scrolled' : ''}${menuOpen ? ' is-open' : ''}`}
    >
      <div className="container site-header__bar">
        <Logo />

        <nav className="site-nav" aria-label={messages.common.mainNavigation}>
          {navigation.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`site-nav__link${isActive(item.to) ? ' is-active' : ''}`}
              aria-current={isActive(item.to) ? 'page' : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="site-header__actions">
          <LanguageSwitch />
          <Link
            className="btn btn--small btn--primary site-header__cta"
            to={reportagePath(featured.slug)}
          >
            {messages.header.titleStory}
          </Link>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? messages.common.menuClose : messages.common.menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="menu-toggle__bar" />
            <span className="menu-toggle__bar" />
            <span className="menu-toggle__bar" />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-menu" id="mobile-menu">
          <nav className="mobile-menu__nav" aria-label={messages.common.mobileNavigation}>
            {navigation.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="mobile-menu__link"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              className="btn btn--primary mobile-menu__cta"
              to={reportagePath(featured.slug)}
              onClick={() => setMenuOpen(false)}
            >
              {messages.header.mobileTitleStory}
            </Link>
          </nav>
          <p className="mobile-menu__note">{messages.header.mobileNote}</p>
        </div>
      )}
    </header>
  );
}
