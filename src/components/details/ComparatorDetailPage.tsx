import { ArrowRight, Check } from 'lucide-react';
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

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-3xl space-y-3">
          <p className="text-sm font-semibold text-[#5B45FF]">{detailT.eyebrow}</p>
          <h1
            className="font-display text-3xl sm:text-4xl font-extrabold text-[#11131A] tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            {detailT.title}
          </h1>
          <p className="text-base text-[#555C6E] leading-relaxed">{detailT.subtitle}</p>
        </div>

        <div className="bg-white border border-[#E2E5EC] rounded-xl px-5 py-3.5 text-sm tabular-nums shrink-0">
          <span className="text-[#555C6E]">{t.projects[project]} · </span>
          <strong className="text-[#11131A]">{formatMoney(amount, market)}</strong>
          <span className="text-[#555C6E]"> · </span>
          <strong className="text-[#11131A]">
            {duration} {t.simulator.monthsUnit}
          </strong>
        </div>
      </div>

      {/* Side-by-Side Technical Comparison Matrix */}
      <div className="bg-white border border-[#E2E5EC] rounded-2xl overflow-hidden">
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
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sortedOffers.map((offer) => (
          <div
            key={offer.id}
            className="bg-white border border-[#E2E5EC] rounded-2xl p-6 flex flex-col justify-between gap-5"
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
              className="w-full py-2.5 px-4 bg-[#11131A] hover:bg-[#5B45FF] text-white text-sm font-semibold rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{t.comparator.subscribeBtn}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {/* Methodology Note */}
      <div className="bg-white border border-[#E2E5EC] rounded-2xl p-6 sm:p-8 space-y-2">
        <h3 className="font-display text-base font-bold text-[#11131A]">{detailT.scorecardNoteTitle}</h3>
        <p className="text-sm text-[#555C6E] leading-relaxed">{detailT.scorecardNoteBody}</p>
      </div>
    </div>
  );
}
