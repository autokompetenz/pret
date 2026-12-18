import { ArrowRight, Check, Lock } from 'lucide-react';
import type { DetailPageDictionary } from '../../data/detailLocales';

interface ProcessDetailPageProps {
  detailT: DetailPageDictionary['processDetail'];
  onStartSubscription: () => void;
}

export function ProcessDetailPage({ detailT, onStartSubscription }: ProcessDetailPageProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-14 space-y-8 sm:space-y-12">
      <div className="max-w-3xl space-y-2.5 sm:space-y-3">
        <p className="text-sm font-semibold text-[#5B45FF]">{detailT.eyebrow}</p>
        <h1
          className="font-display text-2xl sm:text-4xl font-extrabold text-[#11131A] tracking-tight"
          style={{ textWrap: 'balance' }}
        >
          {detailT.title}
        </h1>
        <p className="text-sm sm:text-base text-[#555C6E] leading-relaxed">{detailT.subtitle}</p>
      </div>

      {/* Step-by-step Chronology */}
      <div className="bg-white border border-[#E2E5EC] rounded-2xl p-5 sm:p-8 space-y-5 sm:space-y-6">
        <h2 className="font-display text-xl font-bold text-[#11131A]">{detailT.timelineTitle}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {detailT.timeline.map((step, i) => (
            <div key={i} className="bg-[#F8F9FB] border border-[#E2E5EC] rounded-xl p-4 sm:p-5 space-y-2">
              <div className="font-mono text-xs font-bold text-[#5B45FF] tabular-nums">{step.time}</div>
              <h3 className="font-display text-base font-bold text-[#11131A]">{step.title}</h3>
              <p className="text-xs sm:text-sm text-[#555C6E] leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Document Checklist */}
      <div className="space-y-5 sm:space-y-6">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#11131A]">{detailT.checklistTitle}</h2>
          <p className="text-sm text-[#555C6E] mt-1">{detailT.checklistSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {detailT.checklistGroups.map((group, idx) => (
            <div key={idx} className="bg-white border border-[#E2E5EC] rounded-2xl p-5 sm:p-6 space-y-3.5 sm:space-y-4">
              <h3 className="font-display text-lg font-bold text-[#11131A]">{group.title}</h3>
              <ul className="space-y-2.5 text-sm text-[#11131A]">
                {group.items.map((item, k) => (
                  <li key={k} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#0E8A5D] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Security & Compliance */}
      <div className="space-y-5 sm:space-y-6">
        <h2 className="font-display text-xl sm:text-2xl font-bold text-[#11131A]">{detailT.securityTitle}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {detailT.securityCards.map((card, i) => (
            <div key={i} className="bg-white border border-[#E2E5EC] rounded-2xl p-5 sm:p-6 space-y-2.5">
              <div className="w-9 h-9 rounded-lg bg-[#5B45FF]/10 text-[#5B45FF] flex items-center justify-center">
                <Lock className="w-4 h-4" />
              </div>
              <h3 className="font-display text-base font-bold text-[#11131A]">{card.title}</h3>
              <p className="text-sm text-[#555C6E] leading-relaxed">{card.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Direct Action Banner */}
      <div className="bg-[#11131A] text-white rounded-2xl p-5 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-5 sm:gap-6">
        <div className="space-y-1.5 max-w-xl">
          <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight">{detailT.ctaTitle}</h3>
          <p className="text-sm sm:text-base text-slate-300">{detailT.ctaSubtitle}</p>
        </div>
        <button
          type="button"
          onClick={onStartSubscription}
          className="w-full md:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#5B45FF] hover:bg-[#4934E6] text-white font-semibold text-sm sm:text-base rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>{detailT.ctaBtn}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
