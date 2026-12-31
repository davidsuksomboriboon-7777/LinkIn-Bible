import { useEffect, useMemo, useState } from 'react';
import { BottomNavBar } from './components/BottomNavBar';
import { CommunityView } from './components/CommunityView';
import { ShamaView } from './components/ShamaView';
import { TodayView } from './components/TodayView';
import { TopNavBar } from './components/TopNavBar';
import { TRANSLATIONS } from './i18n/translations';
import { getVerseByUsfm, resolveVerseRecord } from './services/youVersionService';
import type { AppTab, Language, ResolvedVerse } from './types/bible';

const LANG_STORAGE_KEY = 'linkin-bible-lang';
const SAVED_STORAGE_KEY = 'linkin-bible-saved-usfms';

function readInitialLanguage(): Language {
  try {
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (stored === 'th' || stored === 'en') return stored;
  } catch {
    // Ignore storage read errors in restricted environments
  }
  return 'en';
}

function readInitialSaved(): string[] {
  try {
    const stored = window.localStorage.getItem(SAVED_STORAGE_KEY);
    if (!stored) return [];
    const parsed = JSON.parse(stored);
    if (Array.isArray(parsed)) {
      return parsed.filter((item): item is string => typeof item === 'string');
    }
  } catch {
    // Ignore storage parse errors
  }
  return [];
}

export default function App() {
  const [language, setLanguage] = useState<Language>(readInitialLanguage);
  const [activeTab, setActiveTab] = useState<AppTab>('today');
  const [savedUsfms, setSavedUsfms] = useState<string[]>(readInitialSaved);
  const [shamaVerseUsfm, setShamaVerseUsfm] = useState<string | null>(null);

  const t = TRANSLATIONS[language];

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, language);
    } catch {
      // Ignore storage write errors
    }
  }, [language]);

  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedUsfms));
    } catch {
      // Ignore storage write errors
    }
  }, [savedUsfms]);

  const handleToggleSave = (usfm: string) => {
    setSavedUsfms((prev) =>
      prev.includes(usfm) ? prev.filter((item) => item !== usfm) : [usfm, ...prev]
    );
  };

  const handleSelectTab = (tab: AppTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePracticeShama = (verse: ResolvedVerse) => {
    setShamaVerseUsfm(verse.usfm);
    setActiveTab('shama');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resolvedShamaVerse = useMemo(() => {
    if (!shamaVerseUsfm) return null;
    const record = getVerseByUsfm(shamaVerseUsfm);
    return record ? resolveVerseRecord(record, language) : null;
  }, [shamaVerseUsfm, language]);

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#162238] flex flex-col">
      <TopNavBar
        language={language}
        onLanguageChange={setLanguage}
        onBrandClick={() => handleSelectTab('today')}
      />

      <main className="flex-1">
        {activeTab === 'today' && (
          <TodayView
            language={language}
            t={t}
            savedUsfms={savedUsfms}
            onToggleSave={handleToggleSave}
            onPracticeShama={handlePracticeShama}
          />
        )}

        {activeTab === 'shama' && (
          <ShamaView
            selectedVerse={resolvedShamaVerse}
            language={language}
            t={t}
            onGoToToday={() => handleSelectTab('today')}
          />
        )}

        {activeTab === 'community' && (
          <CommunityView t={t} onGoToToday={() => handleSelectTab('today')} />
        )}
      </main>

      <BottomNavBar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        t={t}
      />
    </div>
  );
}
