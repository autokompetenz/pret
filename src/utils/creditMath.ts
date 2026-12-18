import type { AmortizationRow, CalculatedOffer, LocaleCode, MarketConfig, ProjectType } from '../types/credit';

export function calculateAmortizationSchedule(
  principal: number,
  annualAprPercent: number,
  months: number
): AmortizationRow[] {
  const monthlyRate = annualAprPercent / 100 / 12;
  const payment = calculateMonthlyAnnuity(principal, annualAprPercent, months);
  const rows: AmortizationRow[] = [];
  let balance = principal;

  for (let m = 1; m <= months; m++) {
    const openingBalance = balance;
    const interestPaid = openingBalance * monthlyRate;
    const principalPaid = m === months ? openingBalance : Math.min(openingBalance, payment - interestPaid);
    const closingBalance = Math.max(0, openingBalance - principalPaid);
    rows.push({
      month: m,
      openingBalance,
      monthlyPayment: m === months ? principalPaid + interestPaid : payment,
      principalPaid,
      interestPaid,
      closingBalance,
    });
    balance = closingBalance;
  }
  return rows;
}

export const MARKET_CONFIGS: Record<LocaleCode, MarketConfig> = {
  'fr-CH': {
    code: 'fr-CH',
    languageLabel: 'Français',
    countryLabel: 'Suisse',
    shortTag: 'FR · Suisse',
    currency: 'CHF',
    currencySymbol: 'CHF',
    numberLocale: 'fr-CH',
    minAmount: 1000,
    maxAmount: 80000,
    stepAmount: 500,
    defaultAmount: 25000,
    presetAmounts: [5000, 15000, 25000, 50000],
    minDuration: 12,
    maxDuration: 84,
    defaultDuration: 48,
    presetDurations: [12, 24, 36, 48, 60, 84],
    baseRates: {
      express: 4.9,
      flex: 5.45,
      prime: 4.4,
      eco: 4.65,
      consolidation: 5.1,
    },
    ibanPlaceholder: 'CH93 0076 2011 6238 5295 7',
    ibanCountryPrefix: 'CH',
    phonePlaceholder: '+41 79 123 45 67',
  },
  'de-CH': {
    code: 'de-CH',
    languageLabel: 'Deutsch',
    countryLabel: 'Schweiz',
    shortTag: 'DE · Schweiz',
    currency: 'CHF',
    currencySymbol: 'CHF',
    numberLocale: 'de-CH',
    minAmount: 1000,
    maxAmount: 80000,
    stepAmount: 500,
    defaultAmount: 25000,
    presetAmounts: [5000, 15000, 25000, 50000],
    minDuration: 12,
    maxDuration: 84,
    defaultDuration: 48,
    presetDurations: [12, 24, 36, 48, 60, 84],
    baseRates: {
      express: 4.9,
      flex: 5.45,
      prime: 4.4,
      eco: 4.65,
      consolidation: 5.1,
    },
    ibanPlaceholder: 'CH93 0076 2011 6238 5295 7',
    ibanCountryPrefix: 'CH',
    phonePlaceholder: '+41 79 123 45 67',
  },
  'es-ES': {
    code: 'es-ES',
    languageLabel: 'Español',
    countryLabel: 'España',
    shortTag: 'ES · España',
    currency: 'EUR',
    currencySymbol: '€',
    numberLocale: 'es-ES',
    minAmount: 1000,
    maxAmount: 60000,
    stepAmount: 500,
    defaultAmount: 18000,
    presetAmounts: [5000, 10000, 18000, 35000],
    minDuration: 12,
    maxDuration: 84,
    defaultDuration: 48,
    presetDurations: [12, 24, 36, 48, 60, 84],
    baseRates: {
      express: 5.45,
      flex: 5.95,
      prime: 4.95,
      eco: 5.15,
      consolidation: 5.65,
    },
    ibanPlaceholder: 'ES91 2100 0418 4502 0005 1332',
    ibanCountryPrefix: 'ES',
    phonePlaceholder: '+34 612 345 678',
  },
  'sr-RS': {
    code: 'sr-RS',
    languageLabel: 'Srpski',
    countryLabel: 'Srbija',
    shortTag: 'SR · Srbija',
    currency: 'RSD',
    currencySymbol: 'RSD',
    numberLocale: 'sr-Latn-RS',
    minAmount: 100000,
    maxAmount: 3500000,
    stepAmount: 50000,
    defaultAmount: 1200000,
    presetAmounts: [300000, 600000, 1200000, 2500000],
    minDuration: 12,
    maxDuration: 84,
    defaultDuration: 48,
    presetDurations: [12, 24, 36, 48, 60, 84],
    baseRates: {
      express: 7.45,
      flex: 7.95,
      prime: 6.9,
      eco: 7.15,
      consolidation: 7.6,
    },
    ibanPlaceholder: 'RS35 2600 0560 1001 6113 79',
    ibanCountryPrefix: 'RS',
    phonePlaceholder: '+381 64 123 4567',
  },
};

