import { ArrowUpRight, Sparkles } from 'lucide-react';
import { useState } from 'react';
import type { LocaleDictionary } from '../data/locales';
import type { ProjectType } from '../types/credit';

interface ProjectShowcaseProps {
  t: LocaleDictionary['showcase'];
  onSelectProject: (project: ProjectType) => void;
  detailLabel: string;
  onOpenDetail: () => void;
}

const IMAGE_MAP: Record<'auto' | 'renovation' | 'advisor', string> = {
  auto: '/src/assets/images/project_electric_mobility_1797583320616.jpg',
  renovation: '/src/assets/images/project_interior_renovation_1797583321115.jpg',
  advisor: '/src/assets/images/advisor_zurich_office_1797583321582.jpg',
};

export function ProjectShowcase({ t, onSelectProject, detailLabel, onOpenDetail }: ProjectShowcaseProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section id="projects" className="py-16 lg:py-24 bg-[#F8F9FB] border-b border-[#E2E5EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-sm font-semibold text-[#5B45FF]">{t.eyebrow}</p>
            <h2
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#11131A] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              {t.title}
            </h2>
            <p className="text-sm sm:text-base text-[#555C6E]">{t.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={onOpenDetail}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5B45FF] hover:text-[#4934E6] underline underline-offset-4 whitespace-nowrap shrink-0 self-start sm:self-end cursor-pointer"
          >
            <span>{detailLabel}</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {t.cards.map((card, index) => {
            const colSpanClass =
              index === 0 ? 'lg:col-span-7' : index === 1 ? 'lg:col-span-5' : 'lg:col-span-12';
            const heightClass = index === 2 ? 'min-h-[290px] sm:min-h-[300px] lg:min-h-[320px]' : 'min-h-[300px] sm:min-h-[340px] lg:min-h-[380px]';
            const src = IMAGE_MAP[card.imageType];
            const hasFailed = failedImages[card.imageType];

            return (
              <div
                key={card.project}
                className={`${colSpanClass} ${heightClass} group relative rounded-2xl overflow-hidden border border-[#E2E5EC] bg-[#11131A] flex flex-col justify-end`}
              >
                {!hasFailed ? (
                  <img
                    src={src}
                    alt={card.title}
                    referrerPolicy="no-referrer"
                    onError={() => setFailedImages((prev) => ({ ...prev, [card.imageType]: true }))}
                    className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-[#1C2130] to-[#11131A] flex items-center justify-center">
                    <Sparkles className="w-10 h-10 text-[#9B8CFF]/40" />
                  </div>
                )}

                {/* Measured contrast scrim >= 4.5:1 */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/15" />

                <div className="relative z-10 p-5 sm:p-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <div className="max-w-xl space-y-1.5 sm:space-y-2">
                    <p className="text-xs font-semibold text-[#B4A9FF]">{card.rateHint}</p>
                    <h3 className="font-display text-lg sm:text-2xl font-bold text-white tracking-tight">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{card.description}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProject(card.project)}
                    className="w-full md:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white text-[#11131A] hover:bg-[#F1F3F7] text-sm font-semibold rounded-xl sm:rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <span>{card.cta}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
