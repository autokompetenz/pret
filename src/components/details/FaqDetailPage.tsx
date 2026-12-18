import { ChevronDown, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import type { DetailPageDictionary } from '../../data/detailLocales';

interface FaqDetailPageProps {
  detailT: DetailPageDictionary['faqDetail'];
}

export function FaqDetailPage({ detailT }: FaqDetailPageProps) {
  const [category, setCategory] = useState<string>('all');
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [imgFailed, setImgFailed] = useState(false);

  const visibleQuestions =
    category === 'all'
      ? detailT.questions
      : detailT.questions.filter((q) => q.category === category);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-14 space-y-8 sm:space-y-12">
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

      {/* Borrower Legal Rights Grid */}
      <div className="space-y-4">
        <h2 className="font-display text-lg sm:text-xl font-bold text-[#11131A]">{detailT.rightsTitle}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {detailT.rights.map((right, idx) => (
            <div key={idx} className="bg-white border border-[#E2E5EC] rounded-2xl p-4 sm:p-5 space-y-2">
              <ShieldCheck className="w-5 h-5 text-[#0E8A5D]" />
              <h3 className="font-display text-base font-bold text-[#11131A]">{right.title}</h3>
              <p className="text-xs sm:text-sm text-[#555C6E] leading-relaxed">{right.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Category Filter + Full FAQ Accordion */}
      <div className="space-y-5 sm:space-y-6">
        <div className="grid grid-cols-2 sm:inline-flex sm:flex-wrap items-center gap-1 p-1 bg-[#EAECEF] rounded-xl w-full sm:w-fit">
          {detailT.categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setCategory(cat.id);
                setOpenIndex(0);
              }}
              className={`min-h-[40px] sm:min-h-[36px] px-3 sm:px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors truncate cursor-pointer ${
                category === cat.id ? 'bg-white text-[#5B45FF] shadow-xs' : 'text-[#555C6E] hover:text-[#11131A]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="bg-white border border-[#E2E5EC] rounded-2xl divide-y divide-[#E2E5EC] px-4 sm:px-6">
          {visibleQuestions.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className="py-4 sm:py-5">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full min-h-[44px] flex items-center justify-between gap-4 text-left cursor-pointer"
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
                  <p className="mt-2.5 text-sm sm:text-base text-[#555C6E] leading-relaxed pr-2 sm:pr-6">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Advisor Transparency Split Card */}
      <div className="bg-white border border-[#E2E5EC] rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch">
        <div className="md:col-span-4 min-h-[200px] sm:min-h-[220px] bg-[#EAECEF]">
          {!imgFailed ? (
            <img
              src="/src/assets/images/advisor_zurich_office_1797583321582.jpg"
              alt={detailT.advisorTitle}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover object-center"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#EAECEF] to-[#F8F9FB]" />
          )}
        </div>
        <div className="md:col-span-8 p-5 sm:p-8 flex flex-col justify-center space-y-3">
          <h3 className="font-display text-xl sm:text-2xl font-bold text-[#11131A]">{detailT.advisorTitle}</h3>
          <p className="text-sm sm:text-base text-[#555C6E] leading-relaxed">{detailT.advisorText}</p>
          <p className="text-xs font-semibold text-[#5B45FF] pt-1">{detailT.advisorMeta}</p>
        </div>
      </div>
    </div>
  );
}
