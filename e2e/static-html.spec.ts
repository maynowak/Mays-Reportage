import { expect, test } from '@playwright/test';
import fs from 'node:fs';

const SITE = 'https://mays-reportage.vercel.app';

const PAGES = [
  { path: '/', title: 'Mays-Reportagen — Geschichten, die bewegen.', lang: 'de' },
  { path: '/reportagen', title: 'Alle Reportagen — Mays-Reportagen', lang: 'de' },
  {
    path: '/reportagen/bakteriophagen',
    title: 'Antibiotikaresistente Bakterien: Was Phagentherapie leisten kann — Mays-Reportagen',
    lang: 'de',
  },
  { path: '/ueber-uns', title: 'Über uns — Mays-Reportagen', lang: 'de' },
  { path: '/impressum', title: 'Impressum — Mays-Reportagen', lang: 'de' },
  { path: '/datenschutz', title: 'Datenschutz — Mays-Reportagen', lang: 'de' },
  { path: '/bildnachweis', title: 'Bildnachweis — Mays-Reportagen', lang: 'de' },
  { path: '/en', title: 'Mays-Reportagen — Stories that move.', lang: 'en' },
  { path: '/en/reportages', title: 'All reportages — Mays-Reportagen', lang: 'en' },
  {
    path: '/en/reportages/bacteriophages',
    title: 'Antibiotic-Resistant Bacteria: The Potential of Phage Therapy — Mays-Reportagen',
    lang: 'en',
  },
  { path: '/en/about', title: 'About us — Mays-Reportagen', lang: 'en' },
  { path: '/en/imprint', title: 'Imprint — Mays-Reportagen', lang: 'en' },
  { path: '/en/privacy', title: 'Privacy — Mays-Reportagen', lang: 'en' },
  { path: '/en/image-credits', title: 'Image credits — Mays-Reportagen', lang: 'en' },
];

