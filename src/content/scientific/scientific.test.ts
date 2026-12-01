import { describe, expect, it } from 'vitest';
import {
  buildChapterIndex,
  buildReferenceMatches,
  findReferencesForQuery,
  matchAcrossLanguages,
  matchReferenceToChapter,
  matchReferences,
  normalize,
  scientificEntities,
  scientificKeywords,
  scientificReferences,
  searchIntents,
  validateScientificRegistry,
} from './index';
import { phagenStory } from '../stories/bakteriophagen.story';
import type { ChapterIndexEntry } from './types';

const chapters: ChapterIndexEntry[] = buildChapterIndex(
  phagenStory.chapters.map((chapter) => ({
    id: chapter.id,
    title: chapter.title,
    lead: chapter.lead,
    text: JSON.stringify(chapter),
    sourceIds: 'sourceIds' in chapter && Array.isArray(chapter.sourceIds) ? chapter.sourceIds : [],
  })),
);

describe('scientific reference registry', () => {
  it('keeps the existing S1–S14 IDs and adds only verified new references', () => {
    const ids = scientificReferences.map((reference) => reference.id);
    expect(ids.slice(0, 14)).toEqual([
      'S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7',
      'S8', 'S9', 'S10', 'S11', 'S12', 'S13', 'S14',
    ]);
    expect(new Set(ids).size).toBe(ids.length);
    expect(scientificReferences).toHaveLength(27);
    for (const reference of scientificReferences.slice(14)) {
      expect(['verified', 'partially-verified']).toContain(reference.verificationStatus);
      expect(reference.url).toMatch(/^https:\/\//);
    }
  });

  it('provides DE/EN summaries, keywords and provenance for every reference', () => {
    for (const reference of scientificReferences) {
      expect(reference.originalTitle.length).toBeGreaterThan(5);
      expect(reference.editorialSummary.de.length).toBeGreaterThan(20);
      expect(reference.editorialSummary.en.length).toBeGreaterThan(20);
      expect(reference.keywords.de.length).toBeGreaterThan(0);
      expect(reference.keywords.en.length).toBeGreaterThan(0);
      expect(reference.topics.length).toBeGreaterThan(0);
      expect(reference.verifiedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(['verified', 'partially-verified', 'unavailable', 'requires-review']).toContain(
        reference.verificationStatus,
      );
      expect(['not-required', 'requires-medical-review', 'medically-reviewed']).toContain(
        reference.medicalReviewStatus,
      );
    }
  });

  it('has no duplicate URLs, dangling relations or invalid cross-references', () => {
    const validation = validateScientificRegistry(
      scientificReferences,
      scientificEntities,
      scientificKeywords,
      searchIntents,
      chapters,
    );
    expect(validation.errors).toEqual([]);
  });

  it('uses only canonical search-intent IDs and keeps DE/EN intent lists aligned', () => {
    const intentIds = new Set(searchIntents.map((intent) => intent.id));
    for (const reference of scientificReferences) {
      for (const intentId of reference.searchIntents.de) expect(intentIds.has(intentId)).toBe(true);
      for (const intentId of reference.searchIntents.en) expect(intentIds.has(intentId)).toBe(true);
      expect([...reference.searchIntents.de].sort()).toEqual([...reference.searchIntents.en].sort());
    }
  });

  it('rejects dangling relations and duplicate URLs instead of silently accepting them', () => {
    const broken = [
      ...scientificReferences,
      {
        ...scientificReferences[0],
        id: 'S99',
        url: scientificReferences[0].url,
        relatedReferenceIds: ['S999'],
      },
    ];
    const validation = validateScientificRegistry(
      broken,
      scientificEntities,
      scientificKeywords,
      searchIntents,
      chapters,
    );
    expect(validation.errors).toEqual(
      expect.arrayContaining([
        'duplicate reference url: https://www.deutschlandfunk.de/die-wiederentdeckung-alte-wirkstoffe-gegen-neue-resistenzen-100.html',
        'S99: unknown related reference S999',
      ]),
    );
  });

  it('covers every keyword cluster and keeps DE/EN terms separate but paired', () => {
    const clusters = new Set(scientificKeywords.map((entry) => entry.cluster));
    expect(clusters.size).toBeGreaterThanOrEqual(14);
    for (const keyword of scientificKeywords) {
      expect(keyword.de.length).toBe(keyword.en.length);
      expect(keyword.intents.length).toBeGreaterThan(0);
    }
  });
});

describe('semantic matching engine', () => {
  it('normalizes German and English case/diacritics deterministically', () => {
    expect(normalize('Bakteriophagen-Übersicht')).toBe('bakteriophagen uebersicht');
    expect(normalize('Antibiotic Resistance')).toBe('antibiotic resistance');
  });

  it('matches a reference to a chapter with explicit reasons', () => {
    const s3 = scientificReferences.find((reference) => reference.id === 'S3')!;
    const chapter = chapters.find((entry) => entry.id === 'forschung')!;
    const match = matchReferenceToChapter(s3, chapter);
    expect(match.score).toBeGreaterThan(0);
    expect(match.reasons.length).toBeGreaterThan(0);
    expect(match.chapterId).toBe('forschung');
  });

  it('builds deterministic chapter-reference matches', () => {
    const first = buildReferenceMatches(scientificReferences, chapters);
    const second = buildReferenceMatches(scientificReferences, chapters);
    expect(second).toEqual(first);
    expect(first.length).toBeGreaterThan(20);
  });

  it('finds references by German and English query terms', () => {
    const de = findReferencesForQuery('Phagentherapie', 'de');
    const en = findReferencesForQuery('phage therapy', 'en');
    expect(de.some((entry) => entry.reference.id === 'S3')).toBe(true);
    expect(en.some((entry) => entry.reference.id === 'S3')).toBe(true);
  });

  it('maps synonyms across languages through the keyword registry', () => {
    const cross = matchAcrossLanguages('bacteriophage therapy');
    expect(cross.some((entry) => entry.id === 'phage-therapy')).toBe(true);
  });

  it('does not produce matches for clearly unrelated queries', () => {
    expect(findReferencesForQuery('Zahnschmerzen', 'de')).toEqual([]);
    expect(findReferencesForQuery('tax return', 'en')).toEqual([]);
    expect(matchAcrossLanguages('Impfstoff')).toEqual([]);
  });

  it('ranks an explicit chapter link above an incidental term match', () => {
    const s3 = scientificReferences.find((reference) => reference.id === 'S3')!;
    const forschung = matchReferenceToChapter(s3, chapters.find((entry) => entry.id === 'forschung')!);
    const teichwasser = matchReferenceToChapter(
      s3,
      chapters.find((entry) => entry.id === 'teichwasser')!,
    );
    expect(forschung.score).toBeGreaterThan(teichwasser.score);
  });

  it('links related references with evidence-based reasons without claiming efficacy', () => {
    const s3 = scientificReferences.find((reference) => reference.id === 'S3')!;
    const s4 = scientificReferences.find((reference) => reference.id === 'S4')!;
    const relation = matchReferences(s3, s4);
    expect(relation.score).toBeGreaterThan(0);
    expect(relation.reasons.length).toBeGreaterThan(0);
    expect(relation.reasons.join(' ')).not.toMatch(/heilung|cure|wirksamkeitsnachweis/i);
  });
});
