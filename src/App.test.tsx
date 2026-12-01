import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AppRoutes } from './App';

function renderRoute(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  );
}

describe('Mays-Reportagen app — German', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('shows the magazine hero and all key sections on the home page', () => {
    renderRoute('/');

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Bacteria can be');
    expect(screen.getByText('> 100')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Reportagen' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Wie funktioniert Phagentherapie?' })).toBeInTheDocument();
    expect(screen.getAllByRole('heading', { name: /Geschichten, die bewegen/ }).length).toBeGreaterThan(0);
    expect(screen.getByText('Unabhängig & kostenlos')).toBeInTheDocument();
  });

  it('navigates from the hero CTA to the reportage page', async () => {
    const user = userEvent.setup();
    renderRoute('/');

    await user.click(screen.getByRole('link', { name: /Reportage entdecken/i }));

    expect(
      screen.getByRole('heading', { level: 1, name: 'Bakteriophagen gegen antibiotikaresistente Bakterien' }),
    ).toBeInTheDocument();
  });

  it('renders the interactive reportage with all chapters, sources and medical note', () => {
    renderRoute('/reportagen/bakteriophagen');

    expect(
      screen.getByRole('heading', { level: 2, name: 'Wie ein Phage ein Bakterium angreift' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Quellen und weiterführende Links' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Medizinischer Hinweis' })).toBeInTheDocument();
    expect(screen.getByText('77,2 %')).toBeInTheDocument();
    expect(screen.getByText('61,3 %')).toBeInTheDocument();

    const chapterNav = screen.getByRole('navigation', { name: 'Kapitel dieser Reportage' });
    expect(within(chapterNav).getAllByRole('link')).toHaveLength(8);

    const article = screen.getByRole('article', { name: 'Reportagetext' });
    const sourceLinks = within(article).getAllByRole('link', { name: /Originalquelle öffnen/i });
    expect(sourceLinks).toHaveLength(14);
    expect(sourceLinks.some((link) => link.getAttribute('href')?.includes('ardmediathek.de'))).toBe(true);
  });

  it('opens and closes the mobile menu with localized navigation links', async () => {
    const user = userEvent.setup();
    renderRoute('/');

    const toggle = screen.getByRole('button', { name: 'Menü öffnen' });
    await user.click(toggle);

    const menu = screen.getByRole('navigation', { name: 'Mobile Navigation' });
    expect(within(menu).getByRole('link', { name: 'Über uns' })).toHaveAttribute('href', '/ueber-uns');
    expect(screen.getByRole('button', { name: 'Menü schließen' })).toHaveAttribute('aria-expanded', 'true');

    await user.click(screen.getByRole('button', { name: 'Menü schließen' }));
    expect(screen.queryByRole('navigation', { name: 'Mobile Navigation' })).not.toBeInTheDocument();
  });

  it('shows the about page editorial principles', () => {
    renderRoute('/ueber-uns');

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Geschichten, die bewegen. Wissen, das bleibt.');
    expect(screen.getByRole('heading', { name: 'Recherche vor Tempo' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Keine Heilversprechen' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Medizinischer Hinweis' })).toBeInTheDocument();
    expect(document.head.querySelector('script[type="application/ld+json"]')).toHaveTextContent(
      '"@type":"WebPage"',
    );
    expect(document.head.querySelector('script[type="application/ld+json"]')).toHaveTextContent(
      '"inLanguage":"de"',
    );
  });

  it('shows the archive with published and planned reportagen', () => {
    renderRoute('/reportagen');

    expect(screen.getByRole('heading', { level: 1, name: 'Alle Reportagen' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Bakteriophagen gegen antibiotikaresistente Bakterien/i })).toHaveAttribute(
      'href',
      '/reportagen/bakteriophagen',
    );
    expect(screen.getByRole('heading', { name: 'In Vorbereitung' })).toBeInTheDocument();
  });

  it('renders the completed legal pages without a draft notice', () => {
    renderRoute('/impressum');

    expect(screen.getByRole('heading', { level: 1, name: 'Impressum' })).toBeInTheDocument();
    expect(screen.queryByText(/Entwurf – nicht veröffentlichungsfähig/)).not.toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /Verantwortlich im Sinne des § 18 Abs. 2 MStV/ }),
    ).toBeInTheDocument();
    expect(document.head.querySelector('meta[name="robots"]')).toHaveAttribute('content', 'index,follow');
  });

  it('renders privacy and image credit information', () => {
    renderRoute('/datenschutz');
    expect(screen.getByRole('heading', { level: 1, name: 'Datenschutz' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Keine Cookies, kein Tracking' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Hosting und Auslieferung' })).toBeInTheDocument();
    expect(screen.queryByText(/Entwurf – nicht veröffentlichungsfähig/)).not.toBeInTheDocument();

    renderRoute('/bildnachweis');
    expect(screen.getByRole('heading', { level: 1, name: 'Bildnachweis' })).toBeInTheDocument();
    expect(screen.getByText(/OpenAI-Bildgenerierung/)).toBeInTheDocument();
  });

  it('sets per-reportage SEO metadata and German hreflang', () => {
    renderRoute('/reportagen/bakteriophagen');

    expect(document.title).toBe('Antibiotikaresistente Bakterien: Was Phagentherapie leisten kann — Mays-Reportagen');
    expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute('href')).toMatch(
      /\/reportagen\/bakteriophagen$/,
    );
    expect(document.head.querySelector('meta[property="og:type"]')).toHaveAttribute('content', 'article');
    expect(document.head.querySelector('meta[property="og:locale"]')).toHaveAttribute('content', 'de_DE');
    expect(
      document.head.querySelector('link[rel="alternate"][hreflang="en"]')?.getAttribute('href'),
    ).toBe('https://mays-reportage.vercel.app/en/reportages/bacteriophages');
    expect(document.head.querySelector('script[type="application/ld+json"]')).toHaveTextContent(
      '"@type":"NewsArticle"',
    );
    expect(document.documentElement.lang).toBe('de');
  });

  it('returns a noindex 404 for unknown reportage slugs', () => {
    renderRoute('/reportagen/unbekannt');

    expect(screen.getByRole('heading', { name: 'Diese Seite ist noch nicht entdeckt.' })).toBeInTheDocument();
    expect(document.head.querySelector('meta[name="robots"]')).toHaveAttribute('content', 'noindex,follow');
  });

  it('renders a 404 page for unknown routes', () => {
    renderRoute('/gibt-es-nicht');

    expect(screen.getByRole('heading', { name: 'Diese Seite ist noch nicht entdeckt.' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Zur Startseite' })).toHaveAttribute('href', '/');
  });

  it('offers the English counterpart and preserves chapter deep links', () => {
    renderRoute('/reportagen/bakteriophagen#forschung');

    expect(screen.getByRole('link', { name: 'EN – English' })).toHaveAttribute(
      'href',
      '/en/reportages/bacteriophages#forschung',
    );
    expect(screen.getByRole('link', { name: 'DE – Deutsch' })).toHaveAttribute(
      'href',
      '/reportagen/bakteriophagen#forschung',
    );
  });
});

describe('Mays-Reportagen app — English', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders the English home page with the English claim', () => {
    renderRoute('/en');

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Bacteria can be');
    expect(screen.getAllByRole('heading', { name: /Stories that move/ }).length).toBeGreaterThan(0);
    expect(screen.getByRole('heading', { name: 'How does phage therapy work?' })).toBeInTheDocument();
    expect(screen.getByText('Independent & free')).toBeInTheDocument();
    expect(document.documentElement.lang).toBe('en');
    expect(document.title).toBe('Mays-Reportagen — Stories that move.');
  });

  it('navigates from the English hero to the English reportage', async () => {
    const user = userEvent.setup();
    renderRoute('/en');

    await user.click(screen.getByRole('link', { name: /Discover the reportage/i }));

    expect(
      screen.getByRole('heading', { level: 1, name: 'Bacteriophages against antibiotic-resistant bacteria' }),
    ).toBeInTheDocument();
    expect(document.documentElement.lang).toBe('en');
  });

  it('renders the full English story with seven chapters and fourteen sources', () => {
    renderRoute('/en/reportages/bacteriophages');

    expect(screen.getByRole('heading', { level: 2, name: 'When antibiotics stop working' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'How a phage attacks a bacterium' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'From water sample to tested preparation' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'A history in stations' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Two numbers and their limits' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Research, study, compassionate use, service' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Six questions, six answers' })).toBeInTheDocument();

    expect(screen.getByText('77.2%')).toBeInTheDocument();
    expect(screen.getByText('61.3%')).toBeInTheDocument();

    const article = screen.getByRole('article', { name: 'Reportage text' });
    expect(within(article).getAllByRole('link', { name: /Open original source/i })).toHaveLength(14);
    expect(screen.getByRole('heading', { name: 'Medical note' })).toBeInTheDocument();
    expect(screen.getByText('Are bacteriophages worms?')).toBeInTheDocument();
  });

  it('links back to the German story and keeps the chapter hash', () => {
    renderRoute('/en/reportages/bacteriophages#forschung');

    expect(screen.getByRole('link', { name: 'DE – German' })).toHaveAttribute(
      'href',
      '/reportagen/bakteriophagen#forschung',
    );
    expect(screen.getByRole('link', { name: 'EN – English' })).toHaveAttribute(
      'aria-current',
      'page',
    );
  });

  it('renders English archive, about and legal pages on direct URLs', () => {
    renderRoute('/en/reportages');
    expect(screen.getByRole('heading', { level: 1, name: 'All reportages' })).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /Bacteriophages against antibiotic-resistant bacteria/i }),
    ).toHaveAttribute('href', '/en/reportages/bacteriophages');

    renderRoute('/en/about');
    expect(screen.getByRole('heading', { name: 'Research before speed' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Medical note' })).toBeInTheDocument();

    renderRoute('/en/imprint');
    expect(screen.getByRole('heading', { level: 1, name: 'Imprint' })).toBeInTheDocument();
    expect(screen.getByText(/courtesy translation/i)).toBeInTheDocument();

    renderRoute('/en/privacy');
    expect(screen.getByRole('heading', { level: 1, name: 'Privacy' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'No cookies, no tracking' })).toBeInTheDocument();

    renderRoute('/en/image-credits');
    expect(screen.getByRole('heading', { level: 1, name: 'Image credits' })).toBeInTheDocument();
  });

  it('sets a separate English canonical and hreflang', () => {
    renderRoute('/en/reportages/bacteriophages');

    expect(document.title).toBe(
      'Antibiotic-Resistant Bacteria: The Potential of Phage Therapy — Mays-Reportagen',
    );
    expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
      'https://mays-reportage.vercel.app/en/reportages/bacteriophages',
    );
    expect(document.head.querySelector('meta[property="og:locale"]')).toHaveAttribute('content', 'en_US');
    expect(
      document.head.querySelector('link[rel="alternate"][hreflang="de"]')?.getAttribute('href'),
    ).toBe('https://mays-reportage.vercel.app/reportagen/bakteriophagen');
    expect(
      document.head.querySelector('link[rel="alternate"][hreflang="x-default"]'),
    ).toBeNull();
  });

  it('keeps the site header and footer on every page', () => {
    const { container } = renderRoute('/en/about');

    expect(container.querySelector('.site-header')).toBeInTheDocument();
    expect(container.querySelector('.site-footer')).toBeInTheDocument();
    expect(container.querySelector('.site-header .logo')).toBeInTheDocument();
    expect(container.querySelector('.site-footer .logo')).toBeInTheDocument();
  });
});
