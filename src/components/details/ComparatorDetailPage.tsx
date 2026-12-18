import { ArrowRight, Check } from 'lucide-react';
import { useState } from 'react';
import type { DetailPageDictionary } from '../../data/detailLocales';
import type { LocaleDictionary } from '../../data/locales';
import type { CalculatedOffer, MarketConfig, ProjectType } from '../../types/credit';
import { formatMoney } from '../../utils/creditMath';

interface ComparatorDetailPageProps {
  t: LocaleDictionary;
  detailT: DetailPageDictionary['comparatorDetail'];
  market: MarketConfig;
  project: ProjectType;
  amount: number;
  duration: number;
  offers: CalculatedOffer[];
  onSubscribe: (offer: CalculatedOffer) => void;
}

export function ComparatorDetailPage({
  t,
  detailT,
  market,
  project,
  amount,
  duration,
  offers,
  onSubscribe,
}: ComparatorDetailPageProps) {
  const sortedOffers = [...offers].sort((a, b) => a.apr - b.apr);
  const [mobileOfferA, setMobileOfferA] = useState<string>(sortedOffers[0]?.id ?? 'prime');
  const [mobileOfferB, setMobileOfferB] = useState<string>(sortedOffers[1]?.id ?? 'express');

  const offerA = sortedOffers.find((o) => o.id === mobileOfferA) ?? sortedOffers[0];
  const offerB = sortedOffers.find((o) => o.id === mobileOfferB) ?? sortedOffers[1] ?? sortedOffers[0];

  const mobileRows: { label: string; valA: string; valB: string; highlight?: boolean }[] = [
    {
      label: detailT.criteriaLabels.apr,
      valA: `${offerA.apr.toFixed(2)}%`,
      valB: `${offerB.apr.toFixed(2)}%`,
      highlight: true,
    },
    {
      label: detailT.criteriaLabels.monthly,
      valA: formatMoney(Math.round(offerA.monthlyPayment), market),
      valB: formatMoney(Math.round(offerB.monthlyPayment), market),
    },
    {
      label: detailT.criteriaLabels.totalInterest,
      valA: formatMoney(Math.round(offerA.totalInterest), market),
      valB: formatMoney(Math.round(offerB.totalInterest), market),
    },
    {
      label: detailT.criteriaLabels.originationFee,
      valA: offerA.originationFee === 0 ? t.comparator.feesZero : formatMoney(offerA.originationFee, market),
      valB: offerB.originationFee === 0 ? t.comparator.feesZero : formatMoney(offerB.originationFee, market),
    },
    {
      label: detailT.criteriaLabels.earlyRepayment,
      valA: offerA.earlyRepaymentLabel,
      valB: offerB.earlyRepaymentLabel,
    },
    {
      label: detailT.criteriaLabels.payoutSpeed,
      valA: offerA.payoutLabel,
      valB: offerB.payoutLabel,
    },
    {
      label: detailT.criteriaLabels.flexibility,
      valA: detailT.flexibilityByOffer[offerA.id],
      valB: detailT.flexibilityByOffer[offerB.id],
    },
    {
      label: detailT.criteriaLabels.documents,
      valA: detailT.documentsByOffer[offerA.id],
      valB: detailT.documentsByOffer[offerB.id],
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-14 space-y-8 sm:space-y-10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6">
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

        <div className="bg-white border border-[#E2E5EC] rounded-xl px-4 sm:px-5 py-3 text-xs sm:text-sm tabular-nums shrink-0 self-start lg:self-auto">
          <span className="text-[#555C6E]">{t.projects[project]} · </span>
          <strong className="text-[#11131A]">{formatMoney(amount, market)}</strong>
          <span className="text-[#555C6E]"> · </span>
          <strong className="text-[#11131A]">
            {duration} {t.simulator.monthsUnit}
          </strong>
        </div>
      </div>

      {/* Mobile Interactive 1v1 Head-to-Head Comparison Matrix (Zero Horizontal Overflow) */}
      <div className="lg:hidden bg-white border border-[#E2E5EC] rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-[#E2E5EC] space-y-3">
          <h2 className="font-display text-lg font-bold text-[#11131A]">{detailT.matrixTitle}</h2>
          <div className="grid grid-cols-2 gap-2.5">
            <select
              aria-label="Offer 1"
              value={offerA.id}
              onChange={(e) => setMobileOfferA(e.target.value)}
              className="w-full min-h-[42px] px-2.5 py-2 text-xs font-semibold bg-[#F8F9FB] border border-[#E2E5EC] rounded-xl text-[#11131A] focus:outline-none focus:ring-2 focus:ring-[#5B45FF]"
            >
              {sortedOffers.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.lenderName} ({o.apr.toFixed(2)}%)
                </option>
              ))}
            </select>
            <select
              aria-label="Offer 2"
              value={offerB.id}
              onChange={(e) => setMobileOfferB(e.target.value)}
              className="w-full min-h-[42px] px-2.5 py-2 text-xs font-semibold bg-[#F8F9FB] border border-[#E2E5EC] rounded-xl text-[#11131A] focus:outline-none focus:ring-2 focus:ring-[#5B45FF]"
            >
              {sortedOffers.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.lenderName} ({o.apr.toFixed(2)}%)
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="divide-y divide-[#E2E5EC]">
          {mobileRows.map((row) => (
            <div key={row.label} className="p-3.5 space-y-1.5">
              <div className="text-[11px] font-semibold text-[#555C6E]">{row.label}</div>
              <div className="grid grid-cols-2 gap-3 text-xs sm:text-sm tabular-nums">
                <div className={row.highlight ? 'font-mono font-bold text-[#5B45FF]' : 'font-semibold text-[#11131A]'}>
                  {row.valA}
                </div>
                <div className={row.highlight ? 'font-mono font-bold text-[#5B45FF]' : 'font-semibold text-[#11131A]'}>
                  {row.valB}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 bg-[#F8F9FB] border-t border-[#E2E5EC] grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onSubscribe(offerA)}
            className="min-h-[44px] px-3 py-2 bg-[#5B45FF] hover:bg-[#4934E6] text-white text-xs font-semibold rounded-xl cursor-pointer"
          >
            {offerA.lenderName} →
          </button>
          <button
            type="button"
            onClick={() => onSubscribe(offerB)}
            className="min-h-[44px] px-3 py-2 bg-[#11131A] hover:bg-[#252A38] text-white text-xs font-semibold rounded-xl cursor-pointer"
          >
            {offerB.lenderName} →
          </button>
        </div>
      </div>

      {/* Desktop Full 5-Column Technical Comparison Matrix */}
      <div className="hidden lg:block bg-white border border-[#E2E5EC] rounded-2xl overflow-hidden">
        <div className="px-6 py-5 border-b border-[#E2E5EC]">
          <h2 className="font-display text-xl font-bold text-[#11131A]">{detailT.matrixTitle}</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[820px]">
            <thead>
              <tr className="bg-[#F8F9FB] border-b border-[#E2E5EC]">
                <th className="py-4 px-5 text-xs font-semibold text-[#555C6E] w-56">
                  {t.comparator.colOffer}
                </th>
                {sortedOffers.map((offer, idx) => (
                  <th key={offer.id} className="py-4 px-4 align-top">
                    <div className="space-y-1">
                      {idx === 0 && (
                        <div className="text-[11px] font-bold text-[#0E8A5D]">#1 · {offer.highlightNote}</div>
                      )}
                      <div className="font-display text-sm font-bold text-[#11131A]">{offer.lenderName}</div>
                      <div className="text-xs font-normal text-[#555C6E]">{offer.offerName}</div>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E5EC] text-sm">
              <tr>
                <td className="py-3.5 px-5 font-semibold text-[#555C6E]">{detailT.criteriaLabels.apr}</td>
                {sortedOffers.map((o) => (
                  <td key={o.id} className="py-3.5 px-4 font-mono font-bold text-[#5B45FF] tabular-nums">
                    {o.apr.toFixed(2)}%
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3.5 px-5 font-semibold text-[#555C6E]">{detailT.criteriaLabels.monthly}</td>
                {sortedOffers.map((o) => (
                  <td key={o.id} className="py-3.5 px-4 font-display font-extrabold text-[#11131A] tabular-nums">
                    {formatMoney(Math.round(o.monthlyPayment), market)}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3.5 px-5 font-semibold text-[#555C6E]">{detailT.criteriaLabels.totalInterest}</td>
                {sortedOffers.map((o) => (
                  <td key={o.id} className="py-3.5 px-4 text-[#11131A] tabular-nums">
                    {formatMoney(Math.round(o.totalInterest), market)}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3.5 px-5 font-semibold text-[#555C6E]">{detailT.criteriaLabels.totalDue}</td>
                {sortedOffers.map((o) => (
                  <td key={o.id} className="py-3.5 px-4 text-[#11131A] tabular-nums">
                    {formatMoney(Math.round(o.totalAmountDue), market)}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3.5 px-5 font-semibold text-[#555C6E]">{detailT.criteriaLabels.originationFee}</td>
                {sortedOffers.map((o) => (
                  <td key={o.id} className="py-3.5 px-4 tabular-nums">
                    <span className={o.originationFee === 0 ? 'text-[#0E8A5D] font-semibold' : 'text-[#11131A]'}>
                      {o.originationFee === 0 ? t.comparator.feesZero : formatMoney(o.originationFee, market)}
                    </span>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3.5 px-5 font-semibold text-[#555C6E]">{detailT.criteriaLabels.earlyRepayment}</td>
                {sortedOffers.map((o) => (
                  <td key={o.id} className="py-3.5 px-4 text-[#0E8A5D] font-medium">
                    {o.earlyRepaymentLabel}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3.5 px-5 font-semibold text-[#555C6E]">{detailT.criteriaLabels.payoutSpeed}</td>
                {sortedOffers.map((o) => (
                  <td key={o.id} className="py-3.5 px-4 text-[#11131A] text-xs font-medium">
                    {o.payoutLabel}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3.5 px-5 font-semibold text-[#555C6E]">{detailT.criteriaLabels.flexibility}</td>
                {sortedOffers.map((o) => (
                  <td key={o.id} className="py-3.5 px-4 text-xs text-[#555C6E]">
                    {detailT.flexibilityByOffer[o.id]}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3.5 px-5 font-semibold text-[#555C6E]">{detailT.criteriaLabels.documents}</td>
                {sortedOffers.map((o) => (
                  <td key={o.id} className="py-3.5 px-4 text-xs text-[#555C6E]">
                    {detailT.documentsByOffer[o.id]}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3.5 px-5 font-semibold text-[#555C6E]">{detailT.criteriaLabels.oversight}</td>
                {sortedOffers.map((o) => (
                  <td key={o.id} className="py-3.5 px-4 text-xs text-[#555C6E]">
                    {o.regulatoryTag}
                  </td>
                ))}
              </tr>
              <tr className="bg-[#F8F9FB]">
                <td className="py-4 px-5" />
                {sortedOffers.map((o, idx) => (
                  <td key={o.id} className="py-4 px-4">
                    <button
                      type="button"
                      onClick={() => onSubscribe(o)}
                      className={`w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                        idx === 0
                          ? 'bg-[#5B45FF] hover:bg-[#4934E6] text-white'
                          : 'bg-[#11131A] hover:bg-[#252A38] text-white'
                      }`}
                    >
                      <span>{t.comparator.subscribeBtn}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Individual Offer Breakdown Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {sortedOffers.map((offer) => (
          <div
            key={offer.id}
            className="bg-white border border-[#E2E5EC] rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5"
          >
            <div className="space-y-3">
              <div>
                <div className="text-xs text-[#555C6E]">{offer.regulatoryTag}</div>
                <h3 className="font-display text-lg font-bold text-[#11131A] mt-0.5">
                  {offer.lenderName} — {offer.offerName}
                </h3>
              </div>

              <div className="flex items-baseline justify-between py-3 border-y border-[#E2E5EC] tabular-nums">
                <div>
                  <div className="text-xs text-[#555C6E]">{detailT.criteriaLabels.monthly}</div>
                  <div className="font-display text-2xl font-extrabold text-[#11131A]">
                    {formatMoney(Math.round(offer.monthlyPayment), market)}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-[#555C6E]">{detailT.criteriaLabels.apr}</div>
                  <div className="font-mono text-xl font-bold text-[#5B45FF]">{offer.apr.toFixed(2)}%</div>
                </div>
              </div>

              <ul className="space-y-2 text-xs sm:text-sm text-[#11131A]">
                {offer.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#0E8A5D] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onSubscribe(offer)}
              className="w-full min-h-[46px] py-2.5 px-4 bg-[#11131A] hover:bg-[#5B45FF] text-white text-sm font-semibold rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{t.comparator.subscribeBtn}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {/* Methodology Note */}
      <div className="bg-white border border-[#E2E5EC] rounded-2xl p-5 sm:p-8 space-y-2">
        <h3 className="font-display text-base font-bold text-[#11131A]">{detailT.scorecardNoteTitle}</h3>
        <p className="text-sm text-[#555C6E] leading-relaxed">{detailT.scorecardNoteBody}</p>
      </div>
    </div>
  );
}
