import { expect, test } from '@playwright/test';
import fs from 'node:fs';

test.describe('SEO release preparation', () => {
  test('home exposes canonical, Open Graph, Twitter and robots metadata', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveTitle('Mays-Reportagen — Geschichten, die bewegen.');
    const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
    expect(canonical).toBe('https://mays-reportage.vercel.app/');

    await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content', 'website');
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', 'https://mays-reportage.vercel.app/media/phagen/og-phagen.jpg');
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index,follow');
    await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'de_DE');
    await expect(page.locator('html')).toHaveAttribute('lang', 'de');
    await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute(
      'href',
      'https://mays-reportage.vercel.app/en',
    );
  });

  test('English home exposes its own canonical, locale and hreflang', async ({ page }) => {
    await page.goto('/en');

    await expect(page).toHaveTitle('Mays-Reportagen — Stories that move.');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://mays-reportage.vercel.app/en',
    );
    await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'en_US');
    await expect(page.locator('meta[property="og:locale:alternate"]')).toHaveAttribute(
      'content',
      'de_DE',
    );
    await expect(page.locator('link[rel="alternate"][hreflang="de"]')).toHaveAttribute(
      'href',
      'https://mays-reportage.vercel.app/',
    );
    await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute(
      'href',
      'https://mays-reportage.vercel.app/',
    );
  });

  test('reportage exposes NewsArticle JSON-LD and preloads the hero', async ({ page }) => {
    await page.goto('/reportagen/bakteriophagen');

    const jsonLd = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
    expect(jsonLd['@type']).toBe('NewsArticle');
    expect(jsonLd.inLanguage).toBe('de');
    expect(jsonLd.headline).toContain('Bakteriophagen');
    expect(jsonLd.url).toBe('https://mays-reportage.vercel.app/reportagen/bakteriophagen');
    expect(jsonLd.image[0]).toMatch(/^https:\/\/mays-reportage\.vercel\.app\/media\//);

    const preload = page.locator('link[rel="preload"][as="image"]');
    await expect(preload).toHaveAttribute('href', /phagen-hero-1280\.webp$/);
    await expect(preload).toHaveAttribute('imagesrcset', /phagen-hero-640\.webp 640w/);
  });

  test('robots.txt is shipped and allows crawling', async ({ request }) => {
    const response = await request.get('/robots.txt');
    expect(response.status()).toBe(200);
    const body = await response.text();
    expect(body).toContain('User-agent: *');
    expect(body).toContain('Allow: /');
    expect(body).toContain('Sitemap: https://mays-reportage.vercel.app/sitemap.xml');
  });

  test('sitemap includes legal pages and can exclude drafts', async () => {
    const { execFileSync } = await import('node:child_process');
    const out = '/tmp/mays-reportagen-sitemap.xml';
    const baseEnv = { ...process.env, SITE_URL: 'https://example.org', OUT: out };

    execFileSync('node', ['scripts/generate-sitemap.mjs'], { env: baseEnv });
    const legalXml = fs.readFileSync(out, 'utf8');
    expect(legalXml).toContain('<loc>https://example.org/reportagen/bakteriophagen</loc>');
    expect(legalXml).toContain('<loc>https://example.org/en/reportages/bacteriophages</loc>');
    expect(legalXml.match(/<url>/g)?.length).toBe(14);
    expect(legalXml).toContain('<loc>https://example.org/impressum</loc>');
    expect(legalXml).toContain('<loc>https://example.org/datenschutz</loc>');
    expect(legalXml).toContain('<loc>https://example.org/en/imprint</loc>');
    expect(legalXml).toContain('<loc>https://example.org/en/privacy</loc>');
    expect(legalXml).toContain('hreflang="en"');

    execFileSync('node', ['scripts/generate-sitemap.mjs'], {
      env: { ...baseEnv, EXCLUDE_LEGAL: 'true' },
    });
    const draftXml = fs.readFileSync(out, 'utf8');
    expect(draftXml.match(/<url>/g)?.length).toBe(10);
    expect(draftXml).not.toContain('/impressum');
    expect(draftXml).not.toContain('/datenschutz');
    expect(draftXml).not.toContain('/en/imprint');
    expect(draftXml).not.toContain('/en/privacy');
  });

  test('sitemap rejects a missing or non-HTTPS domain', async () => {
    const { execFileSync } = await import('node:child_process');
    expect(() =>
      execFileSync('node', ['scripts/generate-sitemap.mjs'], {
        env: { ...process.env, SITE_URL: 'http://example.org', OUT: '/tmp/invalid-sitemap.xml' },
        stdio: 'ignore',
      }),
    ).toThrow();
  });

  test('hero image stays below the LCP budget', () => {
    const bytes = fs.statSync('public/media/phagen/phagen-hero-1280.webp').size;
    expect(bytes).toBeLessThan(250 * 1024);
    const ogBytes = fs.statSync('public/media/phagen/og-phagen.jpg').size;
    expect(ogBytes).toBeLessThan(300 * 1024);
  });

  test('largest contentful paint is measured locally', async ({ page }, testInfo) => {
    await page.goto('/', { waitUntil: 'load' });
    const supportsLcp = await page.evaluate(
      () => PerformanceObserver.supportedEntryTypes?.includes('largest-contentful-paint') ?? false,
    );

    if (!supportsLcp) {
      // WebKit does not expose the Chromium-only LCP entry type. Keep a real
      // performance budget check via Navigation Timing instead of skipping.
      const loadEnd = await page.evaluate(() => {
        const navigation = performance.getEntriesByType('navigation')[0] as
          | PerformanceNavigationTiming
          | undefined;
        return navigation?.loadEventEnd ?? 0;
      });
      testInfo.annotations.push({
        type: 'lcp-api-unsupported',
        description: `${testInfo.project.name}: fallback to navigation loadEventEnd`,
      });
      console.log(`LoadEventEnd fallback (${testInfo.project.name}): ${Math.round(loadEnd)} ms`);
      expect(loadEnd).toBeGreaterThan(0);
      expect(loadEnd).toBeLessThan(4000);
      return;
    }

    const lcp = await page.evaluate(
      () =>
        new Promise<number>((resolve) => {
          let value = 0;
          const observer = new PerformanceObserver((list) => {
            const entries = list.getEntries();
            const last = entries[entries.length - 1] as PerformanceEntry | undefined;
            if (last) value = last.startTime;
          });
          observer.observe({ type: 'largest-contentful-paint', buffered: true });
          window.setTimeout(() => {
            observer.disconnect();
            resolve(value);
          }, 2500);
        }),
    );

    if (lcp > 0) {
      console.log(`LCP (lokal, ${testInfo.project.name}): ${Math.round(lcp)} ms`);
      expect(lcp).toBeLessThan(4000);
      return;
    }

    // Some engines expose the entry type but never emit a buffered LCP entry.
    // Keep a real budget assertion through Navigation Timing.
    const loadEnd = await page.evaluate(() => {
      const navigation = performance.getEntriesByType('navigation')[0] as
        | PerformanceNavigationTiming
        | undefined;
      return navigation?.loadEventEnd ?? 0;
    });
    testInfo.annotations.push({
      type: 'lcp-no-entry',
      description: `${testInfo.project.name}: fallback to navigation loadEventEnd`,
    });
    console.log(`LoadEventEnd fallback (${testInfo.project.name}): ${Math.round(loadEnd)} ms`);
    expect(loadEnd).toBeGreaterThan(0);
    expect(loadEnd).toBeLessThan(4000);
  });
});
