import { ArrowLeft, HeartHandshake, Users } from 'lucide-react';
import type { Translations } from '../i18n/translations';

interface CommunityViewProps {
  t: Translations;
  onGoToToday: () => void;
}

export function CommunityView({ t, onGoToToday }: CommunityViewProps) {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-9 pb-28">
      {/* Header */}
      <section className="bg-white rounded-3xl border border-[#E8E1D3] p-6 sm:p-10 mb-8">
        <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#96681F] mb-2">
          <Users className="w-4 h-4" aria-hidden="true" />
          <span>{t.community.kicker}</span>
        </div>
        <h1 className="font-scripture text-3xl sm:text-5xl font-semibold tracking-tight text-[#162238] text-balance">
          {t.community.heading}
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#4E5B73] leading-relaxed max-w-2xl">
          {t.community.subheading}
        </p>

        <div className="mt-6">
          <button
            type="button"
            onClick={onGoToToday}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#162238] hover:bg-[#233352] text-[#FAF8F3] text-sm font-medium inline-flex items-center gap-2 whitespace-nowrap transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-[#E5BC74]" aria-hidden="true" />
            <span>{t.community.returnTodayBtn}</span>
          </button>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
        {/* Sample Preview of Upcoming Prayer Wall */}
        <section className="lg:col-span-7 space-y-4">
          <p className="text-xs font-medium text-[#768297]">
            {t.community.previewLabel}
          </p>

          {t.community.sampleRequests.map((item) => (
            <article
              key={item.author}
              className="bg-white/80 rounded-2xl border border-[#E8E1D3] p-6"
            >
              <div className="flex items-center justify-between gap-3 text-xs text-[#768297] mb-3">
                <span className="font-semibold text-[#162238]">{item.author}</span>
                <span>{item.time}</span>
              </div>
              <p className="text-sm sm:text-[15px] text-[#162238] leading-relaxed">
                {item.request}
              </p>
              <div className="mt-4 pt-3.5 border-t border-[#F2ECE0] flex items-center gap-2 text-xs text-[#96681F] tabular-nums">
                <HeartHandshake className="w-4 h-4" aria-hidden="true" />
                <span>
                  {item.prayingCount} {t.community.prayingLabel}
                </span>
              </div>
            </article>
          ))}
        </section>

        {/* Upcoming Features Summary */}
        <aside className="lg:col-span-5 bg-[#F6F1E7] rounded-3xl border border-[#E8E1D3] p-6 sm:p-8">
          <h2 className="text-base font-semibold text-[#162238]">
            {t.community.comingSoonHeading}
          </h2>
          <p className="text-sm text-[#4E5B73] leading-relaxed mt-2.5">
            {t.community.comingSoonBody}
          </p>

          <ol className="mt-6 space-y-3.5 border-t border-[#E6DEC9] pt-5">
            {t.community.upcomingFeatures.map((feature, idx) => (
              <li key={feature} className="flex items-start gap-3 text-sm text-[#162238]">
                <span className="text-xs font-semibold text-[#96681F] tabular-nums mt-0.5">
                  0{idx + 1}.
                </span>
                <span className="leading-relaxed">{feature}</span>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </div>
  );
}
