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

  it('adds citations, keywords, entities and dateModified without inventing authors', () => {
    const jsonLd = buildArticleJsonLd({
      title: 'Bakteriophagen gegen antibiotikaresistente Bakterien',
      description: 'Geprüfte Quellen und Grenzen der Phagentherapie.',
      path: '/reportagen/bakteriophagen',
      image: '/media/phagen/og-phagen.jpg',
      publishedAt: '2026-11-14',
      dateModified: '2026-12-01',
      section: 'Medizin',
      locale: 'de',
      keywords: ['Bakteriophagen', 'Antibiotikaresistenz'],
      about: ['Pseudomonas aeruginosa'],
      mentions: ['Phage Center Regensburg'],
      citations: [
        {
          id: 'S3',
          title: 'Personalized bacteriophage therapy outcomes',
          url: 'https://www.nature.com/articles/s41564-024-01705-x',
          doi: '10.1038/s41564-024-01705-x',
          datePublished: '2024-06-04',
          institution: 'Nature Microbiology',
          type: 'study',
        },
      ],
    });

    expect(jsonLd.dateModified).toBe('2026-12-01');
    expect(jsonLd.keywords).toContain('Bakteriophagen');
    expect(jsonLd.mainEntityOfPage).toMatchObject({ '@type': 'WebPage' });
    expect(jsonLd.about).toEqual([{ '@type': 'DefinedTerm', name: 'Pseudomonas aeruginosa' }]);
    expect(jsonLd.mentions).toEqual([{ '@type': 'Thing', name: 'Phage Center Regensburg' }]);
    expect(jsonLd.citation).toEqual([
      expect.objectContaining({
        '@type': 'ScholarlyArticle',
        identifier: 'https://doi.org/10.1038/s41564-024-01705-x',
        publisher: { '@type': 'Organization', name: 'Nature Microbiology' },
      }),
    ]);
    expect(jsonLd.author).toBeUndefined();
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
