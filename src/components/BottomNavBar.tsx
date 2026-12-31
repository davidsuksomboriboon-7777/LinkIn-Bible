import { AudioLines, BookOpen, Users } from 'lucide-react';
import type { Translations } from '../i18n/translations';
import type { AppTab } from '../types/bible';

interface BottomNavBarProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  t: Translations;
}

export function BottomNavBar({
  activeTab,
  onSelectTab,
  t,
}: BottomNavBarProps) {
  const items: Array<{
    id: AppTab;
    label: string;
    Icon: typeof BookOpen;
  }> = [
    { id: 'today', label: t.tabs.today, Icon: BookOpen },
    { id: 'shama', label: t.tabs.shama, Icon: AudioLines },
    { id: 'community', label: t.tabs.community, Icon: Users },
  ];

  return (
    <nav
      aria-label="Primary navigation"
      className="fixed bottom-0 left-0 right-0 z-40 bg-white/92 backdrop-blur-md border-t border-[#E8E1D3] pb-safe"
    >
      <div className="max-w-xl mx-auto grid grid-cols-3 h-16">
        {items.map(({ id, label, Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelectTab(id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center gap-1 min-h-[44px] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#B7832F] ${
                isActive
                  ? 'text-[#162238]'
                  : 'text-[#768297] hover:text-[#162238]'
              }`}
            >
              {/* Top hairline active indicator */}
              <span
                aria-hidden="true"
                className={`absolute top-0 left-1/2 -translate-x-1/2 h-[2.5px] rounded-b-full transition-all duration-200 ${
                  isActive ? 'w-12 bg-[#B7832F]' : 'w-0 bg-transparent'
                }`}
              />
              <Icon
                className={`w-[21px] h-[21px] transition-colors ${
                  isActive ? 'text-[#B7832F]' : 'text-current'
                }`}
                strokeWidth={isActive ? 2.1 : 1.75}
                aria-hidden="true"
              />
              <span
                className={`text-[11px] leading-none whitespace-nowrap ${
                  isActive ? 'font-semibold text-[#162238]' : 'font-medium'
                }`}
              >
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
