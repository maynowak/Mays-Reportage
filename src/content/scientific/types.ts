export type ScientificReferenceType =
  | 'study'
  | 'systematic-review'
  | 'guideline'
  | 'reportage'
  | 'documentary'
  | 'patient-information'
  | 'institutional-publication'
  | 'regulatory-document';

export type VerificationStatus =
  | 'verified'
  | 'partially-verified'
  | 'unavailable'
  | 'requires-review';

export type MedicalReviewStatus =
  | 'not-required'
  | 'requires-medical-review'
  | 'medically-reviewed';

export interface ScientificReference {
  id: string;
  originalTitle: string;
  authors?: string[];
  institution?: string;
  publicationDate?: string;
  url: string;
  doi?: string;
  type: ScientificReferenceType;
  topics: string[];
  entities: string[];
  keywords: { de: string[]; en: string[] };
  searchIntents: { de: string[]; en: string[] };
  editorialSummary: { de: string; en: string };
  evidenceLevel: string;
  relatedChapterIds: string[];
  relatedReferenceIds: string[];
  verifiedAt: string;
  verificationStatus: VerificationStatus;
  medicalReviewStatus: MedicalReviewStatus;
}

export interface ScientificEntity {
  id: string;
  nameDe: string;
  nameEn: string;
  type: 'pathogen' | 'resistance' | 'institution' | 'place' | 'concept';
  aliases: string[];
  relatedReferenceIds: string[];
}

export interface KeywordEntry {
  id: string;
  cluster: string;
  de: string[];
  en: string[];
  intents: string[];
  entities: string[];
  references: string[];
}

export interface SearchIntent {
  id: string;
  questionDe: string;
  questionEn: string;
  clusters: string[];
  chapterIds: string[];
  referenceIds: string[];
}

export interface ChapterIndexEntry {
  id: string;
  title: string;
  text: string;
  sourceIds: string[];
}

export interface ReferenceMatch {
  referenceId: string;
  chapterId: string;
  score: number;
  reasons: string[];
}
