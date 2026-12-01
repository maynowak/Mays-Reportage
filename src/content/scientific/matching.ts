import type {
  ChapterIndexEntry,
  KeywordEntry,
  ReferenceMatch,
  ScientificEntity,
  ScientificReference,
  SearchIntent,
} from './types';
import { scientificReferences } from './references';
import { keywordClusters, scientificEntities, scientificKeywords, searchIntents } from './keywords';

export function normalize(value: string): string {
  return value
    .toLocaleLowerCase('de-DE')
    .replaceAll('ä', 'ae')
    .replaceAll('ö', 'oe')
    .replaceAll('ü', 'ue')
    .replaceAll('ß', 'ss')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/\s+/g, ' ');
}

export function tokenize(value: string): string[] {
  const normalized = normalize(value);
  return normalized ? normalized.split(' ') : [];
}

function flattenStrings(value: unknown, out: string[] = []): string[] {
  if (typeof value === 'string') out.push(value);
  else if (Array.isArray(value)) for (const item of value) flattenStrings(item, out);
  else if (value && typeof value === 'object') {
    for (const item of Object.values(value as Record<string, unknown>)) flattenStrings(item, out);
  }
  return out;
}

export function buildChapterIndex(
  chapters: ReadonlyArray<{ id: string } & Record<string, unknown>>,
): ChapterIndexEntry[] {
  return chapters.map((chapter) => ({
    id: chapter.id,
    title: typeof chapter.title === 'string' ? chapter.title : chapter.id,
    text: flattenStrings(chapter).join(' '),
    sourceIds: Array.isArray(chapter.sourceIds) ? (chapter.sourceIds as string[]) : [],
  }));
}

function includesTerm(haystack: string, term: string): boolean {
  const normalizedTerm = normalize(term);
  if (!normalizedTerm) return false;
  return ` ${haystack} `.includes(` ${normalizedTerm} `) || haystack.includes(normalizedTerm);
}

function referenceTerms(reference: ScientificReference): string[] {
  return [
    ...reference.keywords.de,
    ...reference.keywords.en,
    ...reference.topics,
    ...reference.entities.map((entityId) => entityId.replaceAll('-', ' ')),
  ];
}

export function matchReferenceToChapter(
  reference: ScientificReference,
  chapter: ChapterIndexEntry,
): ReferenceMatch {
  const chapterText = normalize(`${chapter.title} ${chapter.text}`);
  const reasons: string[] = [];
  let score = 0;

  if (reference.relatedChapterIds.includes(chapter.id)) {
    score += 8;
    reasons.push(`explicit chapter link: ${chapter.id}`);
  }
  if (chapter.sourceIds.includes(reference.id)) {
    score += 8;
    reasons.push(`chapter cites source ${reference.id}`);
  }

  for (const keyword of reference.keywords.de.concat(reference.keywords.en)) {
    if (includesTerm(chapterText, keyword)) {
      score += 2;
      reasons.push(`keyword: ${keyword}`);
    }
  }
  for (const entityId of reference.entities) {
    const entity = scientificEntities.find((item) => item.id === entityId);
    if (!entity) continue;
    const names = [entity.nameDe, entity.nameEn, ...entity.aliases];
    if (names.some((name) => includesTerm(chapterText, name))) {
      score += 3;
      reasons.push(`entity: ${entity.nameDe}`);
    }
  }
  for (const topic of reference.topics) {
    if (includesTerm(chapterText, topic.replaceAll('-', ' '))) {
      score += 1;
      reasons.push(`topic: ${topic}`);
    }
  }

  return {
    referenceId: reference.id,
    chapterId: chapter.id,
    score: Math.min(100, score * 4),
    reasons: [...new Set(reasons)].slice(0, 12),
  };
}

export function buildReferenceMatches(
  references: readonly ScientificReference[],
  chapters: readonly ChapterIndexEntry[],
): ReferenceMatch[] {
  const matches: ReferenceMatch[] = [];
  for (const reference of references) {
    for (const chapter of chapters) {
      const match = matchReferenceToChapter(reference, chapter);
      if (match.score > 0) matches.push(match);
    }
  }
  return matches.sort(
    (a, b) =>
      a.chapterId.localeCompare(b.chapterId) ||
      b.score - a.score ||
      a.referenceId.localeCompare(b.referenceId),
  );
}

export function matchReferences(
  first: ScientificReference,
  second: ScientificReference,
): { score: number; reasons: string[] } {
  const reasons: string[] = [];
  let score = 0;
  const sharedTopics = first.topics.filter((topic) => second.topics.includes(topic));
  const sharedEntities = first.entities.filter((entity) => second.entities.includes(entity));
  const secondTerms = new Set(referenceTerms(second).map(normalize));
  const sharedKeywords = referenceTerms(first).filter((term) => secondTerms.has(normalize(term)));
  score += sharedTopics.length * 3 + sharedEntities.length * 4 + sharedKeywords.length * 2;
  if (sharedTopics.length) reasons.push(`topics: ${sharedTopics.join(', ')}`);
  if (sharedEntities.length) reasons.push(`entities: ${sharedEntities.join(', ')}`);
  if (sharedKeywords.length) reasons.push(`keywords: ${[...new Set(sharedKeywords)].slice(0, 8).join(', ')}`);
  if (first.relatedReferenceIds.includes(second.id)) {
    score += 6;
    reasons.push(`explicit reference link: ${second.id}`);
  }
  return { score: Math.min(100, score * 2), reasons };
}

