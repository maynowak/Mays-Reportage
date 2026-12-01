import { describe, expect, it } from 'vitest';
import vercel from '../../vercel.json';
import notFound from '../../public/404.html?raw';
import sitemap from '../../public/sitemap.xml?raw';
import { buildStaticPages } from './static-meta';

const EXPECTED_PATHS = [
  '/',
  '/reportagen',
  '/reportagen/bakteriophagen',
  '/ueber-uns',
  '/impressum',
  '/datenschutz',
  '/bildnachweis',
  '/en',
  '/en/reportages',
  '/en/reportages/bacteriophages',
  '/en/about',
  '/en/imprint',
  '/en/privacy',
  '/en/image-credits',
];

describe('static page metadata (DE/EN)', () => {
  const pages = buildStaticPages();

  it('covers every public route exactly once in both languages', () => {
    const paths = pages.map((page) => page.path);
    expect(paths).toEqual(EXPECTED_PATHS);
    expect(new Set(paths).size).toBe(paths.length);
    expect(pages.filter((page) => page.locale === 'de')).toHaveLength(7);
    expect(pages.filter((page) => page.locale === 'en')).toHaveLength(7);
  });

  it('provides social and canonical data for every page', () => {
    for (const page of pages) {
      expect(page.title.length).toBeGreaterThan(10);
      expect(page.description.length).toBeGreaterThan(30);
      expect(page.image).toMatch(/^\/media\//);
      expect(page.imageAlt).toMatch(/KI-generierte Illustration|AI-generated illustration/);
      expect(page.alternates[page.locale]).toBe(page.path);
      expect(page.jsonLd?.['@type'] ?? 'none').toMatch(/WebSite|CollectionPage|NewsArticle|WebPage/);
      expect(page.jsonLd?.inLanguage).toBe(page.locale);
      expect(page.jsonLd?.url).toBe(`https://mays-reportage.vercel.app${page.path}`);
    }
  });

  it('gives the published reportage its own article metadata per language', () => {
    const de = pages.find((page) => page.path === '/reportagen/bakteriophagen');
    const en = pages.find((page) => page.path === '/en/reportages/bacteriophages');

    expect(de?.type).toBe('article');
    expect(de?.title).toBe('Antibiotikaresistente Bakterien: Was Phagentherapie leisten kann — Mays-Reportagen');
    expect(de?.publishedTime).toBe('2026-11-14');
    expect(de?.jsonLd).toMatchObject({
      '@type': 'NewsArticle',
      headline: 'Bakteriophagen gegen antibiotikaresistente Bakterien',
      inLanguage: 'de',
    });

    expect(en?.type).toBe('article');
    expect(en?.title).toBe('Antibiotic-Resistant Bacteria: The Potential of Phage Therapy — Mays-Reportagen');
    expect(en?.jsonLd).toMatchObject({
      '@type': 'NewsArticle',
      headline: 'Bacteriophages against antibiotic-resistant bacteria',
      inLanguage: 'en',
    });
  });

  it('embeds scientific citations, full static body content and real lastmod dates', () => {
    const de = pages.find((page) => page.path === '/reportagen/bakteriophagen');
    const en = pages.find((page) => page.path === '/en/reportages/bacteriophages');

    expect(de?.lastModified).toBe('2026-12-01');
    expect(de?.bodyHtml).toContain('<h1>Bakteriophagen gegen antibiotikaresistente Bakterien</h1>');
    expect(de?.bodyHtml).toContain('Weiterführende wissenschaftliche Quellen');
    expect(de?.bodyHtml).toContain('S15');
    expect(de?.bodyHtml).toContain('Medizinischer Hinweis');
    expect(en?.bodyHtml).toContain('Further scientific reading');
    expect(Array.isArray(de?.jsonLd?.citation)).toBe(true);
    expect((de?.jsonLd?.citation as unknown[]).length).toBe(27);
    expect(de?.jsonLd?.dateModified).toBe('2026-12-01');
    expect(de?.jsonLd?.keywords).toContain('Bakteriophagen');
    expect(sitemap).toContain('<lastmod>2026-12-01</lastmod>');
  });

  it('keeps the English canonical separate and points hreflang at the counterpart', () => {
    const de = pages.find((page) => page.path === '/reportagen/bakteriophagen');
    const en = pages.find((page) => page.path === '/en/reportages/bacteriophages');

    expect(de?.alternates).toEqual({
      de: '/reportagen/bakteriophagen',
      en: '/en/reportages/bacteriophages',
    });
    expect(en?.alternates).toEqual({
      de: '/reportagen/bakteriophagen',
      en: '/en/reportages/bacteriophages',
    });
    expect(en?.path).not.toBe(de?.path);
    expect(en?.jsonLd?.url).toBe('https://mays-reportage.vercel.app/en/reportages/bacteriophages');
  });

  it('marks x-default only for the home pages', () => {
    expect(pages.find((page) => page.path === '/')?.xDefault).toBe('/');
    expect(pages.find((page) => page.path === '/en')?.xDefault).toBe('/');
    expect(pages.find((page) => page.path === '/reportagen')?.xDefault).toBeUndefined();
  });

  it('does not emit metadata for drafts or missing translations', () => {
    const paths = pages.map((page) => page.path);
    expect(paths).not.toContain('/reportagen/entwurf');
    expect(paths).not.toContain('/en/reportages/entwurf');
  });

  it('keeps sitemap and Vercel rewrites in sync with static pages', () => {
    for (const page of pages) {
      expect(sitemap).toContain(`https://mays-reportage.vercel.app${page.path}<`);
      if (page.path !== '/') {
        expect(vercel.rewrites).toContainEqual({
          source: page.path,
          destination: `${page.path}.html`,
        });
      }
    }
    expect(vercel.rewrites).toContainEqual({
      source: '/en',
      destination: '/en.html',
    });
    expect(vercel.rewrites.every((rewrite) => !rewrite.source.includes('(.*)'))).toBe(true);
  });

  it('ships a real noindex 404 page and no SPA catch-all rewrite', () => {
    expect(notFound).toContain('name="robots" content="noindex,follow"');
    expect(notFound).not.toContain('rel="canonical"');
    expect(vercel.rewrites.every((rewrite) => !rewrite.source.includes('.*'))).toBe(true);
  });

  it('writes mutual hreflang pairs into the sitemap', () => {
    expect(sitemap).toContain(
      'hreflang="de" href="https://mays-reportage.vercel.app/reportagen/bakteriophagen"',
    );
    expect(sitemap).toContain(
      'hreflang="en" href="https://mays-reportage.vercel.app/en/reportages/bacteriophages"',
    );
    expect(sitemap).toContain(
      'hreflang="x-default" href="https://mays-reportage.vercel.app/"',
    );
    expect(sitemap.match(/<url>/g)).toHaveLength(14);
  });
});
