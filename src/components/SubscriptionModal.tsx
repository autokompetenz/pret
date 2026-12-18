import { AlertCircle, ArrowLeft, ArrowRight, CheckCircle2, Download, ShieldCheck, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { LocaleDictionary } from '../data/locales';
import type { CalculatedOffer, MarketConfig, ProjectType, SubscriptionFormData } from '../types/credit';
import { formatMoney } from '../utils/creditMath';

interface SubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  t: LocaleDictionary;
  market: MarketConfig;
  project: ProjectType;
  amount: number;
  duration: number;
  offer: CalculatedOffer | null;
}

const INITIAL_FORM = (market: MarketConfig, dict: LocaleDictionary['subscription']): SubscriptionFormData => ({
  civility: 'mr',
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  birthDate: '',
  residencyStatus: dict.residencyOptions[0] ?? '',
  maritalStatus: dict.maritalOptions[0] ?? '',
  streetAddress: '',
  postalCode: '',
  city: '',
  employmentType: dict.employmentOptions[0] ?? '',
  employmentSinceYear: '2021',
  monthlyNetIncome: market.code === 'sr-RS' ? '145000' : market.code === 'es-ES' ? '2600' : '6400',
  monthlyHousingCost: market.code === 'sr-RS' ? '35000' : market.code === 'es-ES' ? '750' : '1650',
  existingLoansMonthly: '0',
  dependentsCount: '0',
  iban: '',
  signatureName: '',
  acceptTruthfulness: false,
  acceptCreditCheck: false,
  acceptWithdrawalTerms: false,
});

