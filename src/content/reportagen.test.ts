import { describe, expect, it } from 'vitest';
import {
  getFeaturedReportage,
  getOtherReportagen,
  getReportage,
  getReportageEntry,
  getTranslationStatus,
  listPublishedReportagen,
  listUpcoming,
  reportageRegistry,
} from './reportagen';
import { phagenEntry } from './bakteriophagen';

describe('localized reportage registry', () => {
  it('keeps one editorial entry with a German and an English translation', () => {
    expect(reportageRegistry).toHaveLength(1);
    expect(phagenEntry.translations.de.status).toBe('published');
    expect(phagenEntry.translations.en.status).toBe('published');
  });

  it('features the Bakteriophagen story in both languages', () => {
    const de = getFeaturedReportage('de');
    const en = getFeaturedReportage('en');
    expect(de.slug).toBe('bakteriophagen');
    expect(en.slug).toBe('bacteriophages');
    expect(de.priority).toBeGreaterThanOrEqual(100);
    expect(en.priority).toBe(de.priority);
  });

  it('sorts published reportagen by priority descending per locale', () => {
    for (const locale of ['de', 'en'] as const) {
      const priorities = listPublishedReportagen(locale).map((reportage) => reportage.priority);
      expect(priorities).toEqual([...priorities].sort((a, b) => b - a));
    }
  });

  it('resolves locale-specific slugs without duplicating the reportage', () => {
    expect(getReportage('de', 'bakteriophagen')?.locale).toBe('de');
    expect(getReportage('en', 'bacteriophages')?.locale).toBe('en');
    expect(getReportage('en', 'bakteriophagen')).toBeUndefined();
    expect(getReportage('de', 'bacteriophages')).toBeUndefined();
    expect(getReportage('de', 'does-not-exist')).toBeUndefined();
  });

  it('excludes the current story from related stories', () => {
    expect(getOtherReportagen('de', 'bakteriophagen')).toHaveLength(0);
    expect(getOtherReportagen('en', 'bacteriophages')).toHaveLength(0);
  });

  it('reports translation status centrally', () => {
    expect(getTranslationStatus('bakteriophagen', 'de')).toBe('published');
    expect(getTranslationStatus('bakteriophagen', 'en')).toBe('published');
    expect(getTranslationStatus('does-not-exist', 'en')).toBe('missing');
  });

  it('shares the same 14 sources between both language versions', () => {
    const de = getFeaturedReportage('de');
    const en = getFeaturedReportage('en');
    expect(de.sources).toHaveLength(14);
    expect(en.sources).toBe(de.sources);
    expect(getReportageEntry('bakteriophagen')?.sources).toBe(de.sources);

    const sourceIds = de.sources.map((source) => source.id);
    expect(new Set(sourceIds).size).toBe(sourceIds.length);
    expect(sourceIds).toEqual([
      'S1',
      'S2',
      'S3',
      'S4',
      'S5',
      'S6',
      'S7',
      'S8',
      'S9',
      'S10',
      'S11',
      'S12',
      'S13',
      'S14',
    ]);
    de.sources.forEach((source) => {
      expect(source.url).toMatch(/^https:\/\//);
      expect(source.labelEn.length).toBeGreaterThan(10);
    });

    const s11 = de.sources.find((source) => source.id === 'S11');
    const s14 = de.sources.find((source) => source.id === 'S14');
    expect(s11?.labelEn).toContain('Rechtliche Grundlagen der Phagentherapie');
    expect(s14?.labelEn).toContain('Phagentherapie in Deutschland, Update 2025');
  });

  it('provides localized upcoming teasers without published links', () => {
    const de = listUpcoming('de');
    const en = listUpcoming('en');
    expect(de.length).toBeGreaterThan(0);
    expect(en.length).toBe(de.length);
    de.forEach((item) => {
      expect(item.title).toBeTruthy();
      expect(item.teaser).toBeTruthy();
    });
    en.forEach((item) => {
      expect(item.title).toBeTruthy();
      expect(item.teaser).toBeTruthy();
    });
    expect(de[0].title).not.toBe(en[0].title);
  });

  it('renders every section in both languages with heading and body copy', () => {
    for (const locale of ['de', 'en'] as const) {
      getFeaturedReportage(locale).sections.forEach((section) => {
        expect(section.id).toBeTruthy();
        expect(section.title).toBeTruthy();
        expect(section.paragraphs.length).toBeGreaterThan(0);
        expect(section.blocks.length).toBeGreaterThan(0);
      });
    }
  });

  it('marks translated quotations in the English story', async () => {
    const { phagenStoryEn } = await import('./stories/bakteriophagen.story.en');
    const intro = phagenStoryEn.chapters[0];
    expect(intro.kind).toBe('intro');
    expect(intro.kind === 'intro' ? intro.pullquote?.attribution : '').toContain(
      'translated from German',
    );
  });

  it('keeps the scientific caveat for 77.2 % and 61.3 % in English', () => {
    const en = getFeaturedReportage('en');
    const caveat = en.sections
      .flatMap((section) => section.blocks)
      .find(
        (block) =>
          block.kind === 'callout' && block.title.includes('not a general probability of cure'),
      );
    expect(caveat).toBeDefined();
    expect(caveat?.kind === 'callout' ? caveat.text : '').toContain('retrospective');
    expect(caveat?.kind === 'callout' ? caveat.text : '').toContain('documented infections');
  });
});
