import { describe, expect, it } from 'vitest';
import { buildArticleJsonLd } from './seo';

describe('buildArticleJsonLd', () => {
  it('builds a German NewsArticle payload with canonical data', () => {
    const jsonLd = buildArticleJsonLd({
      title: 'Bakteriophagen gegen resistente Bakterien',
      description: 'Teichwasser, Phagentherapie und militärische Anwendung.',
      path: '/reportagen/bakteriophagen',
      image: '/media/phagen/og-phagen.jpg',
      publishedAt: '2026-11-14',
      section: 'Medizin',
      locale: 'de',
    });

    expect(jsonLd['@type']).toBe('NewsArticle');
    expect(jsonLd.inLanguage).toBe('de');
    expect(jsonLd.headline).toBe('Bakteriophagen gegen resistente Bakterien');
    expect(jsonLd.image).toEqual(['https://mays-reportage.vercel.app/media/phagen/og-phagen.jpg']);
    expect(jsonLd.url).toBe('https://mays-reportage.vercel.app/reportagen/bakteriophagen');
    expect(jsonLd.datePublished).toBe('2026-11-14');
    expect(jsonLd.publisher).toMatchObject({ name: 'Mays-Reportagen' });
  });

  it('builds an English payload with its own canonical URL', () => {
    const jsonLd = buildArticleJsonLd({
      title: 'Bacteriophages against resistant bacteria',
      description: 'Pond water, phage therapy and military use.',
      path: '/en/reportages/bacteriophages',
      image: '/media/phagen/og-phagen.jpg',
      publishedAt: '2026-11-14',
      section: 'Medicine',
      locale: 'en',
    });

    expect(jsonLd.inLanguage).toBe('en');
    expect(jsonLd.url).toBe(
      'https://mays-reportage.vercel.app/en/reportages/bacteriophages',
    );
    expect(jsonLd.url).not.toContain('/reportagen/bakteriophagen');
  });
});
