import { useEffect, useMemo, useState } from 'react';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { HeroSimulator } from './components/HeroSimulator';
import { Navbar } from './components/Navbar';
import { OfferComparator } from './components/OfferComparator';
import { ProcessSection } from './components/ProcessSection';
import { ProjectShowcase } from './components/ProjectShowcase';
import { SubscriptionModal } from './components/SubscriptionModal';
import { ComparatorDetailPage } from './components/details/ComparatorDetailPage';
import { DetailLayout } from './components/details/DetailLayout';
import { FaqDetailPage } from './components/details/FaqDetailPage';
import { ProcessDetailPage } from './components/details/ProcessDetailPage';
import { ProjectsDetailPage } from './components/details/ProjectsDetailPage';
import { SimulatorDetailPage } from './components/details/SimulatorDetailPage';
import { DETAIL_LOCALES } from './data/detailLocales';
import { LOCALES } from './data/locales';
import type { ActivePage, CalculatedOffer, LocaleCode, ProjectType } from './types/credit';
import { generateComparatorOffers, MARKET_CONFIGS } from './utils/creditMath';

export default function App() {
  const [locale, setLocale] = useState<LocaleCode>('fr-CH');
  const [activePage, setActivePage] = useState<ActivePage>('home');
  const market = MARKET_CONFIGS[locale];
  const t = LOCALES[locale];
  const detailT = DETAIL_LOCALES[locale];

  const [project, setProject] = useState<ProjectType>('personal');
  const [amount, setAmount] = useState<number>(market.defaultAmount);
  const [duration, setDuration] = useState<number>(market.defaultDuration);

  const [selectedOffer, setSelectedOffer] = useState<CalculatedOffer | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Sync HTML lang attribute when switching between FR-CH, DE-CH, ES-ES, SR-RS
  useEffect(() => {
    document.documentElement.lang = locale.split('-')[0];
  }, [locale]);

  const handleLocaleChange = (nextLocale: LocaleCode) => {
    const nextMarket = MARKET_CONFIGS[nextLocale];
    setLocale(nextLocale);
    setAmount(nextMarket.defaultAmount);
    setDuration(nextMarket.defaultDuration);
  };

  const handleNavigate = (page: ActivePage) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const offers = useMemo(
    () => generateComparatorOffers(market, amount, duration, project),
    [market, amount, duration, project]
  );

  const bestOffer = useMemo(() => {
    return [...offers].sort((a, b) => a.apr - b.apr)[0];
  }, [offers]);

  const scrollToSection = (id: string) => {
    if (activePage !== 'home') {
      setActivePage('home');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const openSubscription = (offer: CalculatedOffer) => {
    setSelectedOffer(offer);
    setIsModalOpen(true);
  };

  const handleProjectFromShowcase = (chosenProject: ProjectType) => {
    setProject(chosenProject);
    scrollToSection('comparator');
  };

  const handleSubscribeWithProject = (chosenProject: ProjectType) => {
    setProject(chosenProject);
    const projectOffers = generateComparatorOffers(market, amount, duration, chosenProject);
    const topProjectOffer = [...projectOffers].sort((a, b) => a.apr - b.apr)[0];
    openSubscription(topProjectOffer);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#11131A]">
      <Navbar
        t={t.nav}
        activePage={activePage}
        onNavigate={handleNavigate}
        onSimulateClick={() => scrollToSection('simulator')}
      />

      <main className="flex-1">
        {activePage === 'home' ? (
          <>
            <HeroSimulator
              locale={locale}
              onLocaleChange={handleLocaleChange}
              market={market}
              t={t}
              project={project}
              onProjectChange={setProject}
              amount={amount}
              onAmountChange={setAmount}
              duration={duration}
              onDurationChange={setDuration}
              bestOffer={bestOffer}
              onCompareClick={() => scrollToSection('comparator')}
              onDirectSubscribe={openSubscription}
              detailLabel={detailT.shared.exploreDetailsBtn}
              onOpenDetail={() => handleNavigate('simulator')}
            />

            <OfferComparator
              t={t}
              market={market}
              project={project}
              amount={amount}
              duration={duration}
              offers={offers}
              onAmountChange={setAmount}
              onDurationChange={setDuration}
              onSubscribeOffer={openSubscription}
              detailLabel={detailT.shared.exploreDetailsBtn}
              onOpenDetail={() => handleNavigate('comparator')}
            />

            <ProjectShowcase
              t={t.showcase}
              onSelectProject={handleProjectFromShowcase}
              detailLabel={detailT.shared.exploreDetailsBtn}
              onOpenDetail={() => handleNavigate('projects')}
            />

            <ProcessSection
              t={t.process}
              onStartSubscription={() => openSubscription(bestOffer)}
              detailLabel={detailT.shared.exploreDetailsBtn}
              onOpenDetail={() => handleNavigate('process')}
            />

            <FaqSection
              t={t.faq}
              detailLabel={detailT.shared.exploreDetailsBtn}
              onOpenDetail={() => handleNavigate('faq')}
            />
          </>
        ) : (
          <DetailLayout
            activePage={activePage}
            onNavigate={handleNavigate}
            locale={locale}
            onLocaleChange={handleLocaleChange}
            detailT={detailT.shared}
          >
            {activePage === 'simulator' && (
              <SimulatorDetailPage
                t={t}
                detailT={detailT.simulatorDetail}
                market={market}
                project={project}
                onProjectChange={setProject}
                amount={amount}
                onAmountChange={setAmount}
                duration={duration}
                onDurationChange={setDuration}
                offers={offers}
                onSubscribe={openSubscription}
                onNavigate={handleNavigate}
              />
            )}

            {activePage === 'comparator' && (
              <ComparatorDetailPage
                t={t}
                detailT={detailT.comparatorDetail}
                market={market}
                project={project}
                amount={amount}
                duration={duration}
                offers={offers}
                onSubscribe={openSubscription}
              />
            )}

            {activePage === 'projects' && (
              <ProjectsDetailPage
                t={t}
                detailT={detailT.projectsDetail}
                activeProject={project}
                onSelectProjectForSim={setProject}
                onSubscribeProject={handleSubscribeWithProject}
                onNavigate={handleNavigate}
              />
            )}

            {activePage === 'process' && (
              <ProcessDetailPage
                detailT={detailT.processDetail}
                onStartSubscription={() => openSubscription(bestOffer)}
              />
            )}

            {activePage === 'faq' && <FaqDetailPage detailT={detailT.faqDetail} />}
          </DetailLayout>
        )}
      </main>

      <Footer
        t={t}
        detailNav={detailT.shared.navLabels}
        locale={locale}
        onLocaleChange={handleLocaleChange}
        onNavigate={handleNavigate}
      />

      <SubscriptionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        t={t}
        market={market}
        project={project}
        amount={amount}
        duration={duration}
        offer={selectedOffer}
      />
    </div>
  );
}