export function formatMoney(amount: number, market: MarketConfig, decimals = 0): string {
  const formatted = new Intl.NumberFormat(market.numberLocale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(amount);

  if (market.code === 'es-ES') {
    return `${formatted} €`;
  }
  return `${formatted} ${market.currencySymbol}`;
}

export function calculateMonthlyAnnuity(principal: number, annualAprPercent: number, months: number): number {
  const monthlyRate = annualAprPercent / 100 / 12;
  if (monthlyRate <= 0) {
    return principal / months;
  }
  const factor = Math.pow(1 + monthlyRate, months);
  return (principal * (monthlyRate * factor)) / (factor - 1);
}

interface OfferCopy {
  lenderName: string;
  offerName: string;
  regulatoryTag: string;
  payoutLabel: string;
  earlyRepaymentLabel: string;
  features: string[];
  highlightNote?: string;
}

const OFFER_TRANSLATIONS: Record<LocaleCode, Record<'express' | 'flex' | 'prime' | 'eco' | 'consolidation', OfferCopy>> = {
  'fr-CH': {
    express: {
      lenderName: 'Veltia Direct',
      offerName: 'Crédit Express Suisse',
      regulatoryTag: 'Établissement agréé LCC · Zurich',
      highlightNote: 'Décision immédiate',
      payoutLabel: '24h – 48h après délai LCC',
      earlyRepaymentLabel: '0% sans frais',
      features: ['0 CHF frais de dossier', '100% signature électronique', 'Remboursement anticipé gratuit'],
    },
    prime: {
      lenderName: 'Helvetia Prime',
      offerName: 'Taux Fixe Privilège',
      regulatoryTag: 'Partenaire bancaire · Genève',
      highlightNote: 'Meilleur TAEG',
      payoutLabel: '2 – 3 jours ouvrables',
      earlyRepaymentLabel: '0% sans frais',
      features: ['Taux fixe garanti sur toute la durée', 'Déduction fiscale des intérêts', 'Aucun justificatif papier'],
    },
    eco: {
      lenderName: 'Zürich Eco',
      offerName: 'Mobilité & Rénovation',
      regulatoryTag: 'Financement durable · Bâle',
      payoutLabel: '48h après validation',
      earlyRepaymentLabel: '0% sans frais',
      features: ['Bonus taux -0.45% sur auto & travaux', 'Assurance mensualités optionnelle', 'Virement direct sur IBAN CH'],
    },
    flex: {
      lenderName: 'Veltia Flex+',
      offerName: 'Crédit Modulable',
      regulatoryTag: 'Établissement agréé LCC · Zurich',
      payoutLabel: '48h ouvrées',
      earlyRepaymentLabel: '0% sans frais',
      features: ['Report jusqu’à 2 mensualités / an', 'Modification de la date de prélèvement', 'Réponse de principe immédiate'],
    },
    consolidation: {
      lenderName: 'Léman Rachat',
      offerName: 'Regroupement Pro',
      regulatoryTag: 'Courtier régulé · Lausanne',
      payoutLabel: '3 – 4 jours ouvrables',
      earlyRepaymentLabel: '0% sans frais',
      features: ['Remboursement direct de vos anciens prêts', 'Une seule mensualité allégée', 'Accompagnement dédié inclus'],
    },
  },
  'de-CH': {
    express: {
      lenderName: 'Veltia Direct',
      offerName: 'Express-Kredit Schweiz',
      regulatoryTag: 'KKG-lizenziert · Zürich',
      highlightNote: 'Sofortzusage',
      payoutLabel: '24h – 48h nach KKG-Frist',
      earlyRepaymentLabel: '0% kostenlos',
      features: ['0 CHF Bearbeitungsgebühr', '100% digitale Signatur', 'Jederzeit kostenlos abzahlbar'],
    },
    prime: {
      lenderName: 'Helvetia Prime',
      offerName: 'Vorzugszins Fix',
      regulatoryTag: 'Bankpartner · Genf',
      highlightNote: 'Bester Jahreszins',
      payoutLabel: '2 – 3 Arbeitstage',
      earlyRepaymentLabel: '0% kostenlos',
      features: ['Fester Zinssatz für die ganze Laufzeit', 'Schuldzinsen steuerlich absetzbar', 'Kein Papierkram nötig'],
    },
    eco: {
      lenderName: 'Zürich Eco',
      offerName: 'Mobilität & Sanierung',
      regulatoryTag: 'Nachhaltige Finanzierung · Basel',
      payoutLabel: '48h nach Prüfung',
      earlyRepaymentLabel: '0% kostenlos',
      features: ['-0.45% Zinsrabatt für Auto & Umbau', 'Optionale Ratenabsicherung', 'Direktauszahlung auf CH-IBAN'],
    },
    flex: {
      lenderName: 'Veltia Flex+',
      offerName: 'Flexibler Privatkredit',
      regulatoryTag: 'KKG-lizenziert · Zürich',
      payoutLabel: '48h werktags',
      earlyRepaymentLabel: '0% kostenlos',
      features: ['Bis zu 2 Ratenpausen pro Jahr', 'Abbuchungstag frei wählbar', 'Sofortige Vorprüfung'],
    },
    consolidation: {
      lenderName: 'Alpen Ablösung',
      offerName: 'Kredit-Zusammenlegung',
      regulatoryTag: 'Regulierter Partner · Bern',
      payoutLabel: '3 – 4 Arbeitstage',
      earlyRepaymentLabel: '0% kostenlos',
      features: ['Direkte Ablösung alter Verträge', 'Eine einzige reduzierte Monatsrate', 'Persönliche Betreuung inklusive'],
    },
  },
  'es-ES': {
    express: {
      lenderName: 'Veltia Direct',
      offerName: 'Préstamo Express 24h',
      regulatoryTag: 'Entidad regulada · Madrid',
      highlightNote: 'Aprobación rápida',
      payoutLabel: '24h tras firma digital',
      earlyRepaymentLabel: '0% sin comisión',
      features: ['0 € comisión de apertura', 'Firma electrónica inmediata', 'Sin cambiar de banco'],
    },
    prime: {
      lenderName: 'Iberia Prime',
      offerName: 'Crédito Tipo Fijo',
      regulatoryTag: 'Entidad asociada · Barcelona',
      highlightNote: 'Menor TAE',
      payoutLabel: '48h laborables',
      earlyRepaymentLabel: '0% sin comisión',
      features: ['TAE fija garantizada', 'Sin productos vinculados', 'Proceso 100% online'],
    },
    eco: {
      lenderName: 'Verde Finanzas',
      offerName: 'Auto & Reforma Eco',
      regulatoryTag: 'Financiación verde · Valencia',
      payoutLabel: '24h – 48h',
      earlyRepaymentLabel: '0% sin comisión',
      features: ['Bonificación -0.45% en coche y hogar', 'Transferencia directa a tu IBAN', 'Seguro opcional'],
    },
    flex: {
      lenderName: 'Veltia Flex+',
      offerName: 'Préstamo Flexible',
      regulatoryTag: 'Entidad regulada · Madrid',
      payoutLabel: '48h laborables',
      earlyRepaymentLabel: '0% sin comisión',
      features: ['Aplaza hasta 2 cuotas al año', 'Elige tu día de pago mensual', 'Respuesta al instante'],
    },
    consolidation: {
      lenderName: 'Reunifica Plus',
      offerName: 'Reunificación Directa',
      regulatoryTag: 'Intermediario Ley 16/2011 · Sevilla',
      payoutLabel: '3 – 4 días hábiles',
      earlyRepaymentLabel: '0.5% legal máx.',
      features: ['Agrupa tarjetas y préstamos', 'Reduce tu cuota mensual', 'Gestión integral de cancelación'],
    },
  },
  'sr-RS': {
    express: {
      lenderName: 'Veltia Direct',
      offerName: 'Brzi Keš Kredit',
      regulatoryTag: 'Licencirana ponuda · Beograd',
      highlightNote: 'Najbrža isplata',
      payoutLabel: '24h nakon potpisa',
      earlyRepaymentLabel: '0% bez naknade',
      features: ['0 RSD trošak obrade zahteva', 'Potpuno elektronski potpis', 'Isplata bez odlaska u banku'],
    },
    prime: {
      lenderName: 'Balkan Prime',
      offerName: 'Fiksna Rata Klasik',
      regulatoryTag: 'Partnerska banka · Novi Sad',
      highlightNote: 'Najniži EKS',
      payoutLabel: '48h radnim danima',
      earlyRepaymentLabel: '0% bez naknade',
      features: ['Fiksna kamata tokom celog perioda', 'Bez prenosa zarade', 'Transparentni uslovi NBS'],
    },
    eco: {
      lenderName: 'Eko Mobilnost',
      offerName: 'Auto & Renoviranje',
      regulatoryTag: 'Zeleno finansiranje · Beograd',
      payoutLabel: '24h – 48h',
      earlyRepaymentLabel: '0% bez naknade',
      features: ['Popust -0.45% za auto i adaptaciju', 'Direktna uplata na dinarski račun', 'Bez skrivenih troškova'],
    },
    flex: {
      lenderName: 'Veltia Flex+',
      offerName: 'Fleksibilni Kredit',
      regulatoryTag: 'Licencirana ponuda · Beograd',
      payoutLabel: '48h radnim danima',
      earlyRepaymentLabel: '0% bez naknade',
      features: ['Pauza do 2 rate godišnje', 'Izbor datuma dospeća rate', 'Odgovor za 3 minuta'],
    },
    consolidation: {
      lenderName: 'Refinansiranje Pro',
      offerName: 'Objedinjavanje Obaveza',
      regulatoryTag: 'Kreditni posrednik · Niš',
      payoutLabel: '2 – 3 radna dana',
      earlyRepaymentLabel: '0% bez naknade',
      features: ['Zatvaranje postojećih kartica i kredita', 'Jedna manja mesečna rata', 'Mogućnost dodatnog keša'],
    },
  },
};

export function generateComparatorOffers(
  market: MarketConfig,
  amount: number,
  durationMonths: number,
  project: ProjectType
): CalculatedOffer[] {
  const copy = OFFER_TRANSLATIONS[market.code];

  // Dynamic adjustments based on duration, amount, and project type
  const durationFactor = durationMonths >= 48 ? -0.15 : durationMonths <= 18 ? 0.25 : 0;
  const amountRatio = (amount - market.minAmount) / (market.maxAmount - market.minAmount);
  const volumeDiscount = amountRatio > 0.35 ? -0.2 : 0;

  const projectEcoBonus = project === 'auto' || project === 'renovation' ? -0.45 : 0;
  const projectConsolBonus = project === 'consolidation' ? -0.4 : 0;

  const buildOffer = (
    key: 'express' | 'flex' | 'prime' | 'eco' | 'consolidation',
    rawApr: number,
    feePercent: number,
    payoutHours: number,
    isZeroFee: boolean,
    isExpress: boolean
  ): CalculatedOffer => {
    const apr = Number(Math.max(3.9, rawApr).toFixed(2));
    const originationFee = Math.round(amount * (feePercent / 100));
    const monthlyPayment = calculateMonthlyAnnuity(amount, apr, durationMonths);
    const totalAmountDue = monthlyPayment * durationMonths + originationFee;
    const totalInterest = totalAmountDue - amount;
    const meta = copy[key];

    return {
      id: key,
      lenderName: meta.lenderName,
      offerName: meta.offerName,
      regulatoryTag: meta.regulatoryTag,
      highlightNote: meta.highlightNote,
      apr,
      monthlyPayment,
      totalInterest,
      totalAmountDue,
      originationFee,
      payoutHours,
      payoutLabel: meta.payoutLabel,
      earlyRepaymentLabel: meta.earlyRepaymentLabel,
      isZeroFee,
      isExpress,
      features: meta.features,
    };
  };

  return [
    buildOffer('express', market.baseRates.express + durationFactor + volumeDiscount, 0, 24, true, true),
    buildOffer('prime', market.baseRates.prime + durationFactor + volumeDiscount, 0, 48, true, true),
    buildOffer('eco', market.baseRates.eco + durationFactor + volumeDiscount + projectEcoBonus, 0, 36, true, true),
    buildOffer('flex', market.baseRates.flex + durationFactor + volumeDiscount, 0, 48, true, true),
    buildOffer('consolidation', market.baseRates.consolidation + durationFactor + volumeDiscount + projectConsolBonus, market.code === 'es-ES' ? 0.5 : 0, 72, market.code !== 'es-ES', false),
  ];
}
