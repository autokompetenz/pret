import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import type { LocaleDictionary } from '../data/locales';

interface FaqSectionProps {
  t: LocaleDictionary['faq'];
  detailLabel: string;
  onOpenDetail: () => void;
}

export function FaqSection({ t, detailLabel, onOpenDetail }: FaqSectionProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="py-16 lg:py-24 bg-[#F8F9FB] border-b border-[#E2E5EC]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-2.5">
            <p className="text-sm font-semibold text-[#5B45FF]">{t.eyebrow}</p>
            <h2
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#11131A] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              {t.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenDetail}
            className="text-sm font-semibold text-[#5B45FF] hover:text-[#4934E6] underline underline-offset-4 whitespace-nowrap shrink-0 self-start sm:self-end cursor-pointer"
          >
            {detailLabel} →
          </button>
        </div>

        <div className="divide-y divide-[#E2E5EC] border-t border-b border-[#E2E5EC] bg-white rounded-2xl px-4 sm:px-6">
          {t.items.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={idx} className="py-4 sm:py-5">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full min-h-[44px] flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B45FF] rounded"
                >
                  <span className="font-display text-sm sm:text-lg font-bold text-[#11131A]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#555C6E] shrink-0 transition-transform duration-150 ${
                      isOpen ? 'rotate-180 text-[#5B45FF]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-2.5 text-sm sm:text-base text-[#555C6E] leading-relaxed pr-2 sm:pr-8">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
