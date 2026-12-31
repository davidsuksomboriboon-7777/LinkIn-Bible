import { Bookmark, Feather, Link2, RefreshCw, Search, X } from 'lucide-react';
import { FormEvent, useMemo, useRef, useState } from 'react';
import { MOODS } from '../data/moods';
import type { Translations } from '../i18n/translations';
import { matchVersesFromFeeling } from '../services/keywordMatcher';
import {
  getVerseByUsfm,
  resolveVerseRecord,
  selectMoodVerses,
} from '../services/youVersionService';
import type {
  BilingualVerseRecord,
  Language,
  ResolvedVerse,
  VerseCountOption,
} from '../types/bible';
import { ShareVerseModal } from './ShareVerseModal';
import { VerseCard } from './VerseCard';

const VERSE_COUNTS: VerseCountOption[] = [1, 3, 5, 10];
const HERO_IMAGE_PATH = '/src/assets/images/sanctuary_morning_light_1798678497935.jpg';

interface TodayViewProps {
  language: Language;
  t: Translations;
  savedUsfms: string[];
  onToggleSave: (usfm: string) => void;
  onPracticeShama: (verse: ResolvedVerse) => void;
}

function getTimeOfDayGreeting(t: Translations): string {
  const hour = new Date().getHours();
  if (hour < 12) return t.greetings.morning;
  if (hour < 18) return t.greetings.afternoon;
  return t.greetings.evening;
}

