import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const PAGES = [
  { path: '/', name: 'home (de)' },
  { path: '/reportagen', name: 'archiv (de)' },
  { path: '/reportagen/bakteriophagen', name: 'reportage (de)' },
  { path: '/ueber-uns', name: 'ueber-uns (de)' },
  { path: '/impressum', name: 'impressum (de)' },
  { path: '/datenschutz', name: 'datenschutz (de)' },
  { path: '/bildnachweis', name: 'bildnachweis (de)' },
  { path: '/en', name: 'home (en)' },
  { path: '/en/reportages', name: 'archive (en)' },
  { path: '/en/reportages/bacteriophages', name: 'reportage (en)' },
  { path: '/en/about', name: 'about (en)' },
  { path: '/en/imprint', name: 'imprint (en)' },
  { path: '/en/privacy', name: 'privacy (en)' },
  { path: '/en/image-credits', name: 'image credits (en)' },
];

test.describe('accessibility (axe-core, WCAG 2.1 A/AA)', () => {
  for (const entry of PAGES) {
    test(`${entry.name} has no serious or critical violations`, async ({ page }) => {
      await page.goto(entry.path);
      await page.waitForLoadState('networkidle');

      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();

      const blocking = results.violations
        .filter((violation) => violation.impact === 'serious' || violation.impact === 'critical')
        .map((violation) => ({
          id: violation.id,
          impact: violation.impact,
          help: violation.help,
          nodes: violation.nodes.map((node) => node.target.join(' ')).slice(0, 5),
        }));

      expect(blocking, JSON.stringify(blocking, null, 2)).toEqual([]);
    });
  }

  test('language switch is keyboard accessible and announces the current language', async ({ page }) => {
    await page.goto('/');
    const switcher = page.getByRole('navigation', { name: 'Sprache wählen' });
    await expect(switcher.getByRole('link', { name: 'DE – Deutsch' })).toHaveAttribute(
      'aria-current',
      'page',
    );

    await switcher.getByRole('link', { name: 'EN – English' }).focus();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/\/en$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(
      page.getByRole('navigation', { name: 'Choose language' }).getByRole('link', {
        name: 'EN – English',
      }),
    ).toHaveAttribute('aria-current', 'page');
  });

  test('mobile menu is accessible at 390px', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 900 });
    await page.goto('/');
    await page.getByRole('button', { name: 'Menü öffnen' }).click();

    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
    const blocking = results.violations.filter(
      (violation) => violation.impact === 'serious' || violation.impact === 'critical',
    );
    expect(blocking, JSON.stringify(blocking, null, 2)).toEqual([]);
  });
});
