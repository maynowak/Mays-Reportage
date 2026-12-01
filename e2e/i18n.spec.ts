import { expect, test } from '@playwright/test';
import fs from 'node:fs';

const SHOT_DIR = 'docs/reports/assets/MAYS-REPORTAGEN-I18N-01';

test.beforeAll(() => {
  fs.mkdirSync(SHOT_DIR, { recursive: true });
});

test.describe('German/English internationalization', () => {
  test('switches from the German story to the English story and keeps the anchor', async ({ page }) => {
    await page.goto('/reportagen/bakteriophagen#forschung');

    await page
      .getByRole('navigation', { name: 'Sprache wählen' })
      .getByRole('link', { name: 'EN – English' })
      .click();

    await expect(page).toHaveURL(/\/en\/reportages\/bacteriophages#forschung$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(
      page.getByRole('heading', { level: 2, name: 'Two numbers and their limits' }),
    ).toBeVisible();
  });

  test('switches back from English to German and keeps the anchor', async ({ page }) => {
    await page.goto('/en/reportages/bacteriophages#faktencheck');

    await page
      .getByRole('navigation', { name: 'Choose language' })
      .getByRole('link', { name: 'DE – German' })
      .click();

    await expect(page).toHaveURL(/\/reportagen\/bakteriophagen#faktencheck$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'de');
    await expect(
      page.getByRole('heading', { level: 2, name: 'Sechs Fragen, sechs Antworten' }),
    ).toBeVisible();
  });

  test('English navigation reaches every English page', async ({ page }) => {
    await page.goto('/en');
    const nav = page.getByRole('navigation', { name: 'Main navigation' });

    await nav.getByRole('link', { name: 'Reportages' }).click();
    await expect(page).toHaveURL(/\/en\/reportages$/);
    await expect(page.getByRole('heading', { level: 1, name: 'All reportages' })).toBeVisible();

    await nav.getByRole('link', { name: 'About us' }).click();
    await expect(page).toHaveURL(/\/en\/about$/);
    await expect(page.getByRole('heading', { name: 'Research before speed' })).toBeVisible();

    await page.getByRole('navigation', { name: 'Legal' }).getByRole('link', { name: 'Imprint' }).click();
    await expect(page).toHaveURL(/\/en\/imprint$/);
    await expect(page.getByRole('heading', { level: 1, name: 'Imprint' })).toBeVisible();

    await page.getByRole('navigation', { name: 'Legal' }).getByRole('link', { name: 'Privacy' }).click();
    await expect(page).toHaveURL(/\/en\/privacy$/);
    await expect(page.getByRole('heading', { level: 1, name: 'Privacy' })).toBeVisible();

    await page.getByRole('navigation', { name: 'Transparency' }).getByRole('link', { name: 'Image credits' }).click();
    await expect(page).toHaveURL(/\/en\/image-credits$/);
    await expect(page.getByRole('heading', { level: 1, name: 'Image credits' })).toBeVisible();
  });

  test('English story contains all seven chapters and every source', async ({ page }) => {
    await page.goto('/en/reportages/bacteriophages');

    for (const id of [
      'bedrohung',
      'biologie',
      'teichwasser',
      'militaer',
      'forschung',
      'zentren',
      'faktencheck',
      'quellen',
    ]) {
      await expect(page.locator(`#${id}`)).toBeAttached();
    }

    const nav = page.getByRole('navigation', { name: 'Chapters in this reportage' });
    await expect(nav.getByRole('link')).toHaveCount(8);

    await expect(page.locator('.source-list__item')).toHaveCount(14);
    await expect(page.locator('.source-list__label').first()).toContainText('Deutschlandfunk');
    await expect(page.getByRole('heading', { name: 'Six questions, six answers' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Medical note' })).toBeVisible();
  });

  test('English phage cycle and fact check are fully interactive', async ({ page }) => {
    await page.goto('/en/reportages/bacteriophages');

    await expect(page.locator('.phage-visual')).toHaveAttribute('data-stage', '1');
    await expect(page.getByRole('heading', { level: 3, name: 'Approach' })).toBeVisible();
    await page.getByRole('button', { name: 'Step 5: Bursting' }).click();
    await expect(page.locator('.phage-visual')).toHaveAttribute('data-stage', '5');

    const items = page.locator('.factcheck-item');
    await expect(items).toHaveCount(6);
    await page.getByRole('button', { name: 'Open all answers' }).click();
    await expect.poll(() => items.evaluateAll((nodes) => nodes.every((node) => (node as HTMLDetailsElement).open))).toBe(true);
    await page.getByRole('button', { name: 'Close all' }).click();
    await expect.poll(() => items.evaluateAll((nodes) => nodes.every((node) => !(node as HTMLDetailsElement).open))).toBe(true);
  });

  test('English science numbers keep their denominator and caveat', async ({ page }) => {
    await page.goto('/en/reportages/bacteriophages#forschung');

    await expect(page.getByText('77.2%').first()).toBeVisible();
    await expect(page.getByText('61.3%').first()).toBeVisible();
    await expect(page.getByText('of the documented infections').first()).toBeVisible();
    await expect(page.getByText(/Not a probability of cure/)).toBeVisible();
    await expect(page.getByText(/No evidence of permanent eradication/)).toBeVisible();
  });

  test('direct English URLs serve English HTML before hydration', async ({ request }) => {
    const routes = [
      { path: '/en', title: 'Mays-Reportagen — Stories that move.' },
      { path: '/en/reportages', title: 'All reportages — Mays-Reportagen' },
      {
        path: '/en/reportages/bacteriophages',
        title: 'Antibiotic-Resistant Bacteria: The Potential of Phage Therapy — Mays-Reportagen',
      },
      { path: '/en/about', title: 'About us — Mays-Reportagen' },
      { path: '/en/imprint', title: 'Imprint — Mays-Reportagen' },
      { path: '/en/privacy', title: 'Privacy — Mays-Reportagen' },
      { path: '/en/image-credits', title: 'Image credits — Mays-Reportagen' },
    ];

    for (const route of routes) {
      const response = await request.get(route.path);
      expect(response.status(), route.path).toBe(200);
      const html = await response.text();
      expect(html).toContain('<html lang="en"');
      expect(html).toContain(`<title>${route.title}</title>`);
      expect(html).toContain(
        `<link rel="canonical" href="https://mays-reportage.vercel.app${route.path}">`,
      );
      expect(html).toContain('property="og:locale" content="en_US"');
    }
  });

  test('both Google verification files stay reachable', async ({ request }) => {
    for (const file of ['/google426c8ebaa607666d.html', '/googlea37c2005c0abca88.html']) {
      const response = await request.get(file);
      expect(response.status(), file).toBe(200);
      expect(await response.text()).toContain('google-site-verification');
    }
  });

  test('unpublished translations do not render or get indexed', async ({ page }) => {
    await page.goto('/en/reportages/entwurf');
    await expect(
      page.getByRole('heading', { name: 'This page has not been discovered yet.' }),
    ).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex,follow');

    await page.goto('/reportagen/entwurf');
    await expect(
      page.getByRole('heading', { name: 'Diese Seite ist noch nicht entdeckt.' }),
    ).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex,follow');
  });

  test('English pages avoid horizontal overflow from 320 to 1440 px', async ({ page }) => {
    for (const width of [320, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: width < 500 ? 900 : 1000 });
      for (const path of ['/en', '/en/reportages', '/en/reportages/bacteriophages']) {
        await page.goto(path);
        const dimensions = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
        }));
        expect(dimensions.scrollWidth, `${path} at ${width}px`).toBeLessThanOrEqual(
          dimensions.clientWidth + 1,
        );
      }
    }
  });

  test('English story works with reduced motion and keeps all content visible', async ({ page }) => {
    await page.goto('/en/reportages/bacteriophages');
    await expect(page.locator('.phage-visual')).toHaveClass(/is-reduced/);

    const opacities = await page
      .locator('.story-chapter')
      .evaluateAll((elements) => elements.map((element) => getComputedStyle(element).opacity));
    expect(opacities.every((opacity) => opacity === '1')).toBe(true);
    await page.getByRole('button', { name: 'Next →' }).click();
    await expect(page.getByRole('heading', { level: 3, name: 'Attachment' })).toBeVisible();
  });

  test('captures visual acceptance screenshots in Chromium', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'chromium', 'Screenshots are captured once in Chromium.');

    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto('/');
    await page.screenshot({ path: `${SHOT_DIR}/home-de-1440.png`, fullPage: true });
    await page.goto('/en');
    await page.screenshot({ path: `${SHOT_DIR}/home-en-1440.png`, fullPage: true });

    await page.setViewportSize({ width: 390, height: 900 });
    await page.goto('/');
    await page.screenshot({ path: `${SHOT_DIR}/home-de-390.png`, fullPage: true });
    await page.goto('/en');
    await page.screenshot({ path: `${SHOT_DIR}/home-en-390.png`, fullPage: true });

    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto('/reportagen/bakteriophagen');
    await page.screenshot({ path: `${SHOT_DIR}/reportage-de-1440.png`, fullPage: true });
    await page.goto('/en/reportages/bacteriophages');
    await page.screenshot({ path: `${SHOT_DIR}/reportage-en-1440.png`, fullPage: true });

    await page.setViewportSize({ width: 390, height: 900 });
    await page.goto('/reportagen/bakteriophagen');
    await page.screenshot({ path: `${SHOT_DIR}/reportage-de-390.png`, fullPage: true });
    await page.goto('/en/reportages/bacteriophages');
    await page.screenshot({ path: `${SHOT_DIR}/reportage-en-390.png`, fullPage: true });

    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto('/reportagen/bakteriophagen');
    await page.locator('#biologie').evaluate((element) => element.scrollIntoView({ block: 'start' }));
    await page.locator('.site-header.is-scrolled').waitFor();
    await page.screenshot({ path: `${SHOT_DIR}/phagenzyklus-de-1440.png` });
    await page.goto('/en/reportages/bacteriophages');
    await page.locator('#biologie').evaluate((element) => element.scrollIntoView({ block: 'start' }));
    await page.locator('.site-header.is-scrolled').waitFor();
    await page.screenshot({ path: `${SHOT_DIR}/phagenzyklus-en-1440.png` });

    await page.goto('/reportagen/bakteriophagen');
    await page.locator('#faktencheck').evaluate((element) => element.scrollIntoView({ block: 'start' }));
    await page.locator('.site-header.is-scrolled').waitFor();
    await page.screenshot({ path: `${SHOT_DIR}/faktencheck-de-1440.png` });
    await page.goto('/en/reportages/bacteriophages');
    await page.locator('#faktencheck').evaluate((element) => element.scrollIntoView({ block: 'start' }));
    await page.locator('.site-header.is-scrolled').waitFor();
    await page.screenshot({ path: `${SHOT_DIR}/faktencheck-en-1440.png` });

    await page.goto('/en');
    await page.locator('.site-footer').scrollIntoViewIfNeeded();
    await page.locator('.site-header.is-scrolled').waitFor();
    await page.screenshot({ path: `${SHOT_DIR}/footer-en-1440.png` });

    await page.goto('/en/reportages/bacteriophages');
    await page.locator('#biologie').evaluate((element) => element.scrollIntoView({ block: 'start' }));
    await page.getByRole('button', { name: 'Terms explained' }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.screenshot({ path: `${SHOT_DIR}/phage-dialog-en-1440.png` });

    await page.setViewportSize({ width: 390, height: 900 });
    await page.goto('/en');
    await page.getByRole('button', { name: 'Open menu' }).click();
    await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toBeVisible();
    await page.waitForTimeout(400);
    await page.screenshot({ path: `${SHOT_DIR}/mobile-menu-en-390.png` });
  });
});
