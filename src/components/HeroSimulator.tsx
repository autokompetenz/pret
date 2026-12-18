import { ArrowRight, Globe, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import type { LocaleDictionary } from '../data/locales';
import type { CalculatedOffer, LocaleCode, MarketConfig, ProjectType } from '../types/credit';
import { formatMoney, MARKET_CONFIGS } from '../utils/creditMath';

interface HeroSimulatorProps {
  locale: LocaleCode;
  onLocaleChange: (locale: LocaleCode) => void;
  market: MarketConfig;
  t: LocaleDictionary;
  project: ProjectType;
  onProjectChange: (project: ProjectType) => void;
  amount: number;
  onAmountChange: (amount: number) => void;
  duration: number;
  onDurationChange: (duration: number) => void;
  bestOffer: CalculatedOffer;
  onCompareClick: () => void;
  onDirectSubscribe: (offer: CalculatedOffer) => void;
  detailLabel: string;
  onOpenDetail: () => void;
}

const PROJECT_KEYS: ProjectType[] = ['personal', 'auto', 'renovation', 'consolidation', 'equipment'];
const LOCALE_ORDER: LocaleCode[] = ['fr-CH', 'de-CH', 'es-ES', 'sr-RS'];

export function HeroSimulator({
  locale,
  onLocaleChange,
  market,
  t,
  project,
  onProjectChange,
  amount,
  onAmountChange,
  duration,
  onDurationChange,
  bestOffer,
  onCompareClick,
  onDirectSubscribe,
  detailLabel,
  onOpenDetail,
}: HeroSimulatorProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const amountPercent = ((amount - market.minAmount) / (market.maxAmount - market.minAmount)) * 100;
  const durationPercent = ((duration - market.minDuration) / (market.maxDuration - market.minDuration)) * 100;

  return (
    <section id="simulator" className="bg-[#F8F9FB] border-b border-[#E2E5EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-10 sm:pt-6 sm:pb-12 lg:pt-10 lg:pb-16">
        {/* Market & Language Segmented Selector */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-5 mb-6 sm:mb-8 border-b border-[#E2E5EC]">
          <p className="text-xs sm:text-sm font-medium text-[#555C6E]">
            {t.hero.marketNotice}
          </p>

          <div
            className="grid grid-cols-2 sm:inline-flex items-center gap-1 p-1 bg-[#EAECEF] rounded-xl w-full lg:w-auto"
            role="group"
            aria-label={t.footer.marketSwitchTitle}
          >
            <span className="hidden sm:inline-flex items-center pl-2 pr-1 text-[#555C6E]" aria-hidden="true">
              <Globe className="w-3.5 h-3.5" />
            </span>
            {LOCALE_ORDER.map((code) => {
              const cfg = MARKET_CONFIGS[code];
              const isActive = code === locale;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => onLocaleChange(code)}
                  className={`min-h-[40px] sm:min-h-[34px] px-2.5 sm:px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B45FF] ${
                    isActive
                      ? 'bg-white text-[#11131A] shadow-xs'
                      : 'text-[#555C6E] hover:text-[#11131A]'
                  }`}
                >
                  {cfg.shortTag} ({cfg.currency})
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Hero Split (Mobile: Headline -> Simulator -> Photo; Desktop: Left Text+Photo | Right Simulator) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-x-12 lg:gap-y-8 items-stretch">
          {/* Headline & Value Proposition */}
          <div className="lg:col-span-6 lg:col-start-1 lg:row-start-1 space-y-4 sm:space-y-5">
            <h1
              className="font-display font-extrabold tracking-tight text-[#11131A] leading-[1.1]"
              style={{ fontSize: 'clamp(1.85rem, 3.6vw, 3.35rem)', textWrap: 'balance' }}
            >
              {t.hero.headline}
            </h1>
            <p className="text-sm sm:text-lg text-[#555C6E] leading-relaxed max-w-xl">
              {t.hero.subheadline}
            </p>
            <p className="text-xs sm:text-sm font-medium text-[#11131A] pt-0.5 leading-relaxed">
              {t.hero.trustLine}
            </p>
          </div>

          {/* Interactive Credit Simulator Card (appears right after headline on mobile!) */}
          <div className="lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:row-span-2 flex flex-col">
            <div className="bg-white border border-[#E2E5EC] rounded-2xl p-5 sm:p-8 shadow-sm flex-1 flex flex-col justify-between gap-5 sm:gap-6">
              <div>
                <div className="mb-5 flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h2 className="font-display text-xl sm:text-2xl font-bold text-[#11131A] tracking-tight">
                      {t.simulator.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#555C6E] mt-1">{t.simulator.subtitle}</p>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenDetail}
                    className="min-h-[36px] inline-flex items-center text-xs font-semibold text-[#5B45FF] hover:text-[#4934E6] underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {detailLabel} →
                  </button>
                </div>

                {/* Project Type Segmented Selector */}
                <div className="mb-5 sm:mb-6">
                  <label className="block text-xs font-semibold text-[#555C6E] mb-2">
                    {t.simulator.projectLabel}
                  </label>
                  <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-1.5 p-1 bg-[#F1F3F7] rounded-xl">
                    {PROJECT_KEYS.map((key, idx) => {
                      const active = project === key;
                      const isLastOdd = idx === PROJECT_KEYS.length - 1;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => onProjectChange(key)}
                          className={`${
                            isLastOdd ? 'col-span-2 sm:col-span-1' : ''
                          } sm:flex-1 sm:min-w-[96px] min-h-[40px] px-3 py-2 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B45FF] ${
                            active
                              ? 'bg-white text-[#5B45FF] shadow-xs'
                              : 'text-[#555C6E] hover:text-[#11131A]'
                          }`}
                        >
                          {t.projects[key]}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Amount Slider */}
                <div className="mb-5 sm:mb-6">
                  <div className="flex items-baseline justify-between gap-3 mb-2.5">
                    <label htmlFor="sim-amount" className="text-sm font-semibold text-[#11131A]">
                      {t.simulator.amountLabel}
                    </label>
                    <div className="font-display text-xl sm:text-2xl font-bold text-[#11131A] tabular-nums">
                      {formatMoney(amount, market)}
                    </div>
                  </div>
                  <input
                    id="sim-amount"
                    type="range"
                    min={market.minAmount}
                    max={market.maxAmount}
                    step={market.stepAmount}
                    value={amount}
                    onChange={(e) => onAmountChange(Number(e.target.value))}
                    className="veltia-slider"
                    style={{
                      background: `linear-gradient(to right, #5B45FF 0%, #5B45FF ${amountPercent}%, #E2E5EC ${amountPercent}%, #E2E5EC 100%)`,
                    }}
                  />
                  <div className="grid grid-cols-2 sm:flex sm:items-center sm:justify-between gap-1.5 sm:gap-2 mt-3">
                    {market.presetAmounts.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => onAmountChange(preset)}
                        className={`min-h-[38px] sm:min-h-[30px] px-2.5 py-1 text-xs font-medium rounded-lg tabular-nums transition-colors cursor-pointer ${
                          amount === preset
                            ? 'bg-[#5B45FF]/10 text-[#4934E6] font-semibold'
                            : 'bg-[#F8F9FB] sm:bg-transparent text-[#555C6E] hover:bg-[#F1F3F7] hover:text-[#11131A]'
                        }`}
                      >
                        {formatMoney(preset, market)}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Duration Slider */}
                <div className="mb-5 sm:mb-6">
                  <div className="flex items-baseline justify-between gap-3 mb-2.5">
                    <label htmlFor="sim-duration" className="text-sm font-semibold text-[#11131A]">
                      {t.simulator.durationLabel}
                    </label>
                    <div className="font-display text-xl sm:text-2xl font-bold text-[#11131A] tabular-nums">
                      {duration} {t.simulator.monthsUnit}
                    </div>
                  </div>
                  <input
                    id="sim-duration"
                    type="range"
                    min={market.minDuration}
                    max={market.maxDuration}
                    step={6}
                    value={duration}
                    onChange={(e) => onDurationChange(Number(e.target.value))}
                    className="veltia-slider"
                    style={{
                      background: `linear-gradient(to right, #5B45FF 0%, #5B45FF ${durationPercent}%, #E2E5EC ${durationPercent}%, #E2E5EC 100%)`,
                    }}
                  />
                  <div className="grid grid-cols-3 sm:flex sm:items-center sm:justify-between gap-1.5 mt-3">
                    {market.presetDurations.map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => onDurationChange(m)}
                        className={`min-h-[38px] sm:min-h-[30px] sm:flex-1 py-1 text-xs font-medium rounded-lg tabular-nums transition-colors cursor-pointer ${
                          duration === m
                            ? 'bg-[#5B45FF]/10 text-[#4934E6] font-semibold'
                            : 'bg-[#F8F9FB] sm:bg-transparent text-[#555C6E] hover:bg-[#F1F3F7] hover:text-[#11131A]'
                        }`}
                      >
                        {m} {t.simulator.monthsUnit.slice(0, 3)}.
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Live Calculation Summary Box */}
              <div className="bg-[#11131A] text-white rounded-xl p-4 sm:p-5 space-y-3.5 sm:space-y-4">
                <div className="grid grid-cols-2 gap-3 sm:gap-4 items-end border-b border-white/15 pb-3.5 sm:pb-4">
                  <div>
                    <div className="text-[11px] sm:text-xs text-slate-300 mb-1">{t.simulator.monthlyLabel}</div>
                    <div className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight tabular-nums">
                      {formatMoney(Math.round(bestOffer.monthlyPayment), market)}
                      <span className="text-xs sm:text-sm font-normal text-slate-300 ml-1">/ {t.simulator.monthsUnit.slice(0, 3)}.</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[11px] sm:text-xs text-slate-300 mb-1">{t.simulator.aprLabel}</div>
                    <div className="font-mono text-xl sm:text-2xl font-semibold text-[#9B8CFF] tabular-nums">
                      {bestOffer.apr.toFixed(2)}%
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-[11px] sm:text-xs text-slate-300">
                  <div>
                    <span>{t.simulator.totalInterestLabel}: </span>
                    <strong className="text-white font-semibold tabular-nums block sm:inline">
                      {formatMoney(Math.round(bestOffer.totalInterest), market)}
                    </strong>
                  </div>
                  <div className="text-right">
                    <span>{t.simulator.totalDueLabel}: </span>
                    <strong className="text-white font-semibold tabular-nums block sm:inline">
                      {formatMoney(Math.round(bestOffer.totalAmountDue), market)}
                    </strong>
                  </div>
                </div>
              </div>

              {/* Simulator Actions */}
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={onCompareClick}
                  className="w-full min-h-[48px] py-3.5 px-6 bg-[#5B45FF] hover:bg-[#4934E6] text-white font-semibold text-sm sm:text-base rounded-xl transition-colors duration-150 flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#5B45FF]"
                >
                  <span>{t.simulator.compareCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-1 text-center sm:text-left">
                  <button
                    type="button"
                    onClick={() => onDirectSubscribe(bestOffer)}
                    className="min-h-[40px] inline-flex items-center text-sm font-semibold text-[#5B45FF] hover:text-[#4934E6] underline underline-offset-4 cursor-pointer"
                  >
                    {t.simulator.directCta}
                  </button>
                  <span className="text-[11px] sm:text-xs text-[#555C6E]">{t.simulator.noAccountNote}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Editorial Photo (Left bottom on Desktop, below Simulator on Mobile) */}
          <div className="lg:col-span-6 lg:col-start-1 lg:row-start-2 relative rounded-2xl overflow-hidden border border-[#E2E5EC] bg-[#EAECEF] aspect-[16/10] lg:aspect-auto lg:min-h-[260px]">
            {!imgFailed ? (
              <img
                src="/src/assets/images/hero_alpine_lifestyle_1797583320976.jpg"
                alt={t.hero.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover object-center"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-[#EAECEF] to-[#F8F9FB] text-center">
                <ShieldCheck className="w-10 h-10 text-[#5B45FF] mb-3" />
                <p className="font-display font-semibold text-[#11131A]">{t.hero.imageAlt}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column KPI Trust Strip */}
      <div className="bg-white border-t border-[#E2E5EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {t.kpis.map((kpi, idx) => (
              <div key={idx} className="space-y-1">
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#11131A] tabular-nums tracking-tight">
                  {kpi.value}
                </div>
                <div className="text-xs sm:text-sm text-[#555C6E]">{kpi.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
