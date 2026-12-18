import { ArrowLeft, Globe } from 'lucide-react';
import type { ReactNode } from 'react';
import type { DetailPageDictionary } from '../../data/detailLocales';
import type { ActivePage, LocaleCode } from '../../types/credit';
import { MARKET_CONFIGS } from '../../utils/creditMath';

interface DetailLayoutProps {
  activePage: Exclude<ActivePage, 'home'>;
  onNavigate: (page: ActivePage) => void;
  locale: LocaleCode;
  onLocaleChange: (locale: LocaleCode) => void;
  detailT: DetailPageDictionary['shared'];
  children: ReactNode;
}

const DETAIL_TABS: Exclude<ActivePage, 'home'>[] = ['simulator', 'comparator', 'projects', 'process', 'faq'];
const LOCALE_ORDER: LocaleCode[] = ['fr-CH', 'de-CH', 'es-ES', 'sr-RS'];

export function DetailLayout({
  activePage,
  onNavigate,
  locale,
  onLocaleChange,
  detailT,
  children,
}: DetailLayoutProps) {
  return (
    <div className="bg-[#F8F9FB] min-h-screen">
      {/* Sub-navigation bar inside detail pages */}
      <div className="bg-white border-b border-[#E2E5EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 sm:py-4 flex flex-col gap-3">
          {/* Top Row: Back + Market Switcher */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="min-h-[44px] sm:min-h-0 inline-flex items-center gap-1.5 text-sm font-semibold text-[#11131A] hover:text-[#5B45FF] transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{detailT.backToOverview}</span>
            </button>

            <div className="grid grid-cols-2 sm:inline-flex items-center gap-1 p-1 bg-[#EAECEF] rounded-xl w-full sm:w-auto">
              <span className="hidden sm:inline-flex pl-2 pr-1 text-[#555C6E]" aria-hidden="true">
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
                    className={`min-h-[38px] sm:min-h-[32px] px-2.5 py-1 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive ? 'bg-white text-[#11131A] shadow-xs' : 'text-[#555C6E] hover:text-[#11131A]'
                    }`}
                  >
                    {cfg.shortTag}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Detail Pages Navigation Tabs */}
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-1.5 p-1 bg-[#F1F3F7] rounded-xl">
            {DETAIL_TABS.map((tab, idx) => {
              const isActive = activePage === tab;
              const isLastOdd = idx === DETAIL_TABS.length - 1;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => onNavigate(tab)}
                  className={`${
                    isLastOdd ? 'col-span-2 sm:col-span-1' : ''
                  } min-h-[40px] sm:min-h-[34px] px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#5B45FF] shadow-xs'
                      : 'text-[#555C6E] hover:text-[#11131A]'
                  }`}
                >
                  {detailT.navLabels[tab]}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {children}
    </div>
  );
}
