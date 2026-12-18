import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import type { LocaleDictionary } from '../data/locales';
import type { ActivePage } from '../types/credit';

interface NavbarProps {
  t: LocaleDictionary['nav'];
  activePage: ActivePage;
  onNavigate: (page: ActivePage) => void;
  onSimulateClick: () => void;
}

export function Navbar({ t, activePage, onNavigate, onSimulateClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { page: Exclude<ActivePage, 'home'>; label: string }[] = [
    { page: 'simulator', label: t.simulator },
    { page: 'comparator', label: t.comparator },
    { page: 'projects', label: t.projects },
    { page: 'process', label: t.howItWorks },
    { page: 'faq', label: t.faq },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#E2E5EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => {
            setMobileOpen(false);
            onNavigate('home');
          }}
          className="font-display text-xl font-extrabold tracking-tight text-[#11131A] whitespace-nowrap shrink-0 min-h-[44px] flex items-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B45FF] rounded"
        >
          Veltia
        </button>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#555C6E]" aria-label="Primary navigation">
          {navItems.map((item) => {
            const isActive = activePage === item.page;
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => onNavigate(item.page)}
                className={`whitespace-nowrap shrink-0 transition-colors duration-150 py-1 border-b-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B45FF] rounded-sm ${
                  isActive
                    ? 'text-[#11131A] font-semibold border-[#5B45FF]'
                    : 'border-transparent hover:text-[#11131A] hover:border-[#5B45FF]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onSimulateClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#5B45FF] hover:bg-[#4934E6] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#5B45FF]"
          >
            {t.primaryCta}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg text-[#11131A] hover:bg-[#F1F3F7] transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#E2E5EC] bg-white px-4 py-3 space-y-1 shadow-lg">
          {navItems.map((item) => (
            <button
              key={item.page}
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigate(item.page);
              }}
              className={`w-full text-left flex items-center min-h-[44px] px-3.5 text-sm font-semibold rounded-xl cursor-pointer ${
                activePage === item.page ? 'bg-[#F1F3F7] text-[#5B45FF]' : 'text-[#11131A] hover:bg-[#F8F9FB]'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onSimulateClick();
              }}
              className="w-full min-h-[48px] px-4 text-sm font-semibold text-white bg-[#5B45FF] hover:bg-[#4934E6] rounded-xl cursor-pointer"
            >
              {t.primaryCta}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
