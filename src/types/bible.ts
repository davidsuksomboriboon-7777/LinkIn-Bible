export type Language = 'en' | 'th';

export type AppTab = 'today' | 'shama' | 'community';

export type MoodId =
  | 'anxious'
  | 'sad'
  | 'exhausted'
  | 'grateful'
  | 'confused'
  | 'peaceful'
  | 'lonely'
  | 'hopeful';

export type VerseCountOption = 1 | 3 | 5 | 10;

export interface MoodDefinition {
  id: MoodId;
  label: Record<Language, string>;
  subtitle: Record<Language, string>;
  reflectionPrompt: Record<Language, string>;
}

/**
 * Mirrors the YouVersion Platform REST API v1 passage payload:
 * GET https://api.youversion.com/v1/bibles/{bible_id}/passages/{passage_id}
 * See https://developers.youversion.com/api-usage
 */
export interface YouVersionPassagePayload {
  /** Canonical USFM passage identifier (e.g. "PHP.4.6-7") */
  id: string;
  /** Bible version ID in YouVersion (e.g. 3034 = BSB, 174 = THSV11) */
  bible_id: number;
  /** Human-readable version abbreviation */
  version_abbreviation: string;
  /** Localized Scripture reference (e.g. "Philippians 4:6–7" or "ฟีลิปปี 4:6–7") */
  reference: string;
  /** Plain-text Scripture content */
  content: string;
  /** Direct reference link to YouVersion Bible.com */
  youversion_url: string;
}

export interface BilingualVerseRecord {
  /** Canonical USFM passage ID used by YouVersion API */
  usfm: string;
  moodId: MoodId;
  en: {
    bible_id: number;
    version: string;
    reference: string;
    content: string;
  };
  th: {
    bible_id: number;
    version: string;
    reference: string;
    content: string;
  };
  meditationNote: Record<Language, string>;
}

export interface ResolvedVerse {
  usfm: string;
  moodId: MoodId;
  passage: YouVersionPassagePayload;
  meditationNote: string;
  /** Keywords from the user's input that linked to this verse */
  matchedKeywords?: string[];
  /** Both localized payloads preserved for instant language toggling */
  record: BilingualVerseRecord;
}

export interface ExtractedKeyword {
  /** Exact matched phrase from user input (or normalized form) */
  term: string;
  moods: MoodId[];
  boostUsfms?: string[];
}

export interface KeywordMatchResult {
  query: string;
  extractedKeywords: ExtractedKeyword[];
  primaryMoods: MoodId[];
  verses: Array<{
    record: BilingualVerseRecord;
    matchedTerms: string[];
  }>;
  totalPoolCount: number;
  usedFallback: boolean;
}
