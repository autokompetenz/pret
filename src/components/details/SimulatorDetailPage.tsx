import { ArrowRight, Calculator } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { DetailPageDictionary } from '../../data/detailLocales';
import type { LocaleDictionary } from '../../data/locales';
import type { ActivePage, CalculatedOffer, MarketConfig, ProjectType } from '../../types/credit';
import { calculateAmortizationSchedule, formatMoney } from '../../utils/creditMath';

interface SimulatorDetailPageProps {
  t: LocaleDictionary;
  detailT: DetailPageDictionary['simulatorDetail'];
  market: MarketConfig;
  project: ProjectType;
  onProjectChange: (project: ProjectType) => void;
  amount: number;
  onAmountChange: (amount: number) => void;
  duration: number;
  onDurationChange: (duration: number) => void;
  offers: CalculatedOffer[];
  onSubscribe: (offer: CalculatedOffer) => void;
  onNavigate: (page: ActivePage) => void;
}

const PROJECT_KEYS: ProjectType[] = ['personal', 'auto', 'renovation', 'consolidation', 'equipment'];

export function SimulatorDetailPage({
  t,
  detailT,
  market,
  project,
  onProjectChange,
  amount,
  onAmountChange,
  duration,
  onDurationChange,
  offers,
  onSubscribe,
  onNavigate,
}: SimulatorDetailPageProps) {
  const [selectedOfferId, setSelectedOfferId] = useState<string>(offers[0]?.id ?? 'express');
  const [yearFilter, setYearFilter] = useState<number | 'all'>('all');

  const activeOffer = useMemo(
    () => offers.find((o) => o.id === selectedOfferId) ?? offers[0],
    [offers, selectedOfferId]
  );

  const schedule = useMemo(
    () => calculateAmortizationSchedule(amount, activeOffer.apr, duration),
    [amount, activeOffer.apr, duration]
  );

  const totalYears = Math.ceil(duration / 12);

  const visibleSchedule = useMemo(() => {
    if (yearFilter === 'all') return schedule;
    const startMonth = (yearFilter - 1) * 12 + 1;
    const endMonth = yearFilter * 12;
    return schedule.filter((row) => row.month >= startMonth && row.month <= endMonth);
  }, [schedule, yearFilter]);

  const midpointMonth = Math.floor(duration / 2);
  const interestSavedAtMidpoint = useMemo(() => {
    return schedule
      .filter((row) => row.month > midpointMonth)
      .reduce((acc, row) => acc + row.interestPaid, 0);
  }, [schedule, midpointMonth]);

  const amountPercent = ((amount - market.minAmount) / (market.maxAmount - market.minAmount)) * 100;
  const durationPercent = ((duration - market.minDuration) / (market.maxDuration - market.minDuration)) * 100;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-14 space-y-8 sm:space-y-10">
      {/* Page Header */}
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

      {/* Top Interactive Controls + KPI Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-white border border-[#E2E5EC] rounded-2xl p-5 sm:p-8 space-y-6">
          <div>
            <label className="block text-xs font-semibold text-[#555C6E] mb-2">
              {t.simulator.projectLabel}
            </label>
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-1.5 p-1 bg-[#F1F3F7] rounded-xl">
              {PROJECT_KEYS.map((key, idx) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => onProjectChange(key)}
                  className={`${
                    idx === PROJECT_KEYS.length - 1 ? 'col-span-2 sm:col-span-1' : ''
                  } sm:flex-1 sm:min-w-[96px] min-h-[40px] px-3 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                    project === key
                      ? 'bg-white text-[#5B45FF] shadow-xs'
                      : 'text-[#555C6E] hover:text-[#11131A]'
                  }`}
                >
                  {t.projects[key]}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <div className="flex items-baseline justify-between mb-2">
                <label htmlFor="detail-sim-amount" className="text-sm font-semibold text-[#11131A]">
                  {t.simulator.amountLabel}
                </label>
                <span className="font-display text-xl font-bold text-[#11131A] tabular-nums">
                  {formatMoney(amount, market)}
                </span>
              </div>
              <input
                id="detail-sim-amount"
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
            </div>

            <div>
              <div className="flex items-baseline justify-between mb-2">
                <label htmlFor="detail-sim-dur" className="text-sm font-semibold text-[#11131A]">
                  {t.simulator.durationLabel}
                </label>
                <span className="font-display text-xl font-bold text-[#11131A] tabular-nums">
                  {duration} {t.simulator.monthsUnit}
                </span>
              </div>
              <input
                id="detail-sim-dur"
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
            </div>
          </div>

          <div>
            <label htmlFor="detail-offer-select" className="block text-xs font-semibold text-[#555C6E] mb-2">
              {detailT.offerSelectorLabel}
            </label>
            <select
              id="detail-offer-select"
              value={activeOffer.id}
              onChange={(e) => setSelectedOfferId(e.target.value)}
              className="w-full px-4 py-2.5 text-sm font-semibold bg-[#F8F9FB] border border-[#E2E5EC] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#5B45FF]"
            >
              {offers.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.lenderName} — {o.offerName} ({o.apr.toFixed(2)}%)
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Summary Card */}
        <div className="lg:col-span-5 bg-[#11131A] text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="grid grid-cols-2 gap-5">
            <div>
              <div className="text-xs text-slate-300 mb-1">{detailT.monthlyLabel}</div>
              <div className="font-display text-2xl sm:text-3xl font-extrabold tabular-nums">
                {formatMoney(Math.round(activeOffer.monthlyPayment), market)}
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs text-slate-300 mb-1">{t.comparator.colApr}</div>
              <div className="font-mono text-2xl font-bold text-[#9B8CFF] tabular-nums">
                {activeOffer.apr.toFixed(2)}%
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-300 mb-1">{detailT.capitalLabel}</div>
              <div className="font-semibold text-base tabular-nums">{formatMoney(amount, market)}</div>
            </div>
            <div className="text-right">
              <div className="text-xs text-slate-300 mb-1">{detailT.interestLabel}</div>
              <div className="font-semibold text-base tabular-nums">
                {formatMoney(Math.round(activeOffer.totalInterest), market)}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/15 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-slate-300">{detailT.totalCostLabel}</span>
              <span className="font-bold tabular-nums">
                {formatMoney(Math.round(activeOffer.totalAmountDue), market)}
              </span>
            </div>
            <button
              type="button"
              onClick={() => onSubscribe(activeOffer)}
              className="w-full py-3.5 px-5 bg-[#5B45FF] hover:bg-[#4934E6] text-white text-sm font-semibold rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{detailT.ctaSubscribe}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('comparator')}
              className="w-full py-2 text-xs font-semibold text-slate-300 hover:text-white underline underline-offset-4 cursor-pointer"
            >
              {detailT.ctaCompare}
            </button>
          </div>
        </div>
      </div>

      {/* Early Repayment Savings Highlight */}
      <div className="bg-white border border-[#E2E5EC] rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-start gap-4 max-w-2xl">
          <div className="w-10 h-10 rounded-xl bg-[#5B45FF]/10 text-[#5B45FF] flex items-center justify-center shrink-0">
            <Calculator className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h2 className="font-display text-lg font-bold text-[#11131A]">{detailT.earlyRepayTitle}</h2>
            <p className="text-sm text-[#555C6E]">{detailT.earlyRepayText}</p>
          </div>
        </div>
        <div className="bg-[#F8F9FB] border border-[#E2E5EC] rounded-xl px-5 py-4 shrink-0">
          <div className="text-xs text-[#555C6E] mb-1">
            {detailT.earlyRepaySavedLabel} ({midpointMonth} {t.simulator.monthsUnit})
          </div>
          <div className="font-display text-2xl font-extrabold text-[#0E8A5D] tabular-nums">
            {formatMoney(Math.round(interestSavedAtMidpoint), market)}
          </div>
        </div>
      </div>

      {/* Full Month-by-Month Amortization Table (Mobile Cards + Desktop Table) */}
      <div className="bg-white border border-[#E2E5EC] rounded-2xl overflow-hidden">
        <div className="p-5 sm:p-8 border-b border-[#E2E5EC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-[#11131A]">{detailT.scheduleTitle}</h2>
            <p className="text-xs sm:text-sm text-[#555C6E] mt-1">{detailT.scheduleSubtitle}</p>
          </div>

          <div className="grid grid-cols-3 sm:flex sm:flex-wrap items-center gap-1 p-1 bg-[#F1F3F7] rounded-xl w-full sm:w-auto">
            <button
              type="button"
              onClick={() => setYearFilter('all')}
              className={`min-h-[38px] sm:min-h-[32px] px-2.5 sm:px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors truncate cursor-pointer ${
                yearFilter === 'all' ? 'bg-white text-[#11131A] shadow-xs' : 'text-[#555C6E]'
              }`}
            >
              {detailT.filterAllMonths}
            </button>
            {Array.from({ length: totalYears }, (_, i) => i + 1).map((yr) => (
              <button
                key={yr}
                type="button"
                onClick={() => setYearFilter(yr)}
                className={`min-h-[38px] sm:min-h-[32px] px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-colors tabular-nums cursor-pointer ${
                  yearFilter === yr ? 'bg-white text-[#5B45FF] shadow-xs' : 'text-[#555C6E]'
                }`}
              >
                {detailT.filterYearPrefix} {yr}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile Card List (Zero Horizontal Scroll) */}
        <div className="md:hidden divide-y divide-[#E2E5EC] tabular-nums">
          {visibleSchedule.map((row) => (
            <div key={row.month} className="p-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-[#5B45FF]">
                  {detailT.colMonth} {String(row.month).padStart(2, '0')}
                </span>
                <span className="font-display text-sm font-bold text-[#11131A]">
                  {formatMoney(Math.round(row.monthlyPayment), market)}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-xs">
                <div>
                  <div className="text-[11px] text-[#555C6E]">{detailT.colPrincipal}</div>
                  <div className="font-semibold text-[#0E8A5D]">
                    {formatMoney(Math.round(row.principalPaid), market)}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-[#555C6E]">{detailT.colInterest}</div>
                  <div className="text-[#555C6E]">
                    {formatMoney(Math.round(row.interestPaid), market)}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[11px] text-[#555C6E]">{detailT.colBalance}</div>
                  <div className="font-semibold text-[#11131A]">
                    {formatMoney(Math.round(row.closingBalance), market)}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Full Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8F9FB] border-b border-[#E2E5EC] text-xs font-semibold text-[#555C6E]">
                <th className="py-3.5 px-6">{detailT.colMonth}</th>
                <th className="py-3.5 px-6 text-right">{detailT.colOpening}</th>
                <th className="py-3.5 px-6 text-right">{detailT.colPayment}</th>
                <th className="py-3.5 px-6 text-right">{detailT.colPrincipal}</th>
                <th className="py-3.5 px-6 text-right">{detailT.colInterest}</th>
                <th className="py-3.5 px-6 text-right">{detailT.colBalance}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E5EC] tabular-nums">
              {visibleSchedule.map((row) => (
                <tr key={row.month} className="hover:bg-[#F8F9FB]/70 transition-colors">
                  <td className="py-3 px-6 font-mono font-semibold text-[#11131A]">
                    {String(row.month).padStart(2, '0')}
                  </td>
                  <td className="py-3 px-6 text-right text-[#555C6E]">
                    {formatMoney(Math.round(row.openingBalance), market)}
                  </td>
                  <td className="py-3 px-6 text-right font-semibold text-[#11131A]">
                    {formatMoney(Math.round(row.monthlyPayment), market)}
                  </td>
                  <td className="py-3 px-6 text-right text-[#0E8A5D] font-medium">
                    {formatMoney(Math.round(row.principalPaid), market)}
                  </td>
                  <td className="py-3 px-6 text-right text-[#555C6E]">
                    {formatMoney(Math.round(row.interestPaid), market)}
                  </td>
                  <td className="py-3 px-6 text-right font-semibold text-[#11131A]">
                    {formatMoney(Math.round(row.closingBalance), market)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
