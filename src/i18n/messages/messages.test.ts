import { describe, expect, it } from 'vitest';
import { messages } from './index';

const SEO_KEYS = [
  'home',
  'archive',
  'about',
  'imprint',
  'privacy',
  'credits',
  'notFound',
  'reportageNotFound',
] as const;

const OPTIONAL_PATHS = new Set(['legal.translationNotice']);

function shape(value: unknown, path = ''): string {
  if (Array.isArray(value)) return `[${value.map((item, index) => shape(item, `${path}[${index}]`)).join(',')}]`;
  if (value && typeof value === 'object') {
    return `{${Object.keys(value)
      .filter((key) => !OPTIONAL_PATHS.has(path ? `${path}.${key}` : key))
      .sort()
      .map((key) => `${key}:${shape((value as Record<string, unknown>)[key], path ? `${path}.${key}` : key)}`)
      .join(',')}}`;
  }
  return typeof value;
}

describe('DE/EN message contract', () => {
  it('keeps identical required nested structures in German and English', () => {
    expect(shape(messages.de)).toBe(shape(messages.en));
  });

  it('keeps the only optional legal notice explicit and language-specific', () => {
    expect(messages.en.legal.translationNotice).toBeTruthy();
    expect(messages.de.legal.translationNotice).toBeUndefined();
  });

  it('keeps tour and dashboard at root level, not inside seo', () => {
    for (const locale of ['de', 'en'] as const) {
      expect(messages[locale]).toHaveProperty('tour');
      expect(messages[locale]).toHaveProperty('dashboard');
      expect(messages[locale].seo).not.toHaveProperty('tour');
      expect(messages[locale].seo).not.toHaveProperty('dashboard');
      expect(Object.keys(messages[locale].seo)).toEqual([...SEO_KEYS]);
    }
  });

  it('keeps all required SEO keys and visible reportage metadata', () => {
    for (const locale of ['de', 'en'] as const) {
      for (const key of SEO_KEYS) {
        expect(messages[locale].seo[key].title.length).toBeGreaterThan(5);
        expect(messages[locale].seo[key].description.length).toBeGreaterThan(20);
      }
    }

    expect(messages.de.seo.reportageNotFound.title).toBe(
      'Reportage nicht gefunden — Mays-Reportagen',
    );
    expect(messages.en.seo.reportageNotFound.title).toBe(
      'Reportage not found — Mays-Reportagen',
    );
    expect(messages.de.seo.home.title).toBe('Mays-Reportagen — Geschichten, die bewegen.');
    expect(messages.en.seo.home.title).toBe('Mays-Reportagen — Stories that move.');
  });

  it('keeps localized tour and dashboard strings available', () => {
    expect(messages.de.tour['01a.banner.expanded']).toContain('DEMO-MODUS');
    expect(messages.de.tour['01a.banner.collapsed']).toBe('● DEMO [+]');
    expect(messages.en.tour['01a.banner.expanded']).toContain('DEMO-MODE');
    expect(messages.en.tour['01a.banner.collapsed']).toBe('● DEMO [+]');
    expect(messages.de.dashboard.demoMode).toBe('DEMO-MODUS');
    expect(messages.en.dashboard.demoMode).toBe('DEMO MODE');
  });
});
