#!/usr/bin/env node
/**
 * Exports the scientific registries and deterministic reference/chapter matches
 * to JSON evidence under docs/reports/assets/.
 */
import { build } from 'esbuild';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const OUT = join(ROOT, 'docs', 'reports', 'assets', 'MAYS-REPORTAGEN-SEO-SCIENTIFIC-REACH-01');

const entry = `
import {
  scientificReferences,
  scientificEntities,
  scientificKeywords,
  searchIntents,
  keywordClusters,
  buildChapterIndex,
  buildReferenceMatches,
  validateScientificRegistry,
} from './src/content/scientific/index.ts';
import { phagenStory } from './src/content/stories/bakteriophagen.story.ts';

const chapters = buildChapterIndex(
  phagenStory.chapters.map((chapter) => ({
    id: chapter.id,
    title: chapter.title,
    lead: chapter.lead,
    text: JSON.stringify(chapter),
    sourceIds: 'sourceIds' in chapter && Array.isArray(chapter.sourceIds) ? chapter.sourceIds : [],
  })),
);
const validation = validateScientificRegistry(
  scientificReferences,
  scientificEntities,
  scientificKeywords,
  searchIntents,
  chapters,
);
export const data = {
  scientificReferences,
  scientificEntities,
  scientificKeywords,
  searchIntents,
  keywordClusters,
  chapters,
  matches: buildReferenceMatches(scientificReferences, chapters),
  validation,
};
`;

const result = await build({
  stdin: { contents: entry, resolveDir: ROOT, loader: 'ts' },
  bundle: true,
  write: false,
  platform: 'node',
  format: 'esm',
  target: 'node22',
  logLevel: 'silent',
});

const moduleUrl = `data:text/javascript;base64,${Buffer.from(result.outputFiles[0].text).toString('base64')}`;
const { data } = await import(moduleUrl);
mkdirSync(OUT, { recursive: true });

const writeJson = (name, value) =>
  writeFileSync(join(OUT, name), `${JSON.stringify(value, null, 2)}\n`, 'utf8');

writeJson('scientific-reference-registry.json', data.scientificReferences);
writeJson('semantic-keyword-registry.json', {
  clusters: data.keywordClusters,
  keywords: data.scientificKeywords,
});
writeJson('entity-registry.json', data.scientificEntities);
writeJson('search-intent-mapping.json', data.searchIntents);
writeJson('reference-matching.json', {
  chapters: data.chapters.map(({ id, title }) => ({ id, title })),
  matches: data.matches,
});
writeJson(
  'source-verification.json',
  data.scientificReferences.map((reference) => ({
    id: reference.id,
    url: reference.url,
    doi: reference.doi ?? null,
    publicationDate: reference.publicationDate ?? null,
    verificationStatus: reference.verificationStatus,
    verifiedAt: reference.verifiedAt,
    medicalReviewStatus: reference.medicalReviewStatus,
  })),
);

console.log(
  `Scientific evidence written to ${OUT}: ${data.scientificReferences.length} references, ` +
    `${data.scientificKeywords.length} keyword entries, ${data.scientificEntities.length} entities, ` +
    `${data.searchIntents.length} intents, ${data.matches.length} matches, ` +
    `${data.validation.errors.length} validation errors.`,
);
