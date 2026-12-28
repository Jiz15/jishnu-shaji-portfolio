import { useEffect, useState } from 'react';
import { ArtGallery } from './components/ArtGallery';
import { CapabilitiesAndTimeline } from './components/CapabilitiesAndTimeline';
import { CaseStudyTakeover } from './components/CaseStudyTakeover';
import { EditorialStatement } from './components/EditorialStatement';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSculptureStage } from './components/HeroSculptureStage';
import { NotionCaseStudyPage } from './components/NotionCaseStudyPage';
import { SelectedWorks } from './components/SelectedWorks';
import { type CaseStudy, type PortfolioView, type SectionId } from './data/portfolioData';
import { HASTENWAY_CASE_STUDY, SCHOOL_ERP_CASE_STUDY } from './data/schoolErpAndHastenwayData';
import { TICKET_MANAGEMENT_CASE_STUDY } from './data/ticketCaseStudyData';
import { TOUCHTRAKS_CASE_STUDY } from './data/touchtraksData';
import { useScrollChoreography } from './hooks/useScrollChoreography';

type DedicatedProjectId = 'touchtraks' | 'school-erp' | 'hastenway' | 'ticket-management';

const WORK_HASH_PREFIX = '#/work/';

const DEDICATED_STUDY_MAP = {
  touchtraks: TOUCHTRAKS_CASE_STUDY,
  'school-erp': SCHOOL_ERP_CASE_STUDY,
  hastenway: HASTENWAY_CASE_STUDY,
  'ticket-management': TICKET_MANAGEMENT_CASE_STUDY,
} as const;

function parseDedicatedStudyHash(hash: string): DedicatedProjectId | null {
  if (!hash.startsWith(WORK_HASH_PREFIX)) return null;
  const slug = hash.slice(WORK_HASH_PREFIX.length);
  if (
    slug === 'touchtraks' ||
    slug === 'school-erp' ||
    slug === 'hastenway' ||
    slug === 'ticket-management'
  ) {
    return slug;
  }
  return null;
}

export function App() {
  const [activeCaseStudyId, setActiveCaseStudyId] = useState<DedicatedProjectId | null>(() =>
    parseDedicatedStudyHash(window.location.hash),
  );
  const [activeView, setActiveView] = useState<PortfolioView>(() =>
    parseDedicatedStudyHash(window.location.hash) ? 'case-study' : 'portfolio',
  );
  const { activeSection, setActiveSection, scrollY, scrollProgress } =
    useScrollChoreography('home', activeView);
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);
  const [artVisitKey, setArtVisitKey] = useState(0);

  useEffect(() => {
    const handleHashChange = () => {
      const slug = parseDedicatedStudyHash(window.location.hash);
      if (slug) {
        setSelectedStudy(null);
        setActiveCaseStudyId(slug);
        setActiveView('case-study');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (activeView === 'case-study') {
        setActiveCaseStudyId(null);
        setActiveView('portfolio');
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [activeView]);

  const openDedicatedProject = (projectId: DedicatedProjectId) => {
    setSelectedStudy(null);
    setActiveCaseStudyId(projectId);
    setActiveView('case-study');
    setActiveSection('works');
    const targetHash = `${WORK_HASH_PREFIX}${projectId}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenCaseStudy = (study: CaseStudy) => {
    if (
      study.hasDedicatedPage &&
      (study.id === 'touchtraks' ||
        study.id === 'school-erp' ||
        study.id === 'hastenway' ||
        study.id === 'ticket-management')
    ) {
      openDedicatedProject(study.id);
      return;
    }
    setSelectedStudy(study);
  };

  const handleNavigate = (target: SectionId) => {
    if (target === 'art') {
      if (window.location.hash.startsWith(WORK_HASH_PREFIX)) {
        window.history.pushState(null, '', '#art');
      }
      setActiveCaseStudyId(null);
      setActiveView('art');
      setActiveSection('art');
      setArtVisitKey((k) => k + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const scrollTarget = () => {
      setActiveSection(target);
      if (target === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' });
    };

    if (activeView !== 'portfolio') {
      if (window.location.hash.startsWith(WORK_HASH_PREFIX)) {
        window.history.pushState(null, '', `#${target}`);
      }
      setActiveCaseStudyId(null);
      setActiveView('portfolio');
      window.requestAnimationFrame(() => {
        window.setTimeout(scrollTarget, 40);
      });
    } else {
      scrollTarget();
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F3] text-[#0A0A0A]">
      <Header
        activeSection={activeSection}
        activeView={activeView}
        onNavigate={handleNavigate}
      />

      <main>
        {activeView === 'art' ? (
          <ArtGallery artVisitKey={artVisitKey} />
        ) : activeView === 'case-study' && activeCaseStudyId ? (
          <NotionCaseStudyPage
            study={DEDICATED_STUDY_MAP[activeCaseStudyId]}
            onBackToWorks={() => handleNavigate('works')}
            onOpenProject={openDedicatedProject}
          />
        ) : (
          <>
            <HeroSculptureStage
              activeSection={activeSection}
              scrollY={scrollY}
            />
            <EditorialStatement onOpenCaseStudy={handleOpenCaseStudy} />
            <SelectedWorks onSelectCaseStudy={handleOpenCaseStudy} />
            <CapabilitiesAndTimeline onSelectCaseStudy={handleOpenCaseStudy} />
          </>
        )}
      </main>

      <Footer scrollProgress={scrollProgress} />

      <CaseStudyTakeover study={selectedStudy} onClose={() => setSelectedStudy(null)} />
    </div>
  );
}

export default App;
