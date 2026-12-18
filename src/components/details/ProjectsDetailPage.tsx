import { ArrowRight, Check, FileText } from 'lucide-react';
import { useState } from 'react';
import type { DetailPageDictionary } from '../../data/detailLocales';
import type { LocaleDictionary } from '../../data/locales';
import type { ActivePage, ProjectType } from '../../types/credit';

interface ProjectsDetailPageProps {
  t: LocaleDictionary;
  detailT: DetailPageDictionary['projectsDetail'];
  activeProject: ProjectType;
  onSelectProjectForSim: (project: ProjectType) => void;
  onSubscribeProject: (project: ProjectType) => void;
  onNavigate: (page: ActivePage) => void;
}

const IMAGE_MAP: Record<'lifestyle' | 'auto' | 'renovation' | 'advisor', string> = {
  lifestyle: '/src/assets/images/hero_alpine_lifestyle_1797583320976.jpg',
  auto: '/src/assets/images/project_electric_mobility_1797583320616.jpg',
  renovation: '/src/assets/images/project_interior_renovation_1797583321115.jpg',
  advisor: '/src/assets/images/advisor_zurich_office_1797583321582.jpg',
};

export function ProjectsDetailPage({
  t,
  detailT,
  activeProject,
  onSelectProjectForSim,
  onSubscribeProject,
  onNavigate,
}: ProjectsDetailPageProps) {
  const [selectedTab, setSelectedTab] = useState<ProjectType>(activeProject);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activeSpec = detailT.items.find((item) => item.project === selectedTab) ?? detailT.items[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-14 space-y-8 sm:space-y-10">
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

      {/* Interactive Project Category Tabs */}
      <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-1.5 p-1.5 bg-[#EAECEF] rounded-xl">
        {detailT.items.map((item, idx) => {
          const isActive = item.project === selectedTab;
          const isLastOdd = idx === detailT.items.length - 1;
          return (
            <button
              key={item.project}
              type="button"
              onClick={() => setSelectedTab(item.project)}
              className={`${
                isLastOdd ? 'col-span-2 sm:col-span-1' : ''
              } sm:flex-1 sm:min-w-[120px] min-h-[42px] px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                isActive ? 'bg-white text-[#5B45FF] shadow-xs' : 'text-[#555C6E] hover:text-[#11131A]'
              }`}
            >
              {t.projects[item.project]}
            </button>
          );
        })}
      </div>

      {/* Featured Selected Project Deep-Dive */}
      <div className="bg-white border border-[#E2E5EC] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-5 relative min-h-[260px] bg-[#11131A]">
          {!failedImages[activeSpec.imageType] ? (
            <img
              src={IMAGE_MAP[activeSpec.imageType]}
              alt={activeSpec.headline}
              referrerPolicy="no-referrer"
              onError={() => setFailedImages((prev) => ({ ...prev, [activeSpec.imageType]: true }))}
              className="w-full h-full object-cover object-center"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#1C2130] to-[#11131A]" />
          )}
        </div>

        <div className="lg:col-span-7 p-5 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="text-xs font-semibold text-[#5B45FF]">{t.projects[activeSpec.project]}</div>
            <h2 className="font-display text-xl sm:text-3xl font-extrabold text-[#11131A] tracking-tight">
              {activeSpec.headline}
            </h2>
            <p className="text-sm sm:text-base text-[#555C6E] leading-relaxed">{activeSpec.summary}</p>

            {/* Key Specs Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pt-2">
              <div className="p-3.5 sm:p-4 bg-[#F8F9FB] border border-[#E2E5EC] rounded-xl">
                <div className="text-xs text-[#555C6E]">{detailT.amountLabel}</div>
                <div className="font-display text-base font-bold text-[#11131A] mt-0.5 tabular-nums">
                  {activeSpec.amountRange}
                </div>
              </div>
              <div className="p-3.5 sm:p-4 bg-[#F8F9FB] border border-[#E2E5EC] rounded-xl">
                <div className="text-xs text-[#555C6E]">{detailT.durationLabel}</div>
                <div className="font-display text-base font-bold text-[#11131A] mt-0.5 tabular-nums">
                  {activeSpec.durationRange}
                </div>
              </div>
              <div className="p-3.5 sm:p-4 bg-[#F8F9FB] border border-[#E2E5EC] rounded-xl">
                <div className="text-xs text-[#555C6E]">{detailT.advantageLabel}</div>
                <div className="text-sm font-bold text-[#0E8A5D] mt-0.5">{activeSpec.rateAdvantage}</div>
              </div>
              <div className="p-3.5 sm:p-4 bg-[#F8F9FB] border border-[#E2E5EC] rounded-xl">
                <div className="text-xs text-[#555C6E]">{detailT.legalLabel}</div>
                <div className="text-xs font-medium text-[#11131A] mt-0.5 leading-snug">
                  {activeSpec.taxOrLegalNote}
                </div>
              </div>
            </div>

            {/* Use Cases & Documents */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 pt-2">
              <div>
                <h3 className="text-xs font-semibold text-[#555C6E] mb-2">{detailT.useCasesLabel}</h3>
                <ul className="space-y-1.5 text-sm text-[#11131A]">
                  {activeSpec.useCases.map((uc, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#0E8A5D] shrink-0 mt-0.5" />
                      <span>{uc}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-xs font-semibold text-[#555C6E] mb-2">{detailT.docsLabel}</h3>
                <p className="text-sm text-[#11131A] flex items-start gap-2">
                  <FileText className="w-4 h-4 text-[#5B45FF] shrink-0 mt-0.5" />
                  <span>{activeSpec.documentsHint}</span>
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-4 border-t border-[#E2E5EC]">
            <button
              type="button"
              onClick={() => onSubscribeProject(activeSpec.project)}
              className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#5B45FF] hover:bg-[#4934E6] text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer"
            >
              <span>{detailT.subscribeThisBtn}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                onSelectProjectForSim(activeSpec.project);
                onNavigate('simulator');
              }}
              className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#F1F3F7] hover:bg-[#E2E5EC] text-[#11131A] text-sm font-semibold rounded-xl transition-colors cursor-pointer"
            >
              <span>{detailT.simulateThisBtn}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Overview Cards of All 5 Projects */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {detailT.items.map((item) => (
          <div
            key={item.project}
            className={`bg-white border rounded-2xl p-6 flex flex-col justify-between gap-4 transition-colors ${
              item.project === selectedTab ? 'border-[#5B45FF]' : 'border-[#E2E5EC]'
            }`}
          >
            <div className="space-y-2">
              <div className="text-xs font-semibold text-[#5B45FF]">{t.projects[item.project]}</div>
              <h3 className="font-display text-lg font-bold text-[#11131A]">{item.headline}</h3>
              <p className="text-sm text-[#555C6E] leading-relaxed">{item.summary}</p>
            </div>
            <div className="pt-3 border-t border-[#E2E5EC] flex items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-[#11131A] tabular-nums">{item.amountRange}</span>
              <button
                type="button"
                onClick={() => setSelectedTab(item.project)}
                className="font-semibold text-[#5B45FF] hover:text-[#4934E6] cursor-pointer"
              >
                {detailT.simulateThisBtn} →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