test.describe('static HTML metadata (no JavaScript)', () => {
  for (const page of PAGES) {
    test(`${page.path} has its own head before hydration`, async ({ request }) => {
      const response = await request.get(page.path);
      expect(response.status()).toBe(200);
      const html = await response.text();

      expect(html).toContain(`<title>${page.title}</title>`);
      expect(html).toContain(`<html lang="${page.lang}"`);
      expect(html).toContain(`<link rel="canonical" href="${SITE}${page.path}">`);
      expect(html).toContain('property="og:title"');
      expect(html).toContain('property="og:description"');
      expect(html).toContain(`property="og:url" content="${SITE}${page.path}"`);
      expect(html).toContain(`property="og:locale" content="${page.lang === 'de' ? 'de_DE' : 'en_US'}"`);
      expect(html).toContain('property="og:image"');
      expect(html).toContain('name="twitter:card"');
      expect(html).toContain('name="robots" content="index,follow"');
      expect(html).toContain(`hreflang="${page.lang === 'de' ? 'en' : 'de'}"`);
      expect(html).not.toContain('noindex,follow');

      const jsonLdMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
      expect(jsonLdMatch).not.toBeNull();
      const jsonLd = JSON.parse(jsonLdMatch?.[1] ?? '{}');
      expect(jsonLd.inLanguage).toBe(page.lang);
      expect(jsonLd.url).toBe(`${SITE}${page.path}`);
    });
  }

  test('reportage exposes article OG, image dimensions and NewsArticle JSON-LD', async ({ request }) => {
    const html = await (await request.get('/reportagen/bakteriophagen')).text();

    expect(html).toContain('property="og:type" content="article"');
    expect(html).toContain('property="og:image:width" content="1200"');
    expect(html).toContain('property="og:image:height" content="630"');
    expect(html).toContain('property="og:image:alt"');
    expect(html).toContain('KI-generierte Illustration');
    expect(html).toContain('property="article:published_time" content="2026-11-14"');

    const match = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    expect(match).not.toBeNull();
    const jsonLd = JSON.parse(match?.[1] ?? '{}');
    expect(jsonLd['@type']).toBe('NewsArticle');
    expect(jsonLd.headline).toBe('Bakteriophagen gegen antibiotikaresistente Bakterien');
    expect(jsonLd.url).toBe(`${SITE}/reportagen/bakteriophagen`);
    expect(jsonLd.image[0]).toContain('/media/phagen/og-phagen.jpg');
  });

  test('English article exposes English NewsArticle metadata without German canonical', async ({ request }) => {
    const html = await (await request.get('/en/reportages/bacteriophages')).text();

    expect(html).toContain('property="og:type" content="article"');
    expect(html).toContain('property="og:locale" content="en_US"');
    expect(html).toContain('property="article:published_time" content="2026-11-14"');
    expect(html).toContain(
      'property="og:url" content="https://mays-reportage.vercel.app/en/reportages/bacteriophages"',
    );

    const match = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    expect(match).not.toBeNull();
    const jsonLd = JSON.parse(match?.[1] ?? '{}');
    expect(jsonLd['@type']).toBe('NewsArticle');
    expect(jsonLd.inLanguage).toBe('en');
    expect(jsonLd.headline).toBe('Bacteriophages against antibiotic-resistant bacteria');
    expect(jsonLd.url).toBe(`${SITE}/en/reportages/bacteriophages`);
    expect(jsonLd.url).not.toContain('/reportagen/bakteriophagen');
  });

  test('social crawlers receive the reportage-specific card', async ({ request }) => {
    const response = await request.get('/reportagen/bakteriophagen', {
      headers: { 'user-agent': 'Twitterbot/1.0' },
    });
    const html = await response.text();
    expect(html).toContain('<title>Antibiotikaresistente Bakterien: Was Phagentherapie leisten kann — Mays-Reportagen</title>');
    expect(html).toContain(
      'property="og:title" content="Antibiotikaresistente Bakterien: Was Phagentherapie leisten kann — Mays-Reportagen"',
    );
    expect(html).not.toContain('property="og:url" content="https://mays-reportage.vercel.app/"');
  });

  test('reportage body is fully prerendered in the initial HTML', async ({ request }) => {
    const html = await (await request.get('/reportagen/bakteriophagen')).text();

    expect(html).toContain('<div id="root"><header>');
    expect(html).toContain('<h1>Bakteriophagen gegen antibiotikaresistente Bakterien</h1>');
    expect(html).toContain('<h2>Wenn Antibiotika nicht mehr greifen</h2>');
    expect(html).toContain('<h2>Wie ein Phage ein Bakterium angreift</h2>');
    expect(html).toContain('<strong>S21</strong>');
    expect(html).toContain('<h2>Wissenschaftliches Glossar</h2>');
    expect(html).toContain('<h2>Medizinischer Hinweis</h2>');
    expect(html).not.toContain('<noscript>');
  });

  test('React replaces, rather than duplicates, the prerendered body', async ({ page }) => {
    await page.goto('/reportagen/bakteriophagen');
    await expect(page.locator('#root h1')).toHaveCount(1);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.getByRole('heading', { level: 1 })).toContainText(
      'Bakteriophagen gegen antibiotikaresistente Bakterien',
    );
    await expect(page.locator('.source-list__item')).toHaveCount(14);
    await expect(page.locator('.further-reading__item')).toHaveCount(13);
  });

  test('the generated OG image is reachable', async ({ request }) => {
    const response = await request.get(`${SITE}/media/phagen/og-phagen.jpg`);
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('image/jpeg');
  });

  test('unpublished reportages do not get a static HTML entry', () => {
    expect(fs.existsSync('dist/reportagen/entwurf.html')).toBe(false);
    expect(fs.existsSync('dist/en/reportages/entwurf.html')).toBe(false);
    expect(fs.existsSync('dist/reportagen/bakteriophagen.html')).toBe(true);
    expect(fs.existsSync('dist/en/reportages/bacteriophages.html')).toBe(true);
  });
});
