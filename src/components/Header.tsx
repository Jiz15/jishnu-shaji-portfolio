import { NAV_ITEMS, type PortfolioView, type SectionId } from '../data/portfolioData';
import { RollingText } from './RollingText';

interface HeaderProps {
  activeSection: SectionId;
  activeView: PortfolioView;
  onNavigate: (section: SectionId) => void;
}

export function Header({ activeSection, activeView, onNavigate }: HeaderProps) {
  const isArtActive = activeView === 'art';
  const isCaseStudyActive = activeView === 'case-study';

  return (
    <header
      className="sticky top-0 z-40 w-full backdrop-blur-md bg-[#F5F5F3]/85 border-b border-[#0A0A0A]/10"
      data-purpose="top-navigation-bar"
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 md:px-10 h-16 flex items-center justify-between gap-4">
        {/* Left: Pablo Sánchez-inspired dual sans + serif italic signature */}
        <a
          aria-label="Jishnu Shaji Home"
          className="group inline-flex flex-col leading-[1.05] text-[#0A0A0A] select-none shrink-0 whitespace-nowrap"
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
        >
          <span className="text-[15px] font-semibold tracking-tight group-hover:text-[#E85D04] transition-colors">
            Jishnu Shaji
          </span>
          <span className="font-serif italic text-[14px] text-[#5F5C56]">
            Design &amp; systems
          </span>
        </a>

        {/* Center: Clean editorial navigation links + Art tab */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7 whitespace-nowrap">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.id === 'art'
                ? isArtActive
                : isCaseStudyActive
                  ? item.id === 'works'
                  : !isArtActive && activeSection === item.id;

            return (
              <a
                key={item.id}
                aria-current={isActive ? 'page' : undefined}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                }}
                className={`group inline-flex items-center gap-1.5 text-[13px] transition-colors ${
                  isActive
                    ? 'text-[#0A0A0A] font-medium'
                    : 'text-[#6E6A63] hover:text-[#0A0A0A]'
                }`}
              >
                <RollingText text={item.label} />
              </a>
            );
          })}
        </nav>

        {/* Right: Mobile Art toggle + Availability pill + CTA */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            className={`lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[12px] font-medium whitespace-nowrap transition-colors ${
              isArtActive
                ? 'bg-[#E85D04] border-[#E85D04] text-white'
                : 'bg-white border-[#0A0A0A]/12 text-[#0A0A0A] hover:border-[#E85D04]'
            }`}
            type="button"
            onClick={() => onNavigate(isArtActive ? 'home' : 'art')}
          >
            {isArtActive && <span className="font-mono text-[10px] opacity-75">←</span>}
            <span>{isArtActive ? 'UX Work' : 'Art'}</span>
          </button>

          <div className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#0A0A0A]/10 shadow-[0_1px_3px_rgba(0,0,0,0.04)] text-[12px] font-medium text-[#0A0A0A] whitespace-nowrap">
            <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#10B981]" />
            <span>Available for work</span>
          </div>

          <a
            href="#connect"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('connect');
            }}
            className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0A0A0A] hover:bg-[#E85D04] text-white text-[12.5px] font-medium transition-colors duration-200 whitespace-nowrap"
          >
            <RollingText text="Let's talk" />
            <span
              aria-hidden="true"
              className="text-[12px] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            >
              ↗
            </span>
          </a>
        </div>
      </div>
    </header>
  );
}
