import {
  ArrowLeft,
  AudioLines,
  ExternalLink,
  Pause,
  Play,
  Volume2,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { Translations } from '../i18n/translations';
import type { Language, ResolvedVerse } from '../types/bible';

const SHAMA_BG_IMAGE = '/src/assets/images/shama_still_water_1798678499603.jpg';

interface ShamaViewProps {
  selectedVerse: ResolvedVerse | null;
  language: Language;
  t: Translations;
  onGoToToday: () => void;
}

type BreathPhase = 'in' | 'hold' | 'out';

export function ShamaView({
  selectedVerse,
  language,
  t,
  onGoToToday,
}: ShamaViewProps) {
  const [isBreathing, setIsBreathing] = useState(false);
  const [phase, setPhase] = useState<BreathPhase>('in');
  const [bgFailed, setBgFailed] = useState(false);

  useEffect(() => {
    if (!isBreathing) {
      setPhase('in');
      return;
    }

    const order: BreathPhase[] = ['in', 'hold', 'out'];
    let idx = 0;
    const timer = window.setInterval(() => {
      idx = (idx + 1) % order.length;
      setPhase(order[idx]);
    }, 4000);

    return () => window.clearInterval(timer);
  }, [isBreathing]);

  const phaseText =
    phase === 'in'
      ? t.shama.breathingCueIn
      : phase === 'hold'
        ? t.shama.breathingCueHold
        : t.shama.breathingCueOut;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-9 pb-28">
      {/* Contemplative Sanctuary Header */}
      <section className="relative overflow-hidden rounded-3xl border border-[#263654]/20 bg-[#162238] text-[#FAF8F3] mb-8">
        {!bgFailed ? (
          <img
            src={SHAMA_BG_IMAGE}
            alt="Still lake water reflecting warm golden dawn light"
            referrerPolicy="no-referrer"
            onError={() => setBgFailed(true)}
            className="absolute inset-0 w-full h-full object-cover object-center opacity-55"
          />
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[#162238] via-[#223453] to-[#6E5327]"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#162238]/92 via-[#162238]/65 to-[#162238]/40"
        />

        <div className="relative px-6 py-9 sm:px-10 sm:py-12">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#E5BC74] mb-2">
            <AudioLines className="w-4 h-4" aria-hidden="true" />
            <span>{t.shama.kicker}</span>
          </div>
          <h1 className="font-scripture text-3xl sm:text-5xl font-semibold tracking-tight text-white text-balance">
            {t.shama.heading}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#E2E6EE] leading-relaxed max-w-2xl">
            {t.shama.subheading}
          </p>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
        {/* Main Meditation Focus Card */}
        <section className="lg:col-span-7 bg-white rounded-3xl border border-[#E8E1D3] p-6 sm:p-9">
          {selectedVerse ? (
            <div className="animate-fade-up">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#F2ECE0]">
                <span className="text-xs font-medium text-[#96681F]">
                  {t.shama.selectedVerseLabel}
                </span>
                <a
                  href={selectedVerse.passage.youversion_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#768297] hover:text-[#162238] inline-flex items-center gap-1 whitespace-nowrap transition-colors"
                >
                  <span>
                    {selectedVerse.passage.reference} · {selectedVerse.passage.version_abbreviation}
                  </span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>

              <blockquote
                className={`font-scripture text-[#162238] mt-7 mb-5 ${
                  language === 'th'
                    ? 'text-[1.35rem] sm:text-[1.55rem] leading-[1.9] font-medium'
                    : 'text-[1.6rem] sm:text-[1.85rem] leading-[1.5] font-medium'
                }`}
              >
                “{selectedVerse.passage.content}”
              </blockquote>

              <p className="text-sm text-[#4E5B73] leading-relaxed mb-7">
                {selectedVerse.meditationNote}
              </p>

              {/* Calm Breathing Pause Preview */}
              <div className="rounded-2xl bg-[#FAF8F3] border border-[#ECE5D8] p-5 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
                      <span
                        aria-hidden="true"
                        className={`absolute inset-0 rounded-full bg-[#E5BC74]/35 ${
                          isBreathing ? 'animate-breathe' : ''
                        }`}
                      />
                      <span className="relative w-8 h-8 rounded-full bg-[#162238] text-[#E5BC74] flex items-center justify-center">
                        <Volume2 className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#162238]">
                        {t.shama.breathingTitle}
                      </p>
                      <p className="text-xs sm:text-sm text-[#4E5B73] mt-0.5">
                        {isBreathing ? phaseText : selectedVerse.passage.reference}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsBreathing((prev) => !prev)}
                    className="min-h-[44px] px-5 py-2 rounded-xl bg-[#162238] hover:bg-[#233352] text-[#FAF8F3] text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                  >
                    {isBreathing ? (
                      <>
                        <Pause className="w-4 h-4 text-[#E5BC74]" aria-hidden="true" />
                        <span>{t.shama.stopQuietPause}</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 text-[#E5BC74]" aria-hidden="true" />
                        <span>{t.shama.startQuietPause}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#F2ECE0]">
                <button
                  type="button"
                  onClick={onGoToToday}
                  className="min-h-[44px] text-sm font-medium text-[#96681F] hover:text-[#162238] inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>{t.shama.chooseAnotherBtn}</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="py-8 text-center">
              <div className="w-14 h-14 rounded-2xl bg-[#FBF4E4] border border-[#E8D7B2] text-[#96681F] flex items-center justify-center mx-auto mb-5">
                <AudioLines className="w-6 h-6" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <h2 className="font-scripture text-2xl sm:text-3xl font-semibold text-[#162238]">
                {t.shama.noVerseTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#4E5B73] mt-3 max-w-md mx-auto leading-relaxed">
                {t.shama.noVerseBody}
              </p>
              <button
                type="button"
                onClick={onGoToToday}
                className="mt-6 min-h-[46px] px-6 py-2.5 rounded-xl bg-[#162238] hover:bg-[#233352] text-[#FAF8F3] text-sm font-medium inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors cursor-pointer"
              >
                <span>{t.shama.browseTodayBtn}</span>
              </button>
            </div>
          )}
        </section>

        {/* Upcoming Voice Meditation Roadmap Column */}
        <aside className="lg:col-span-5 bg-[#F6F1E7] rounded-3xl border border-[#E8E1D3] p-6 sm:p-8">
          <h2 className="text-base font-semibold text-[#162238]">
            {t.shama.comingSoonHeading}
          </h2>
          <p className="text-sm text-[#4E5B73] leading-relaxed mt-2.5">
            {t.shama.comingSoonBody}
          </p>

          <ol className="mt-6 space-y-3.5 border-t border-[#E6DEC9] pt-5">
            {t.shama.upcomingFeatures.map((item, idx) => (
              <li key={item} className="flex items-start gap-3 text-sm text-[#162238]">
                <span className="text-xs font-semibold text-[#96681F] tabular-nums mt-0.5">
                  0{idx + 1}.
                </span>
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </div>
  );
}