export function findReferencesForQuery(
  query: string,
  locale: 'de' | 'en',
  references: readonly ScientificReference[] = scientificReferences,
): Array<{ reference: ScientificReference; score: number; reasons: string[] }> {
  const normalizedQuery = normalize(query);
  if (!normalizedQuery) return [];
  return references
    .map((reference) => {
      const terms = reference.keywords[locale].concat(reference.topics, reference.entities);
      const reasons = terms.filter((term) => normalizedQuery.includes(normalize(term)) || normalize(term).includes(normalizedQuery));
      return { reference, score: Math.min(100, reasons.length * 20), reasons };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.reference.id.localeCompare(b.reference.id));
}

export function matchAcrossLanguages(
  term: string,
  keywords: readonly KeywordEntry[] = scientificKeywords,
): KeywordEntry[] {
  const normalized = normalize(term);
  return keywords.filter((entry) =>
    entry.de.concat(entry.en).some((candidate) => normalize(candidate).includes(normalized)),
  );
}

export interface RegistryValidation {
  errors: string[];
  warnings: string[];
}

export function validateScientificRegistry(
  references: readonly ScientificReference[] = scientificReferences,
  entities: readonly ScientificEntity[] = scientificEntities,
  keywords: readonly KeywordEntry[] = scientificKeywords,
  intents: readonly SearchIntent[] = searchIntents,
  chapters: readonly ChapterIndexEntry[] = [],
): RegistryValidation {
  const errors: string[] = [];
  const warnings: string[] = [];
  const referenceIds = new Set<string>();
  const urls = new Set<string>();
  const entityIds = new Set(entities.map((entity) => entity.id));
  const intentIds = new Set(intents.map((intent) => intent.id));
  const chapterIds = new Set(chapters.map((chapter) => chapter.id));

  for (const reference of references) {
    if (referenceIds.has(reference.id)) errors.push(`duplicate reference id: ${reference.id}`);
    referenceIds.add(reference.id);
    if (urls.has(reference.url)) errors.push(`duplicate reference url: ${reference.url}`);
    urls.add(reference.url);
    if (!reference.keywords.de.length || !reference.keywords.en.length) {
      errors.push(`${reference.id}: missing DE or EN keywords`);
    }
    for (const locale of ['de', 'en'] as const) {
      for (const intentId of reference.searchIntents[locale]) {
        if (!intentIds.has(intentId)) {
          errors.push(`${reference.id}: unknown search intent ${intentId} (${locale})`);
        }
      }
    }
    const deIntents = [...new Set(reference.searchIntents.de)].sort().join('|');
    const enIntents = [...new Set(reference.searchIntents.en)].sort().join('|');
    if (deIntents !== enIntents) {
      errors.push(`${reference.id}: DE/EN search intents differ`);
    }
    if (!reference.editorialSummary.de || !reference.editorialSummary.en) {
      errors.push(`${reference.id}: missing DE or EN editorial summary`);
    }
    for (const related of reference.relatedReferenceIds) {
      if (related === reference.id) errors.push(`${reference.id}: self-reference`);
      else if (!references.some((item) => item.id === related)) {
        errors.push(`${reference.id}: unknown related reference ${related}`);
      }
    }
    if (chapters.length) {
      for (const chapterId of reference.relatedChapterIds) {
        if (!chapterIds.has(chapterId)) errors.push(`${reference.id}: unknown chapter ${chapterId}`);
      }
    }
  }

  for (const keyword of keywords) {
    if (!keywordClusters.includes(keyword.cluster as (typeof keywordClusters)[number])) {
      errors.push(`${keyword.id}: unknown cluster ${keyword.cluster}`);
    }
    if (!keyword.de.length || !keyword.en.length) errors.push(`${keyword.id}: missing DE or EN term`);
    for (const referenceId of keyword.references) {
      if (!referenceIds.has(referenceId)) errors.push(`${keyword.id}: unknown reference ${referenceId}`);
    }
    for (const entityId of keyword.entities) {
      if (!entityIds.has(entityId)) errors.push(`${keyword.id}: unknown entity ${entityId}`);
    }
    for (const intentId of keyword.intents) {
      if (!intentIds.has(intentId)) errors.push(`${keyword.id}: unknown intent ${intentId}`);
    }
  }

  for (const intent of intents) {
    for (const cluster of intent.clusters) {
      if (!keywordClusters.includes(cluster as (typeof keywordClusters)[number])) {
        errors.push(`${intent.id}: unknown cluster ${cluster}`);
      }
    }
    for (const referenceId of intent.referenceIds) {
      if (!referenceIds.has(referenceId)) errors.push(`${intent.id}: unknown reference ${referenceId}`);
    }
    if (chapters.length) {
      for (const chapterId of intent.chapterIds) {
        if (!chapterIds.has(chapterId)) errors.push(`${intent.id}: unknown chapter ${chapterId}`);
      }
    }
  }

  if (chapters.length) {
    const matches = buildReferenceMatches(references, chapters);
    for (const reference of references) {
      if (!matches.some((match) => match.referenceId === reference.id)) {
        warnings.push(`${reference.id}: no chapter match`);
      }
    }
  }

  return { errors, warnings };
}

export { scientificReferences, scientificEntities, scientificKeywords, searchIntents };
