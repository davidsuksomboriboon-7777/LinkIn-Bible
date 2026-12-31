import { VERSES_CALM } from '../data/versesCalm';
import { VERSES_CONFUSED } from '../data/versesConfused';
import { VERSES_EXHAUSTED } from '../data/versesExhausted';
import { VERSES_GRATEFUL } from '../data/versesGrateful';
import { VERSES_HOPEFUL } from '../data/versesHopeful';
import { VERSES_LONELY } from '../data/versesLonely';
import { VERSES_SAD } from '../data/versesSad';
import type {
  BilingualVerseRecord,
  Language,
  MoodId,
  ResolvedVerse,
  VerseCountOption,
  YouVersionPassagePayload,
} from '../types/bible';

/**
 * YouVersion Platform API v1 Reference Constants
 * Documentation: https://developers.youversion.com/api-usage
 * Endpoint pattern: GET https://api.youversion.com/v1/bibles/{bible_id}/passages/{passage_id}
 */
export const YOUVERSION_API_BASE = 'https://api.youversion.com/v1';

export const YOUVERSION_BIBLE_IDS: Record<Language, { bible_id: number; abbreviation: string }> = {
  en: { bible_id: 3034, abbreviation: 'BSB' },
  th: { bible_id: 174, abbreviation: 'THSV11' },
};

export const ALL_BIBLE_VERSES: BilingualVerseRecord[] = [
  ...VERSES_CALM,
  ...VERSES_SAD,
  ...VERSES_EXHAUSTED,
  ...VERSES_GRATEFUL,
  ...VERSES_CONFUSED,
  ...VERSES_LONELY,
  ...VERSES_HOPEFUL,
];

export function buildYouVersionWebUrl(bibleId: number, usfm: string): string {
  return `https://www.bible.com/bible/${bibleId}/${encodeURIComponent(usfm)}`;
}

export function resolveVerseRecord(
  record: BilingualVerseRecord,
  language: Language
): ResolvedVerse {
  const localized = record[language];
  const passage: YouVersionPassagePayload = {
    id: record.usfm,
    bible_id: localized.bible_id,
    version_abbreviation: localized.version,
    reference: localized.reference,
    content: localized.content,
    youversion_url: buildYouVersionWebUrl(localized.bible_id, record.usfm),
  };

  return {
    usfm: record.usfm,
    moodId: record.moodId,
    passage,
    meditationNote: record.meditationNote[language],
    record,
  };
}

export function getVersesByMood(moodId: MoodId): BilingualVerseRecord[] {
  return ALL_BIBLE_VERSES.filter((v) => v.moodId === moodId);
}

export function getVerseByUsfm(usfm: string): BilingualVerseRecord | undefined {
  return ALL_BIBLE_VERSES.find((v) => v.usfm === usfm);
}

/**
 * Selects `count` verses for a mood.
 * Uses a clean offset/shuffle rotation so tapping "Draw another set" reveals fresh verses
 * from the 10-verse pool when count < 10.
 */
export function selectMoodVerses(
  moodId: MoodId,
  count: VerseCountOption,
  shuffleSeed = 0
): BilingualVerseRecord[] {
  const pool = getVersesByMood(moodId);
  if (count >= pool.length) {
    return pool.slice(0, count);
  }
  if (shuffleSeed === 0) {
    return pool.slice(0, count);
  }

  // Deterministic Fisher-Yates shuffle based on shuffleSeed so language switches stay synced
  const copy = [...pool];
  let seed = shuffleSeed * 2654435761;
  for (let i = copy.length - 1; i > 0; i--) {
    seed = (seed ^ (seed << 13)) >>> 0;
    seed = (seed ^ (seed >>> 17)) >>> 0;
    seed = (seed ^ (seed << 5)) >>> 0;
    const j = seed % (i + 1);
    const temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }
  return copy.slice(0, count);
}

/**
 * Drop-in adapter for live YouVersion Platform REST API v1 integration.
 * When a backend proxy / X-YVP-App-Key is configured in a future milestone,
 * swap `selectMoodVerses` to hydrate each USFM passage via this method.
 */
export async function fetchYouVersionPassageLive(
  bibleId: number,
  passageId: string,
  appKey: string
): Promise<YouVersionPassagePayload> {
  const response = await fetch(
    `${YOUVERSION_API_BASE}/bibles/${bibleId}/passages/${encodeURIComponent(passageId)}?format=text`,
    {
      headers: {
        'X-YVP-App-Key': appKey,
        Accept: 'application/json',
      },
    }
  );

  if (!response.ok) {
    throw new Error(`YouVersion API request failed (${response.status})`);
  }

  const data = (await response.json()) as {
    id: string;
    content: string;
    reference: string;
  };

  return {
    id: data.id,
    bible_id: bibleId,
    version_abbreviation: bibleId === 174 ? 'THSV11' : 'BSB',
    reference: data.reference,
    content: data.content,
    youversion_url: buildYouVersionWebUrl(bibleId, data.id),
  };
}
