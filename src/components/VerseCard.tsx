import {
  AudioLines,
  Bookmark,
  Check,
  Copy,
  ExternalLink,
  Share2,
} from 'lucide-react';
import { useState } from 'react';
import type { Translations } from '../i18n/translations';
import type { Language, ResolvedVerse } from '../types/bible';

interface VerseCardProps {
  verse: ResolvedVerse;
  index: number;
  language: Language;
  t: Translations;
  isSaved: boolean;
  onToggleSave: (usfm: string) => void;
  onPracticeShama: (verse: ResolvedVerse) => void;
  onOpenShare: (verse: ResolvedVerse) => void;
}

export function VerseCard({
  verse,
  index,
  language,
  t,
  isSaved,
  onToggleSave,
  onPracticeShama,
  onOpenShare,
}: VerseCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const formatted = `“${verse.passage.content}”\n— ${verse.passage.reference} (${verse.passage.version_abbreviation} · YouVersion)`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback for restricted clipboard contexts
      const area = document.createElement('textarea');
      area.value = formatted;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <article
      style={{ animationDelay: `${Math.min(index * 45, 240)}ms` }}
      className="animate-fade-up bg-white rounded-2xl border border-[#E8E1D3] p-6 sm:p-8 transition-colors duration-200 hover:border-[#D6C6A8]"
    >
      {/* Clean unboxed editorial metadata header (zero pills) */}
      <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#F2ECE0]">
        <div className="flex items-center flex-wrap gap-x-2 gap-y-1 text-xs sm:text-[13px] text-[#768297]">
          <span className="font-semibold text-[#162238] tracking-tight">
            {verse.passage.reference}
          </span>
          <span aria-hidden="true">·</span>
          <span>{verse.passage.version_abbreviation}</span>
          <span aria-hidden="true">·</span>
          <a
            href={verse.passage.youversion_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#96681F] hover:text-[#162238] transition-colors whitespace-nowrap"
          >
            <span>{t.verseCard.openYouVersion}</span>
            <ExternalLink className="w-3 h-3" aria-hidden="true" />
          </a>
          {verse.matchedKeywords && verse.matchedKeywords.length > 0 && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-[#4E5B73]">
                {t.today.linkedViaLabel}{' '}
                <span className="font-medium text-[#96681F]">
                  {verse.matchedKeywords.join(', ')}
                </span>
              </span>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => onToggleSave(verse.usfm)}
          aria-label={isSaved ? t.verseCard.saved : t.verseCard.save}
          aria-pressed={isSaved}
          className={`min-h-[40px] min-w-[40px] -mr-2 flex items-center justify-center rounded-xl transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B7832F] ${
            isSaved
              ? 'text-[#B7832F] bg-[#FBF4E4]'
              : 'text-[#768297] hover:text-[#162238] hover:bg-[#FAF8F3]'
          }`}
        >
          <Bookmark
            className="w-[18px] h-[18px]"
            fill={isSaved ? 'currentColor' : 'none'}
            strokeWidth={1.8}
          />
        </button>
      </div>

      {/* Main Scripture Quote */}
      <blockquote
        className={`font-scripture text-[#162238] mt-6 mb-5 ${
          language === 'th'
            ? 'text-[1.22rem] sm:text-[1.35rem] leading-[1.85] font-medium'
            : 'text-[1.45rem] sm:text-[1.62rem] leading-[1.52] font-medium'
        }`}
      >
        “{verse.passage.content}”
      </blockquote>

      {/* Quiet Reflection Note */}
      <p className="text-sm text-[#4E5B73] leading-relaxed mb-6">
        <span className="font-medium text-[#96681F]">{t.verseCard.meditationLabel}: </span>
        {verse.meditationNote}
      </p>

      {/* Card Actions Row */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-5 border-t border-[#F2ECE0]">
        <button
          type="button"
          onClick={() => onPracticeShama(verse)}
          className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#162238] text-[#FAF8F3] hover:bg-[#233352] active:scale-[0.99] transition-all duration-150 text-sm font-medium inline-flex items-center justify-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B7832F] cursor-pointer"
        >
          <AudioLines className="w-4 h-4 text-[#E5BC74]" aria-hidden="true" />
          <span>{t.verseCard.practiceShama}</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="flex-1 sm:flex-none min-h-[44px] px-4 py-2 rounded-xl border border-[#E8E1D3] bg-[#FAF8F3] hover:bg-[#F4EFE5] text-[#162238] text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B7832F] cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-[#96681F]" aria-hidden="true" />
                <span className="text-[#96681F]">{t.verseCard.copied}</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-[#768297]" aria-hidden="true" />
                <span>{t.verseCard.copy}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onOpenShare(verse)}
            className="flex-1 sm:flex-none min-h-[44px] px-4 py-2 rounded-xl border border-[#E8E1D3] bg-[#FAF8F3] hover:bg-[#F4EFE5] text-[#162238] text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B7832F] cursor-pointer"
          >
            <Share2 className="w-4 h-4 text-[#768297]" aria-hidden="true" />
            <span>{t.verseCard.shareCard}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
