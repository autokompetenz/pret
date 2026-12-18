import { ArrowRight, Check, ChevronDown, ChevronUp } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { LocaleDictionary } from '../data/locales';
import type { CalculatedOffer, FilterOption, MarketConfig, ProjectType, SortOption } from '../types/credit';
import { formatMoney } from '../utils/creditMath';

interface OfferComparatorProps {
  t: LocaleDictionary;
  market: MarketConfig;
  project: ProjectType;
  amount: number;
  duration: number;
  offers: CalculatedOffer[];
  onAmountChange: (amount: number) => void;
  onDurationChange: (duration: number) => void;
  onSubscribeOffer: (offer: CalculatedOffer) => void;
  detailLabel: string;
  onOpenDetail: () => void;
}

export function OfferComparator({
  t,
  market,
  project,
  amount,
  duration,
  offers,
  onAmountChange,
  onDurationChange,
  onSubscribeOffer,
  detailLabel,
  onOpenDetail,
}: OfferComparatorProps) {
  const [sortBy, setSortBy] = useState<SortOption>('best_rate');
  const [filterBy, setFilterBy] = useState<FilterOption>('all');
  const [expandedId, setExpandedId] = useState<string | null>(offers[0]?.id ?? null);

  const filteredAndSorted = useMemo(() => {
    const filtered = offers.filter((offer) => {
      if (filterBy === 'zero_fee') return offer.isZeroFee;
      if (filterBy === 'express_48h') return offer.payoutHours <= 48;
      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'best_rate') return a.apr - b.apr;
      if (sortBy === 'lowest_monthly') return a.monthlyPayment - b.monthlyPayment;
      return a.payoutHours - b.payoutHours;
    });
  }, [offers, sortBy, filterBy]);

  return (
    <section id="comparator" className="py-16 lg:py-24 bg-white border-b border-[#E2E5EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Inline Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-sm font-semibold text-[#5B45FF]">{t.comparator.eyebrow}</p>
            <h2
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#11131A] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              {t.comparator.title}
            </h2>
            <p className="text-sm sm:text-base text-[#555C6E]">
              {t.comparator.subtitle}
            </p>
            <button
              type="button"
              onClick={onOpenDetail}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5B45FF] hover:text-[#4934E6] underline underline-offset-4 pt-1 cursor-pointer"
            >
              <span>{detailLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Inline quick adjusters synced with Hero Simulator */}
          <div className="grid grid-cols-2 sm:flex sm:items-center gap-3 sm:gap-4 bg-[#F8F9FB] border border-[#E2E5EC] rounded-xl p-3.5 sm:p-4 w-full lg:w-auto shrink-0">
            <div>
              <label htmlFor="comp-amount" className="block text-xs font-medium text-[#555C6E] mb-1">
                {t.simulator.amountLabel}
              </label>
              <select
                id="comp-amount"
                value={amount}
                onChange={(e) => onAmountChange(Number(e.target.value))}
                className="w-full min-h-[42px] bg-white border border-[#E2E5EC] rounded-lg px-2.5 sm:px-3 py-1.5 text-sm font-semibold text-[#11131A] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#5B45FF]"
              >
                {Array.from(
                  new Set([
                    ...market.presetAmounts,
                    amount,
                    Math.round(market.maxAmount * 0.75),
                  ])
                )
                  .sort((a, b) => a - b)
                  .map((val) => (
                    <option key={val} value={val}>
                      {formatMoney(val, market)}
                    </option>
                  ))}
              </select>
            </div>
            <div>
              <label htmlFor="comp-duration" className="block text-xs font-medium text-[#555C6E] mb-1">
                {t.simulator.durationLabel}
              </label>
              <select
                id="comp-duration"
                value={duration}
                onChange={(e) => onDurationChange(Number(e.target.value))}
                className="w-full min-h-[42px] bg-white border border-[#E2E5EC] rounded-lg px-2.5 sm:px-3 py-1.5 text-sm font-semibold text-[#11131A] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#5B45FF]"
              >
                {market.presetDurations.map((m) => (
                  <option key={m} value={m}>
                    {m} {t.simulator.monthsUnit}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Sort & Filter Segmented Controls */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-4 pb-6 mb-6 border-b border-[#E2E5EC]">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
            <span className="text-xs font-medium text-[#555C6E]">{t.comparator.sortLabel} :</span>
            <div className="grid grid-cols-3 sm:inline-flex items-center gap-1 p-1 bg-[#F1F3F7] rounded-xl w-full sm:w-auto">
              {(
                [
                  ['best_rate', t.comparator.sortBestRate],
                  ['lowest_monthly', t.comparator.sortLowestMonthly],
                  ['fastest_payout', t.comparator.sortFastest],
                ] as [SortOption, string][]
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSortBy(key)}
                  className={`min-h-[38px] sm:min-h-[32px] px-2 sm:px-3 py-1.5 text-[11px] sm:text-xs font-semibold rounded-lg transition-colors truncate cursor-pointer ${
                    sortBy === key
                      ? 'bg-white text-[#11131A] shadow-xs'
                      : 'text-[#555C6E] hover:text-[#11131A]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center">
            <div className="grid grid-cols-3 sm:inline-flex items-center gap-1 p-1 bg-[#F1F3F7] rounded-xl w-full sm:w-auto">
              {(
                [
                  ['all', t.comparator.filterAll],
                  ['zero_fee', t.comparator.filterZeroFee],
                  ['express_48h', t.comparator.filterExpress],
                ] as [FilterOption, string][]
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilterBy(key)}
                  className={`min-h-[38px] sm:min-h-[32px] px-2 sm:px-3 py-1.5 text-[11px] sm:text-xs font-semibold rounded-lg transition-colors truncate cursor-pointer ${
                    filterBy === key
                      ? 'bg-white text-[#5B45FF] shadow-xs'
                      : 'text-[#555C6E] hover:text-[#11131A]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Summary Context Line (Zero-Pill Metadata) */}
        <p className="text-xs sm:text-sm text-[#555C6E] mb-4 tabular-nums">
          {filteredAndSorted.length} {t.comparator.showingCount}{' '}
          <span className="font-semibold text-[#11131A]">{t.projects[project]}</span> ·{' '}
          <span className="font-semibold text-[#11131A]">{formatMoney(amount, market)}</span> ·{' '}
          <span className="font-semibold text-[#11131A]">
            {duration} {t.simulator.monthsUnit}
          </span>
        </p>

        {/* Desktop & Mobile Comparison List */}
        <div className="space-y-3">
          {/* Desktop Column Headings */}
          <div className="hidden lg:grid lg:grid-cols-12 gap-4 px-6 py-3 text-xs font-semibold text-[#555C6E] border-b border-[#E2E5EC]">
            <div className="col-span-4">{t.comparator.colOffer}</div>
            <div className="col-span-1 text-right">{t.comparator.colApr}</div>
            <div className="col-span-2 text-right">{t.comparator.colMonthly}</div>
            <div className="col-span-2 text-right">{t.comparator.colTotalCost}</div>
            <div className="col-span-1 text-right">{t.comparator.colPayout}</div>
            <div className="col-span-2 text-right">{t.comparator.colAction}</div>
          </div>

          {filteredAndSorted.map((offer, index) => {
            const isTop = index === 0;
            const isExpanded = expandedId === offer.id;
            return (
              <div
                key={offer.id}
                className={`rounded-2xl sm:rounded-xl border transition-colors duration-150 ${
                  isTop
                    ? 'border-[#5B45FF]/40 bg-[#F8F9FB]'
                    : 'border-[#E2E5EC] bg-white hover:border-[#C5CAD6]'
                }`}
              >
                <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:items-center">
                  {/* Offer Identity */}
                  <div className="lg:col-span-4 space-y-1">
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <span className="font-display text-base sm:text-lg font-bold text-[#11131A]">
                        {offer.lenderName} — {offer.offerName}
                      </span>
                    </div>
                    <div className="text-xs text-[#555C6E] flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      <span>{offer.regulatoryTag}</span>
                      {offer.highlightNote && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-[#0E8A5D]">{offer.highlightNote}</span>
                        </>
                      )}
                      <span aria-hidden="true">·</span>
                      <span>
                        {offer.originationFee === 0
                          ? t.comparator.feesZero
                          : `${t.comparator.feesLabel} ${formatMoney(offer.originationFee, market)}`}
                      </span>
                    </div>
                  </div>

                  {/* Mobile Compact Metrics Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 lg:hidden pt-3 pb-1 border-t border-[#E2E5EC]">
                    <div>
                      <div className="text-[11px] text-[#555C6E]">{t.comparator.colApr}</div>
                      <div className="font-mono text-base font-bold text-[#5B45FF] tabular-nums">
                        {offer.apr.toFixed(2)}%
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] text-[#555C6E]">{t.comparator.colMonthly}</div>
                      <div className="font-display text-base font-bold text-[#11131A] tabular-nums">
                        {formatMoney(Math.round(offer.monthlyPayment), market)}
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] text-[#555C6E]">{t.comparator.colTotalCost}</div>
                      <div className="text-sm font-semibold text-[#11131A] tabular-nums">
                        {formatMoney(Math.round(offer.totalInterest), market)}
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] text-[#555C6E]">{t.comparator.colPayout}</div>
                      <div className="text-xs font-medium text-[#11131A]">{offer.payoutLabel}</div>
                    </div>
                  </div>

                  {/* Desktop Metrics Columns */}
                  <div className="hidden lg:block lg:col-span-1 text-right">
                    <div className="font-mono text-lg font-bold text-[#5B45FF] tabular-nums">
                      {offer.apr.toFixed(2)}%
                    </div>
                  </div>

                  <div className="hidden lg:block lg:col-span-2 text-right">
                    <div className="font-display text-xl font-extrabold text-[#11131A] tabular-nums">
                      {formatMoney(Math.round(offer.monthlyPayment), market)}
                    </div>
                    <div className="text-xs text-[#555C6E] tabular-nums">
                      / {t.simulator.monthsUnit.slice(0, 3)}.
                    </div>
                  </div>

                  <div className="hidden lg:block lg:col-span-2 text-right">
                    <div className="text-sm font-semibold text-[#11131A] tabular-nums">
                      {formatMoney(Math.round(offer.totalInterest), market)}
                    </div>
                    <div className="text-xs text-[#555C6E] tabular-nums">
                      {formatMoney(Math.round(offer.totalAmountDue), market)} total
                    </div>
                  </div>

                  <div className="hidden lg:block lg:col-span-1 text-right">
                    <div className="text-xs font-semibold text-[#11131A]">{offer.payoutLabel}</div>
                    <div className="text-[11px] text-[#0E8A5D] font-medium">{offer.earlyRepaymentLabel}</div>
                  </div>

                  {/* Action CTA */}
                  <div className="lg:col-span-2 flex items-center justify-between lg:justify-end gap-2 pt-1 lg:pt-0">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : offer.id)}
                      className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] px-2.5 py-2 text-xs font-medium text-[#555C6E] hover:text-[#11131A] rounded-lg hover:bg-[#F1F3F7] cursor-pointer"
                      aria-expanded={isExpanded}
                      aria-label="Toggle offer details"
                    >
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>

                    <button
                      type="button"
                      onClick={() => onSubscribeOffer(offer)}
                      className={`flex-1 lg:flex-initial min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-semibold rounded-xl lg:rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#5B45FF] ${
                        isTop
                          ? 'bg-[#5B45FF] hover:bg-[#4934E6] text-white'
                          : 'bg-[#11131A] hover:bg-[#252A38] text-white'
                      }`}
                    >
                      <span>{t.comparator.subscribeBtn}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Expandable Conditions Drawer */}
                {isExpanded && (
                  <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-[#E2E5EC] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs sm:text-sm text-[#555C6E]">
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                      {offer.features.map((feat, i) => (
                        <span key={i} className="inline-flex items-center gap-1.5 text-[#11131A]">
                          <Check className="w-3.5 h-3.5 text-[#0E8A5D] shrink-0" />
                          <span>{feat}</span>
                        </span>
                      ))}
                    </div>
                    <div className="text-xs text-[#555C6E] shrink-0">
                      {t.comparator.earlyRepayPrefix} <strong className="text-[#11131A]">{offer.earlyRepaymentLabel}</strong>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
