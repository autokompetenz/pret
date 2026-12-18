import type { DetailPageDictionary } from '../data/detailLocales';
import type { LocaleDictionary } from '../data/locales';
import type { ActivePage, LocaleCode } from '../types/credit';
import { MARKET_CONFIGS } from '../utils/creditMath';

interface FooterProps {
  t: LocaleDictionary;
  detailNav: DetailPageDictionary['shared']['navLabels'];
  locale: LocaleCode;
  onLocaleChange: (locale: LocaleCode) => void;
  onNavigate: (page: ActivePage) => void;
}

const LOCALE_ORDER: LocaleCode[] = ['fr-CH', 'de-CH', 'es-ES', 'sr-RS'];
const DETAIL_PAGES: Exclude<ActivePage, 'home'>[] = ['simulator', 'comparator', 'projects', 'process', 'faq'];

export function Footer({ t, detailNav, locale, onLocaleChange, onNavigate }: FooterProps) {
  return (
    <footer className="bg-white text-[#555C6E] py-12 lg:py-16 border-t border-[#E2E5EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Representative Regulatory Example */}
        <div className="bg-[#F8F9FB] border border-[#E2E5EC] rounded-xl p-5 sm:p-6 space-y-2">
          <h3 className="font-display text-sm font-bold text-[#11131A]">
            {t.footer.legalExampleTitle}
          </h3>
          <p className="text-xs sm:text-sm leading-relaxed text-[#555C6E]">
            {t.footer.legalExampleBody}
          </p>
        </div>

        {/* Detail Pages Mirror Links */}
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-medium">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="text-left text-[#11131A] hover:text-[#5B45FF] font-semibold min-h-[36px] flex items-center cursor-pointer"
          >
            Veltia
          </button>
          {DETAIL_PAGES.map((page) => (
            <button
              key={page}
              type="button"
              onClick={() => onNavigate(page)}
              className="text-left hover:text-[#11131A] hover:underline underline-offset-4 min-h-[36px] flex items-center cursor-pointer"
            >
              {detailNav[page]}
            </button>
          ))}
        </div>

        {/* Navigation + Market Switcher */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pt-4 border-t border-[#E2E5EC]">
          <div className="space-y-1">
            <div className="font-display text-lg font-extrabold text-[#11131A]">Veltia</div>
            <p className="text-xs text-[#555C6E]">{t.footer.regulatoryNote}</p>
          </div>

          <div className="space-y-2 md:space-y-0 md:flex md:flex-wrap md:items-center md:gap-2">
            <span className="block md:inline text-xs font-medium text-[#555C6E] md:mr-2">{t.footer.marketSwitchTitle} :</span>
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
              {LOCALE_ORDER.map((code) => {
                const cfg = MARKET_CONFIGS[code];
                const active = code === locale;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onLocaleChange(code)}
                    className={`min-h-[40px] px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                      active
                        ? 'border-[#5B45FF] bg-[#5B45FF]/10 text-[#4934E6]'
                        : 'border-[#E2E5EC] text-[#555C6E] hover:text-[#11131A] hover:border-[#C5CAD6]'
                    }`}
                  >
                    {cfg.languageLabel} ({cfg.countryLabel})
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="text-xs text-[#555C6E] pt-2">
          {t.footer.copyright}
        </div>
      </div>
    </footer>
  );
}