export function TodayView({
  language,
  t,
  savedUsfms,
  onToggleSave,
  onPracticeShama,
}: TodayViewProps) {
  const [feelingInput, setFeelingInput] = useState<string>('');
  const [submittedQuery, setSubmittedQuery] = useState<string>('');
  const [verseCount, setVerseCount] = useState<VerseCountOption>(3);
  const [activeCount, setActiveCount] = useState<VerseCountOption>(3);
  const [shuffleSeed, setShuffleSeed] = useState<number>(0);
  const [feedMode, setFeedMode] = useState<'matched' | 'saved'>('matched');
  const [shareTarget, setShareTarget] = useState<ResolvedVerse | null>(null);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const resultsRef = useRef<HTMLDivElement | null>(null);

  const matchResult = useMemo(() => {
    if (!submittedQuery.trim()) return null;
    return matchVersesFromFeeling(submittedQuery, activeCount, shuffleSeed);
  }, [submittedQuery, activeCount, shuffleSeed]);

  const resolvedMatchedVerses: ResolvedVerse[] = useMemo(() => {
    if (matchResult) {
      return matchResult.verses.map(({ record, matchedTerms }) => ({
        ...resolveVerseRecord(record, language),
        matchedKeywords: matchedTerms,
      }));
    }
    // Calm default daily encouragement before the user types a feeling
    return selectMoodVerses('peaceful', activeCount, shuffleSeed).map((rec) =>
      resolveVerseRecord(rec, language)
    );
  }, [matchResult, activeCount, shuffleSeed, language]);

  const resolvedSavedVerses: ResolvedVerse[] = useMemo(() => {
    return savedUsfms
      .map((usfm) => getVerseByUsfm(usfm))
      .filter((r): r is BilingualVerseRecord => Boolean(r))
      .map((rec) => resolveVerseRecord(rec, language));
  }, [savedUsfms, language]);

  const linkedThemeLabels = useMemo(() => {
    if (!matchResult) return [];
    return matchResult.primaryMoods
      .map((id) => MOODS.find((m) => m.id === id)?.label[language])
      .filter((label): label is string => Boolean(label));
  }, [matchResult, language]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = feelingInput.trim();
    const isSameSearch = cleaned === submittedQuery && verseCount === activeCount;
    setSubmittedQuery(cleaned);
    setActiveCount(verseCount);
    setFeedMode('matched');

    if (isSameSearch) {
      setShuffleSeed((s) => s + 1);
    } else {
      setShuffleSeed(0);
    }

    if (window.innerWidth < 1024 && resultsRef.current) {
      window.setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  };

  const handleClearInput = () => {
    setFeelingInput('');
    setSubmittedQuery('');
    setShuffleSeed(0);
    inputRef.current?.focus();
  };

  const handleCountSelect = (count: VerseCountOption) => {
    setVerseCount(count);
    setActiveCount(count);
  };

  const handleShuffleSet = () => {
    setShuffleSeed((s) => s + 1);
  };

  const displayedVerses = feedMode === 'saved' ? resolvedSavedVerses : resolvedMatchedVerses;
  const totalPoolCount = matchResult ? matchResult.totalPoolCount : 10;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-9 pb-28">
      {/* Sanctuary Hero + Free-Text Feeling Bar */}
      <section className="relative overflow-hidden rounded-3xl border border-[#E8E1D3] bg-[#F5EFE3] mb-8 sm:mb-10">
        {!heroImgFailed ? (
          <img
            src={HERO_IMAGE_PATH}
            alt="Warm morning sunlight streaming over pale limestone and linen"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgFailed(true)}
            className="absolute inset-0 w-full h-full object-cover object-center opacity-50"
          />
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[#FBF4E4] via-[#F5EFE3] to-[#EAE0CC]"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#FAF8F3]/92 via-[#FAF8F3]/86 to-[#FAF8F3]/95"
        />

        <div className="relative px-5 py-7 sm:px-10 sm:py-10">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm font-medium text-[#96681F] mb-2">
              {getTimeOfDayGreeting(t)} · {t.today.kicker}
            </p>
            <h1
              className={`font-scripture text-[#162238] text-balance tracking-tight ${
                language === 'th'
                  ? 'text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.28] font-semibold'
                  : 'text-4xl sm:text-5xl lg:text-[3.25rem] leading-[1.1] font-semibold'
              }`}
            >
              {t.today.heading}
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-[#4E5B73] leading-relaxed max-w-2xl">
              {t.today.subheading}
            </p>
          </div>

          {/* Feeling Input Bar (No choice buttons — type freely) */}
          <form onSubmit={handleSubmit} className="mt-6 sm:mt-7">
            <div className="bg-white rounded-2xl border border-[#DFD6C5] focus-within:border-[#B7832F] focus-within:ring-2 focus-within:ring-[#B7832F]/15 transition-all p-2 sm:p-2.5">
              {/* Text Bar Row */}
              <div className="flex items-center gap-2.5 px-2.5 sm:px-3">
                <Feather
                  className="w-5 h-5 text-[#96681F] shrink-0"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <input
                  ref={inputRef}
                  type="text"
                  value={feelingInput}
                  onChange={(e) => setFeelingInput(e.target.value)}
                  placeholder={t.today.inputPlaceholder}
                  aria-label={t.today.inputAriaLabel}
                  className="w-full min-h-[48px] bg-transparent text-[#162238] placeholder:text-[#8B95A6] text-[15px] sm:text-base focus:outline-none"
                />
                {feelingInput && (
                  <button
                    type="button"
                    onClick={handleClearInput}
                    aria-label={t.today.clearInput}
                    className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-[#768297] hover:text-[#162238] hover:bg-[#FAF8F3] transition-colors shrink-0 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Integrated Controls Bar: Verse Count + Find Verses CTA */}
              <div className="mt-2 pt-2.5 border-t border-[#F2ECE0] px-1.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center justify-between sm:justify-start gap-3">
                  <span className="text-xs font-medium text-[#768297] whitespace-nowrap pl-1">
                    {t.today.verseCountLabel}
                  </span>
                  <div
                    role="group"
                    aria-label={t.today.verseCountLabel}
                    className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#FAF8F3] border border-[#ECE5D8]"
                  >
                    {VERSE_COUNTS.map((count) => {
                      const isSelected = verseCount === count;
                      return (
                        <button
                          key={count}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => handleCountSelect(count)}
                          className={`min-h-[36px] min-w-[40px] px-2.5 rounded-lg text-xs sm:text-sm font-semibold tabular-nums transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#B7832F] ${
                            isSelected
                              ? 'bg-[#162238] text-[#FAF8F3]'
                              : 'text-[#4E5B73] hover:text-[#162238] hover:bg-white'
                          }`}
                        >
                          {count}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="submit"
                  className="min-h-[44px] px-6 py-2.5 rounded-xl bg-[#B7832F] hover:bg-[#9F6F22] active:scale-[0.99] text-white font-semibold text-sm transition-all duration-150 inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#162238]"
                >
                  <Search className="w-4 h-4" aria-hidden="true" />
                  <span>{t.today.findVersesBtn}</span>
                </button>
              </div>
            </div>
          </form>

          {/* Compact Mobile Keyword Summary Strip (unboxed text, zero pills) */}
          {matchResult && (
            <div className="mt-4 pt-3.5 border-t border-[#E6DCC9]/80 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-[13px] lg:hidden">
              {matchResult.extractedKeywords.length > 0 ? (
                <div className="flex items-center flex-wrap gap-x-2 gap-y-1">
                  <span className="inline-flex items-center gap-1.5 text-[#768297]">
                    <Link2 className="w-3.5 h-3.5 text-[#96681F]" aria-hidden="true" />
                    <span>{t.today.keywordsLabel}:</span>
                  </span>
                  {matchResult.extractedKeywords.map((kw, idx) => (
                    <span key={kw.term} className="inline-flex items-center gap-2">
                      <span className="font-semibold text-[#96681F]">{kw.term}</span>
                      {idx < matchResult.extractedKeywords.length - 1 && (
                        <span className="text-[#C8BCA4]" aria-hidden="true">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-[#4E5B73]">{t.today.fallbackNote}</p>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Main Content Grid: Verse Feed + Keyword Link Companion Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Primary Column: Matched Encouraging Verses */}
        <section ref={resultsRef} className="lg:col-span-8 scroll-mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
            <div>
              <h2 className="font-scripture text-2xl sm:text-[1.85rem] font-semibold text-[#162238] leading-snug">
                {feedMode === 'saved'
                  ? t.today.savedFilterSaved
                  : matchResult
                    ? t.today.resultsHeadingMatched
                    : t.today.resultsHeadingDefault}
              </h2>
              <p className="text-xs sm:text-sm text-[#768297] mt-1 tabular-nums">
                {feedMode === 'saved'
                  ? `${resolvedSavedVerses.length} ${t.today.verseUnit}`
                  : t.today.resultsShowing(resolvedMatchedVerses.length, totalPoolCount)}
              </p>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-auto">
              {/* Interactive Feed Filter Switch */}
              <div className="inline-flex items-center p-1 rounded-xl bg-[#F4EFE5] border border-[#E8E1D3]">
                <button
                  type="button"
                  onClick={() => setFeedMode('matched')}
                  className={`min-h-[36px] px-3.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    feedMode === 'matched'
                      ? 'bg-white text-[#162238]'
                      : 'text-[#4E5B73] hover:text-[#162238]'
                  }`}
                >
                  {t.today.savedFilterAll}
                </button>
                <button
                  type="button"
                  onClick={() => setFeedMode('saved')}
                  className={`min-h-[36px] px-3.5 rounded-lg text-xs font-medium whitespace-nowrap inline-flex items-center gap-1.5 transition-colors cursor-pointer tabular-nums ${
                    feedMode === 'saved'
                      ? 'bg-white text-[#162238]'
                      : 'text-[#4E5B73] hover:text-[#162238]'
                  }`}
                >
                  <Bookmark className="w-3.5 h-3.5 text-[#96681F]" aria-hidden="true" />
                  <span>
                    {t.today.savedFilterSaved} ({savedUsfms.length})
                  </span>
                </button>
              </div>

              {feedMode === 'matched' && activeCount < totalPoolCount && (
                <button
                  type="button"
                  onClick={handleShuffleSet}
                  title={t.today.refreshVersesBtn}
                  className="min-h-[44px] px-3.5 rounded-xl border border-[#E8E1D3] bg-white hover:bg-[#FAF8F3] text-[#4E5B73] hover:text-[#162238] text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-[#96681F]" aria-hidden="true" />
                  <span className="hidden sm:inline">{t.today.refreshVersesBtn}</span>
                </button>
              )}
            </div>
          </div>

          {displayedVerses.length === 0 ? (
            <div className="bg-white rounded-3xl border border-[#E8E1D3] p-10 text-center">
              <p className="font-scripture text-xl font-semibold text-[#162238]">
                {feedMode === 'saved' ? t.today.savedFilterSaved : t.today.emptyPromptTitle}
              </p>
              <p className="text-sm text-[#4E5B73] mt-2 max-w-md mx-auto leading-relaxed">
                {feedMode === 'saved' ? t.today.noSavedYet : t.today.emptyPromptBody}
              </p>
            </div>
          ) : (
            <div className="space-y-4 sm:space-y-5">
              {displayedVerses.map((verse, idx) => (
                <VerseCard
                  key={`${verse.usfm}-${feedMode}-${submittedQuery}-${shuffleSeed}`}
                  verse={verse}
                  index={idx}
                  language={language}
                  t={t}
                  isSaved={savedUsfms.includes(verse.usfm)}
                  onToggleSave={onToggleSave}
                  onPracticeShama={onPracticeShama}
                  onOpenShare={setShareTarget}
                />
              ))}
            </div>
          )}
        </section>

        {/* Right Editorial Companion Column: Extracted Keywords & Theme Summary */}
        <aside className="lg:col-span-4 lg:sticky lg:top-20 space-y-5">
          <div className="bg-[#F6F1E7] rounded-3xl border border-[#E8E1D3] p-6 sm:p-7">
            <div className="flex items-center gap-2 text-xs font-medium text-[#96681F] mb-2">
              <Link2 className="w-4 h-4" aria-hidden="true" />
              <span>{t.today.companionTitle}</span>
            </div>

            {matchResult ? (
              <div className="space-y-5">
                <div>
                  <p className="text-xs text-[#768297] mb-1">{t.today.yourFeelingLabel}</p>
                  <p className="font-scripture text-lg text-[#162238] leading-relaxed">
                    “{matchResult.query}”
                  </p>
                </div>

                {matchResult.extractedKeywords.length > 0 && (
                  <div className="pt-4 border-t border-[#E6DEC9]">
                    <p className="text-xs text-[#768297] mb-2">
                      {t.today.keywordsLabel}
                    </p>
                    <p className="text-sm font-semibold text-[#96681F] leading-relaxed">
                      {matchResult.extractedKeywords.map((kw) => kw.term).join(' · ')}
                    </p>
                  </div>
                )}

                {linkedThemeLabels.length > 0 && (
                  <div className="pt-4 border-t border-[#E6DEC9]">
                    <p className="text-xs text-[#768297] mb-1.5">
                      {t.today.linkedThemeLabel}
                    </p>
                    <p className="text-sm font-medium text-[#162238]">
                      {linkedThemeLabels.join(' · ')}
                    </p>
                  </div>
                )}

                {matchResult.usedFallback && (
                  <p className="pt-4 border-t border-[#E6DEC9] text-xs text-[#4E5B73] leading-relaxed">
                    {t.today.fallbackNote}
                  </p>
                )}
              </div>
            ) : (
              <p className="text-sm text-[#4E5B73] leading-relaxed mt-1">
                {t.today.companionBody}
              </p>
            )}

            <p className="mt-6 pt-4 border-t border-[#E6DEC9] text-[11px] text-[#768297]">
              {t.today.youversionSource}
            </p>
          </div>
        </aside>
      </div>

      {/* Shareable Scripture Card Modal */}
      <ShareVerseModal
        verse={shareTarget ? resolveVerseRecord(shareTarget.record, language) : null}
        language={language}
        t={t}
        onClose={() => setShareTarget(null)}
      />
    </div>
  );
}
