import { ArrowRight } from 'lucide-react';
import type { LocaleDictionary } from '../data/locales';

interface ProcessSectionProps {
  t: LocaleDictionary['process'];
  onStartSubscription: () => void;
  detailLabel: string;
  onOpenDetail: () => void;
}

export function ProcessSection({ t, onStartSubscription, detailLabel, onOpenDetail }: ProcessSectionProps) {
  return (
    <section id="process" className="py-16 lg:py-24 bg-white border-b border-[#E2E5EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-sm font-semibold text-[#5B45FF]">{t.eyebrow}</p>
            <h2
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#11131A] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              {t.title}
            </h2>
            <p className="text-sm sm:text-base text-[#555C6E]">{t.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={onOpenDetail}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5B45FF] hover:text-[#4934E6] underline underline-offset-4 whitespace-nowrap shrink-0 self-start sm:self-end cursor-pointer"
          >
            <span>{detailLabel}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {t.steps.map((step) => (
            <div
              key={step.num}
              className="bg-[#F8F9FB] border border-[#E2E5EC] rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <span className="font-mono text-2xl font-bold text-[#5B45FF] tabular-nums block">
                  {step.num}
                </span>
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#11131A] tracking-tight">
                  {step.title}
                </h3>
                <p className="text-sm text-[#555C6E] leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Direct Subscription Callout Banner */}
        <div className="bg-[#11131A] text-white rounded-2xl p-5 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-5 sm:gap-6">
          <div className="space-y-1.5 max-w-xl">
            <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight">
              {t.bannerTitle}
            </h3>
            <p className="text-sm sm:text-base text-slate-300">{t.bannerText}</p>
          </div>
          <button
            type="button"
            onClick={onStartSubscription}
            className="w-full md:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#5B45FF] hover:bg-[#4934E6] text-white font-semibold text-sm sm:text-base rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#11131A] focus-visible:ring-[#5B45FF]"
          >
            <span>{t.bannerCta}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
