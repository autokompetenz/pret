export type LocaleCode = 'fr-CH' | 'de-CH' | 'es-ES' | 'sr-RS';

export type ActivePage = 'home' | 'simulator' | 'comparator' | 'projects' | 'process' | 'faq';

export type ProjectType = 'personal' | 'auto' | 'renovation' | 'consolidation' | 'equipment';

export interface AmortizationRow {
  month: number;
  openingBalance: number;
  monthlyPayment: number;
  principalPaid: number;
  interestPaid: number;
  closingBalance: number;
}

export type SortOption = 'best_rate' | 'lowest_monthly' | 'fastest_payout';
export type FilterOption = 'all' | 'zero_fee' | 'express_48h';

export interface MarketConfig {
  code: LocaleCode;
  languageLabel: string;
  countryLabel: string;
  shortTag: string;
  currency: string;
  currencySymbol: string;
  numberLocale: string;
  minAmount: number;
  maxAmount: number;
  stepAmount: number;
  defaultAmount: number;
  presetAmounts: number[];
  minDuration: number;
  maxDuration: number;
  defaultDuration: number;
  presetDurations: number[];
  baseRates: {
    express: number;
    flex: number;
    prime: number;
    eco: number;
    consolidation: number;
  };
  ibanPlaceholder: string;
  ibanCountryPrefix: string;
  phonePlaceholder: string;
}

export interface CalculatedOffer {
  id: string;
  lenderName: string;
  offerName: string;
  regulatoryTag: string;
  highlightNote?: string;
  apr: number; // Fixed TAEG / Eff. Jahreszins / TAE / EKS (%)
  monthlyPayment: number;
  totalInterest: number;
  totalAmountDue: number;
  originationFee: number;
  payoutHours: number;
  payoutLabel: string;
  earlyRepaymentLabel: string;
  isZeroFee: boolean;
  isExpress: boolean;
  features: string[];
}

export interface SubscriptionFormData {
  // Step 1: Identity
  civility: 'mr' | 'mrs';
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  birthDate: string;
  residencyStatus: string;
  maritalStatus: string;
  streetAddress: string;
  postalCode: string;
  city: string;
  // Step 2: Financial
  employmentType: string;
  employmentSinceYear: string;
  monthlyNetIncome: string;
  monthlyHousingCost: string;
  existingLoansMonthly: string;
  dependentsCount: string;
  // Step 3: IBAN & E-Sign
  iban: string;
  signatureName: string;
  acceptTruthfulness: boolean;
  acceptCreditCheck: boolean;
  acceptWithdrawalTerms: boolean;
}