export function SubscriptionModal({
  isOpen,
  onClose,
  t,
  market,
  project,
  amount,
  duration,
  offer,
}: SubscriptionModalProps) {
  const s = t.subscription;
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [form, setForm] = useState<SubscriptionFormData>(() => INITIAL_FORM(market, s));
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [referenceCode, setReferenceCode] = useState<string>('');

  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setErrorMsg('');
      setForm(INITIAL_FORM(market, s));
    }
  }, [isOpen, market, s]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen || !offer) return null;

  const updateField = <K extends keyof SubscriptionFormData>(key: K, val: SubscriptionFormData[K]) => {
    setForm((prev) => ({ ...prev, [key]: val }));
    if (errorMsg) setErrorMsg('');
  };

  // Affordability calculation
  const netIncome = Math.max(1, Number(form.monthlyNetIncome) || 0);
  const housing = Math.max(0, Number(form.monthlyHousingCost) || 0);
  const existing = Math.max(0, Number(form.existingLoansMonthly) || 0);
  const totalMonthlyOutflow = housing + existing + offer.monthlyPayment;
  const ratioPercent = Math.min(100, Math.round((totalMonthlyOutflow / netIncome) * 100));
  const isHealthyRatio = ratioPercent <= 48;

  const handleNextStep1 = () => {
    if (!form.firstName.trim() || !form.lastName.trim() || !form.email.trim() || !form.phone.trim() || !form.birthDate) {
      setErrorMsg(s.validationRequired);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setErrorMsg(s.validationEmail);
      return;
    }
    setErrorMsg('');
    setStep(2);
  };

  const handleNextStep2 = () => {
    if (!form.monthlyNetIncome || Number(form.monthlyNetIncome) <= 0) {
      setErrorMsg(s.validationRequired);
      return;
    }
    setErrorMsg('');
    if (!form.signatureName) {
      updateField('signatureName', `${form.firstName} ${form.lastName}`.trim());
    }
    setStep(3);
  };

  const handleSubmit = () => {
    const cleanIban = form.iban.replace(/\s+/g, '');
    if (
      cleanIban.length < 14 ||
      !form.signatureName.trim() ||
      !form.acceptTruthfulness ||
      !form.acceptCreditCheck ||
      !form.acceptWithdrawalTerms
    ) {
      setErrorMsg(s.validationIban);
      return;
    }
    setErrorMsg('');
    const countryPrefix = market.code.split('-')[1] || 'EU';
    const randomDigits = Math.floor(100000 + Math.random() * 899999);
    setReferenceCode(`VLT-${countryPrefix}-${randomDigits}`);
    setStep(4);
  };

  const handleDownloadReceipt = () => {
    const lines = [
      'VELTIA CREDIT — ' + s.contractSummaryTitle.toUpperCase(),
      '====================================================',
      `${s.referenceLabel}: ${referenceCode}`,
      `Date: ${new Date().toLocaleDateString(market.numberLocale)}`,
      '',
      `--- ${s.summaryOffer} ---`,
      `${offer.lenderName} — ${offer.offerName}`,
      `${t.simulator.projectLabel}: ${t.projects[project]}`,
      `${s.summaryAmount}: ${formatMoney(amount, market)}`,
      `${t.simulator.durationLabel}: ${duration} ${t.simulator.monthsUnit}`,
      `${s.summaryMonthly}: ${formatMoney(Math.round(offer.monthlyPayment), market)}`,
      `${s.summaryApr}: ${offer.apr.toFixed(2)}%`,
      `${t.simulator.totalDueLabel}: ${formatMoney(Math.round(offer.totalAmountDue), market)}`,
      '',
      `--- ${s.step1Title} ---`,
      `${form.firstName} ${form.lastName}`,
      `${form.email} | ${form.phone}`,
      `${form.streetAddress} ${form.postalCode} ${form.city}`,
      `${s.residencyLabel}: ${form.residencyStatus}`,
      '',
      `--- ${s.step3Title} ---`,
      `IBAN: ${form.iban}`,
      `E-Signature: ${form.signatureName}`,
      '',
      s.noPortalNote,
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${referenceCode}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-xs p-0 sm:p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="subscription-modal-title"
    >
      <div className="bg-white w-full max-w-3xl rounded-t-3xl sm:rounded-2xl shadow-2xl border border-[#E2E5EC] overflow-hidden sm:my-auto max-h-[94dvh] sm:max-h-[92vh] flex flex-col">
        {/* Mobile bottom-sheet grab handle */}
        <div className="sm:hidden bg-[#11131A] pt-2.5 flex justify-center shrink-0">
          <div className="w-10 h-1 rounded-full bg-white/25" />
        </div>

        {/* Top Modal Header */}
        <div className="px-4 sm:px-6 py-3.5 sm:py-4 bg-[#11131A] text-white flex items-center justify-between gap-4 shrink-0">
          <div>
            <h2 id="subscription-modal-title" className="font-display text-base sm:text-lg font-bold tracking-tight">
              {s.headerLabel}
            </h2>
            <p className="text-[11px] sm:text-xs text-slate-300">{s.noPortalNote}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-w-[44px] min-h-[44px] rounded-xl flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label={s.closeBtn}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Selected Offer Persistent Summary Strip */}
        <div className="px-4 sm:px-6 py-3 bg-[#F8F9FB] border-b border-[#E2E5EC] grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 text-xs shrink-0">
          <div>
            <div className="text-[11px] text-[#555C6E]">{s.summaryOffer}</div>
            <div className="font-semibold text-[#11131A] truncate">
              {offer.lenderName} · {offer.offerName}
            </div>
          </div>
          <div>
            <div className="text-[11px] text-[#555C6E]">{s.summaryAmount}</div>
            <div className="font-semibold text-[#11131A] tabular-nums">
              {formatMoney(amount, market)} · {duration} {t.simulator.monthsUnit.slice(0, 3)}.
            </div>
          </div>
          <div>
            <div className="text-[11px] text-[#555C6E]">{s.summaryMonthly}</div>
            <div className="font-bold text-[#11131A] tabular-nums">
              {formatMoney(Math.round(offer.monthlyPayment), market)}
            </div>
          </div>
          <div>
            <div className="text-[11px] text-[#555C6E]">{s.summaryApr}</div>
            <div className="font-mono font-bold text-[#5B45FF] tabular-nums">{offer.apr.toFixed(2)}%</div>
          </div>
        </div>

        {/* Step Indicator (Steps 1-3) */}
        {step < 4 && (
          <div className="px-4 sm:px-6 py-2.5 sm:py-3 border-b border-[#E2E5EC] grid grid-cols-3 gap-2 text-[11px] sm:text-xs font-semibold shrink-0 bg-white">
            {[
              { num: 1, label: s.step1Title },
              { num: 2, label: s.step2Title },
              { num: 3, label: s.step3Title },
            ].map((item) => {
              const isCurrent = step === item.num;
              const isDone = step > item.num;
              return (
                <div
                  key={item.num}
                  className={`flex-1 flex items-center gap-2 pb-1.5 border-b-2 transition-colors ${
                    isCurrent
                      ? 'border-[#5B45FF] text-[#11131A]'
                      : isDone
                      ? 'border-[#0E8A5D] text-[#0E8A5D]'
                      : 'border-transparent text-[#555C6E]'
                  }`}
                >
                  <span className="font-mono tabular-nums">0{item.num}.</span>
                  <span className="truncate">{item.label}</span>
                </div>
              );
            })}
          </div>
        )}

        {/* Scrollable Form Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-5">
          {errorMsg && (
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm flex items-center gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* STEP 1: IDENTITY & RESIDENCY */}
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#555C6E] mb-1.5">{s.civilityLabel}</label>
                <div className="inline-flex p-1 bg-[#F1F3F7] rounded-lg">
                  {(['mr', 'mrs'] as const).map((civ) => (
                    <button
                      key={civ}
                      type="button"
                      onClick={() => updateField('civility', civ)}
                      className={`px-4 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                        form.civility === civ ? 'bg-white text-[#11131A] shadow-xs' : 'text-[#555C6E]'
                      }`}
                    >
                      {civ === 'mr' ? s.mr : s.mrs}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="sub-fname" className="block text-xs font-semibold text-[#11131A] mb-1">
                    {s.firstName} *
                  </label>
                  <input
                    id="sub-fname"
                    type="text"
                    value={form.firstName}
                    onChange={(e) => updateField('firstName', e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-[#E2E5EC] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5B45FF]"
                  />
                </div>
                <div>
                  <label htmlFor="sub-lname" className="block text-xs font-semibold text-[#11131A] mb-1">
                    {s.lastName} *
                  </label>
                  <input
                    id="sub-lname"
                    type="text"
                    value={form.lastName}
                    onChange={(e) => updateField('lastName', e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-[#E2E5EC] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5B45FF]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="sub-email" className="block text-xs font-semibold text-[#11131A] mb-1">
                    {s.email} *
                  </label>
                  <input
                    id="sub-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="nom@exemple.ch"
                    className="w-full px-3.5 py-2.5 text-sm border border-[#E2E5EC] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5B45FF]"
                  />
                </div>
                <div>
                  <label htmlFor="sub-phone" className="block text-xs font-semibold text-[#11131A] mb-1">
                    {s.phone} *
                  </label>
                  <input
                    id="sub-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder={market.phonePlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm border border-[#E2E5EC] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5B45FF]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="sub-dob" className="block text-xs font-semibold text-[#11131A] mb-1">
                    {s.birthDate} *
                  </label>
                  <input
                    id="sub-dob"
                    type="date"
                    value={form.birthDate}
                    onChange={(e) => updateField('birthDate', e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-[#E2E5EC] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5B45FF]"
                  />
                </div>
                <div>
                  <label htmlFor="sub-res" className="block text-xs font-semibold text-[#11131A] mb-1">
                    {s.residencyLabel}
                  </label>
                  <select
                    id="sub-res"
                    value={form.residencyStatus}
                    onChange={(e) => updateField('residencyStatus', e.target.value)}
                    className="w-full px-3 py-2.5 text-sm border border-[#E2E5EC] rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#5B45FF]"
                  >
                    {s.residencyOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="sub-marital" className="block text-xs font-semibold text-[#11131A] mb-1">
                    {s.maritalLabel}
                  </label>
                  <select
                    id="sub-marital"
                    value={form.maritalStatus}
                    onChange={(e) => updateField('maritalStatus', e.target.value)}
                    className="w-full px-3 py-2.5 text-sm border border-[#E2E5EC] rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#5B45FF]"
                  >
                    {s.maritalOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-6 gap-4">
                <div className="sm:col-span-3">
                  <label htmlFor="sub-street" className="block text-xs font-semibold text-[#11131A] mb-1">
                    {s.streetAddress}
                  </label>
                  <input
                    id="sub-street"
                    type="text"
                    value={form.streetAddress}
                    onChange={(e) => updateField('streetAddress', e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-[#E2E5EC] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5B45FF]"
                  />
                </div>
                <div className="sm:col-span-1">
                  <label htmlFor="sub-zip" className="block text-xs font-semibold text-[#11131A] mb-1">
                    {s.postalCode}
                  </label>
                  <input
                    id="sub-zip"
                    type="text"
                    value={form.postalCode}
                    onChange={(e) => updateField('postalCode', e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-[#E2E5EC] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5B45FF]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="sub-city" className="block text-xs font-semibold text-[#11131A] mb-1">
                    {s.city}
                  </label>
                  <input
                    id="sub-city"
                    type="text"
                    value={form.city}
                    onChange={(e) => updateField('city', e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-[#E2E5EC] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5B45FF]"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: FINANCIAL PROFILE & LIVE BUDGET CHECK */}
          {step === 2 && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="sub-emp" className="block text-xs font-semibold text-[#11131A] mb-1">
                    {s.employmentLabel}
                  </label>
                  <select
                    id="sub-emp"
                    value={form.employmentType}
                    onChange={(e) => updateField('employmentType', e.target.value)}
                    className="w-full px-3 py-2.5 text-sm border border-[#E2E5EC] rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#5B45FF]"
                  >
                    {s.employmentOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="sub-since" className="block text-xs font-semibold text-[#11131A] mb-1">
                    {s.employmentSince}
                  </label>
                  <input
                    id="sub-since"
                    type="number"
                    min="1975"
                    max="2026"
                    value={form.employmentSinceYear}
                    onChange={(e) => updateField('employmentSinceYear', e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-[#E2E5EC] rounded-lg tabular-nums focus:outline-none focus:ring-2 focus:ring-[#5B45FF]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="sub-income" className="block text-xs font-semibold text-[#11131A] mb-1">
                    {s.netIncomeLabel} *
                  </label>
                  <input
                    id="sub-income"
                    type="number"
                    min="0"
                    value={form.monthlyNetIncome}
                    onChange={(e) => updateField('monthlyNetIncome', e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm font-semibold border border-[#E2E5EC] rounded-lg tabular-nums focus:outline-none focus:ring-2 focus:ring-[#5B45FF]"
                  />
                </div>
                <div>
                  <label htmlFor="sub-housing" className="block text-xs font-semibold text-[#11131A] mb-1">
                    {s.housingCostLabel}
                  </label>
                  <input
                    id="sub-housing"
                    type="number"
                    min="0"
                    value={form.monthlyHousingCost}
                    onChange={(e) => updateField('monthlyHousingCost', e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-[#E2E5EC] rounded-lg tabular-nums focus:outline-none focus:ring-2 focus:ring-[#5B45FF]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="sub-loans" className="block text-xs font-semibold text-[#11131A] mb-1">
                    {s.existingLoansLabel}
                  </label>
                  <input
                    id="sub-loans"
                    type="number"
                    min="0"
                    value={form.existingLoansMonthly}
                    onChange={(e) => updateField('existingLoansMonthly', e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-[#E2E5EC] rounded-lg tabular-nums focus:outline-none focus:ring-2 focus:ring-[#5B45FF]"
                  />
                </div>
                <div>
                  <label htmlFor="sub-dep" className="block text-xs font-semibold text-[#11131A] mb-1">
                    {s.dependentsLabel}
                  </label>
                  <select
                    id="sub-dep"
                    value={form.dependentsCount}
                    onChange={(e) => updateField('dependentsCount', e.target.value)}
                    className="w-full px-3 py-2.5 text-sm border border-[#E2E5EC] rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#5B45FF]"
                  >
                    {['0', '1', '2', '3', '4+'].map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Real-time Affordability Check */}
              <div
                className={`rounded-xl p-4 border ${
                  isHealthyRatio
                    ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                    : 'bg-amber-50/70 border-amber-200 text-amber-950'
                }`}
              >
                <div className="flex items-center justify-between gap-4 mb-2">
                  <div className="flex items-center gap-2 text-sm font-bold">
                    {isHealthyRatio ? (
                      <CheckCircle2 className="w-4 h-4 text-[#0E8A5D] shrink-0" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                    )}
                    <span>{s.affordabilityTitle}</span>
                  </div>
                  <span className="font-mono text-sm font-bold tabular-nums">{ratioPercent}%</span>
                </div>
                <div className="w-full h-2 bg-black/10 rounded-full overflow-hidden mb-2">
                  <div
                    className={`h-full transition-all duration-200 ${
                      isHealthyRatio ? 'bg-[#0E8A5D]' : 'bg-amber-600'
                    }`}
                    style={{ width: `${Math.min(100, ratioPercent)}%` }}
                  />
                </div>
                <p className="text-xs">
                  {s.affordabilityRatioLabel}: <strong className="tabular-nums">{ratioPercent}%</strong> —{' '}
                  {isHealthyRatio ? s.affordabilityOk : s.affordabilityTight}
                </p>
              </div>
            </div>
          )}

          {/* STEP 3: IBAN & ELECTRONIC SIGNATURE */}
          {step === 3 && (
            <div className="space-y-5">
              <div>
                <label htmlFor="sub-iban" className="block text-xs font-semibold text-[#11131A] mb-1">
                  {s.ibanLabel} *
                </label>
                <input
                  id="sub-iban"
                  type="text"
                  value={form.iban}
                  onChange={(e) => updateField('iban', e.target.value.toUpperCase())}
                  placeholder={market.ibanPlaceholder}
                  className="w-full px-3.5 py-2.5 font-mono text-sm border border-[#E2E5EC] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5B45FF]"
                />
              </div>

              <div>
                <label htmlFor="sub-sig" className="block text-xs font-semibold text-[#11131A] mb-1">
                  {s.signatureLabel} *
                </label>
                <input
                  id="sub-sig"
                  type="text"
                  value={form.signatureName}
                  onChange={(e) => updateField('signatureName', e.target.value)}
                  placeholder={s.signaturePlaceholder}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E2E5EC] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5B45FF]"
                />
                {form.signatureName.trim() && (
                  <div className="mt-2 p-4 bg-[#F8F9FB] border border-[#E2E5EC] rounded-lg flex items-center justify-between">
                    <span className="text-xs text-[#555C6E]">E-Signature</span>
                    <span className="font-display italic text-xl font-semibold text-[#11131A]">
                      {form.signatureName}
                    </span>
                  </div>
                )}
              </div>

              <div className="space-y-3 pt-2 border-t border-[#E2E5EC]">
                {(
                  [
                    ['acceptTruthfulness', s.consent1],
                    ['acceptCreditCheck', s.consent2],
                    ['acceptWithdrawalTerms', s.consent3],
                  ] as const
                ).map(([field, label]) => (
                  <label key={field} className="flex items-start gap-3 text-xs sm:text-sm text-[#11131A] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form[field]}
                      onChange={(e) => updateField(field, e.target.checked)}
                      className="mt-0.5 w-4 h-4 rounded accent-[#5B45FF] cursor-pointer"
                    />
                    <span className="leading-snug">{label}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* STEP 4: INSTANT CONFIRMATION RECEIPT */}
          {step === 4 && (
            <div className="space-y-6 py-2">
              <div className="flex items-start gap-4 p-5 bg-emerald-50 border border-emerald-200 rounded-xl">
                <CheckCircle2 className="w-7 h-7 text-[#0E8A5D] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#11131A]">
                    {s.successTitle}
                  </h3>
                  <p className="text-sm text-[#555C6E]">{s.successSubtitle}</p>
                </div>
              </div>

              <div className="bg-[#F8F9FB] border border-[#E2E5EC] rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-xs text-[#555C6E]">{s.referenceLabel}</div>
                  <div className="font-mono text-2xl font-bold text-[#5B45FF] tabular-nums">
                    {referenceCode}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleDownloadReceipt}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-[#E2E5EC] hover:border-[#11131A] text-sm font-semibold text-[#11131A] rounded-lg transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>{s.downloadReceiptBtn}</span>
                </button>
              </div>

              <div className="border border-[#E2E5EC] rounded-xl divide-y divide-[#E2E5EC] text-sm">
                <div className="px-4 py-3 font-display font-bold text-[#11131A] bg-[#F8F9FB]">
                  {s.contractSummaryTitle}
                </div>
                <div className="px-4 py-3 flex justify-between gap-4">
                  <span className="text-[#555C6E]">{s.summaryOffer}</span>
                  <span className="font-semibold text-[#11131A]">
                    {offer.lenderName} — {offer.offerName}
                  </span>
                </div>
                <div className="px-4 py-3 flex justify-between gap-4">
                  <span className="text-[#555C6E]">{s.summaryAmount}</span>
                  <span className="font-semibold text-[#11131A] tabular-nums">
                    {formatMoney(amount, market)} · {duration} {t.simulator.monthsUnit}
                  </span>
                </div>
                <div className="px-4 py-3 flex justify-between gap-4">
                  <span className="text-[#555C6E]">{s.summaryMonthly}</span>
                  <span className="font-bold text-[#11131A] tabular-nums">
                    {formatMoney(Math.round(offer.monthlyPayment), market)}
                  </span>
                </div>
                <div className="px-4 py-3 flex justify-between gap-4">
                  <span className="text-[#555C6E]">{s.summaryApr}</span>
                  <span className="font-mono font-semibold text-[#5B45FF] tabular-nums">
                    {offer.apr.toFixed(2)}%
                  </span>
                </div>
                <div className="px-4 py-3 flex justify-between gap-4">
                  <span className="text-[#555C6E]">{s.firstName} / {s.lastName}</span>
                  <span className="font-semibold text-[#11131A]">
                    {form.firstName} {form.lastName}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer Navigation */}
        <div className="px-4 sm:px-6 py-3.5 sm:py-4 bg-[#F8F9FB] border-t border-[#E2E5EC] flex items-center justify-between gap-3 shrink-0">
          {step === 1 && (
            <>
              <div className="inline-flex items-center gap-1.5 text-xs text-[#555C6E] shrink-0">
                <ShieldCheck className="w-4 h-4 text-[#0E8A5D]" />
                <span>TLS 1.3</span>
              </div>
              <button
                type="button"
                onClick={handleNextStep1}
                className="flex-1 sm:flex-initial min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-[#5B45FF] hover:bg-[#4934E6] text-white text-sm font-semibold rounded-xl sm:rounded-lg transition-colors cursor-pointer"
              >
                <span>{s.nextBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </>
          )}

          {step === 2 && (
            <>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="min-h-[46px] inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-[#555C6E] hover:text-[#11131A] rounded-xl hover:bg-[#EAECEF] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{s.prevBtn}</span>
              </button>
              <button
                type="button"
                onClick={handleNextStep2}
                className="flex-1 sm:flex-initial min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-[#5B45FF] hover:bg-[#4934E6] text-white text-sm font-semibold rounded-xl sm:rounded-lg transition-colors cursor-pointer"
              >
                <span>{s.nextBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </>
          )}

          {step === 3 && (
            <>
              <button
                type="button"
                onClick={() => setStep(2)}
                className="min-h-[46px] inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-[#555C6E] hover:text-[#11131A] rounded-xl hover:bg-[#EAECEF] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{s.prevBtn}</span>
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                className="flex-1 sm:flex-initial min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-[#0E8A5D] hover:bg-[#0B734D] text-white text-sm font-semibold rounded-xl sm:rounded-lg transition-colors cursor-pointer"
              >
                <span>{s.submitBtn}</span>
                <CheckCircle2 className="w-4 h-4" />
              </button>
            </>
          )}

          {step === 4 && (
            <div className="w-full flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto min-h-[46px] px-5 py-2.5 bg-[#11131A] hover:bg-[#252A38] text-white text-sm font-semibold rounded-xl sm:rounded-lg transition-colors cursor-pointer"
              >
                {s.newSimulationBtn}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
