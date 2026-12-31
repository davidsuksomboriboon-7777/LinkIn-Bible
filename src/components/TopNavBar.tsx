import { BookMarked } from 'lucide-react';
import type { Language } from '../types/bible';

interface TopNavBarProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onBrandClick: () => void;
}

export function TopNavBar({
  language,
  onLanguageChange,
  onBrandClick,
}: TopNavBarProps) {
  return (
    <header className="sticky top-0 z-30 h-14 bg-[#FAF8F3]/90 backdrop-blur-md border-b border-[#E8E1D3]">
      <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Brand Wordmark */}
        <button
          type="button"
          onClick={onBrandClick}
          className="inline-flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B7832F] rounded-lg cursor-pointer"
        >
          <span className="w-8 h-8 rounded-xl bg-[#162238] text-[#E5BC74] flex items-center justify-center shrink-0">
            <BookMarked className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span className="font-scripture text-xl sm:text-[1.35rem] font-semibold tracking-tight text-[#162238]">
            LinkIn Bible
          </span>
        </button>

        {/* Prominent TH / EN Language Toggle */}
        <div
          role="group"
          aria-label="Language selection"
          className="inline-flex items-center p-1 rounded-xl bg-[#F2ECE0] border border-[#E4DAC7] shrink-0"
        >
          <button
            type="button"
            onClick={() => onLanguageChange('th')}
            aria-pressed={language === 'th'}
            className={`min-h-[34px] min-w-[44px] px-3 rounded-lg text-xs font-semibold tracking-wide transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B7832F] ${
              language === 'th'
                ? 'bg-[#162238] text-[#FAF8F3]'
                : 'text-[#4E5B73] hover:text-[#162238]'
            }`}
          >
            TH
          </button>
          <button
            type="button"
            onClick={() => onLanguageChange('en')}
            aria-pressed={language === 'en'}
            className={`min-h-[34px] min-w-[44px] px-3 rounded-lg text-xs font-semibold tracking-wide transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B7832F] ${
              language === 'en'
                ? 'bg-[#162238] text-[#FAF8F3]'
                : 'text-[#4E5B73] hover:text-[#162238]'
            }`}
          >
            EN
          </button>
        </div>
      </div>
    </header>
  );
}
