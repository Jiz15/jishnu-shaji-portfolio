import { CASE_STUDIES, PRACTICE_METRICS, type CaseStudy } from '../data/portfolioData';

interface EditorialStatementProps {
  onOpenCaseStudy: (study: CaseStudy) => void;
}

export function EditorialStatement({ onOpenCaseStudy }: EditorialStatementProps) {
  const touchtraks = CASE_STUDIES[0];
  const schoolErp = CASE_STUDIES[1];

  return (
    <section
      className="relative w-full bg-white text-[#0A0A0A] border-b border-[#0A0A0A]/10"
      data-purpose="editorial-statement"
      id="studio"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-editorial-cols" />

      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 md:px-10 py-20 md:py-28">
        <div className="reveal-item inline-flex items-center gap-2 text-[12px] font-medium text-[#5F5C56]">
          <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#E85D04]" />
          <span>Crafting Quiet, Intentional Systems</span>
        </div>

        {/* Na'am Studio-inspired giant editorial headline with inline interactive UI preview chips */}
        <h1 className="reveal-item mt-7 max-w-[1160px] text-[38px] sm:text-[54px] md:text-[72px] font-normal tracking-tightest leading-[1.06] text-[#0A0A0A]">
          <span className="block">Systems That Speak.</span>
          <span className="flex flex-wrap items-center gap-x-3 gap-y-2 mt-1">
            <span>Experiences</span>

            {/* Inline Chip 1: Touchtraks */}
            <button
              aria-label="Preview Touchtraks case study"
              className="group relative inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[#0E1511] border border-[#0A0A0A]/20 shadow-md hover:scale-105 hover:border-[#10B981] transition-all duration-200 align-middle"
              type="button"
              onClick={() => onOpenCaseStudy(touchtraks)}
            >
              <span className="w-2 h-2 rounded-full bg-[#10B981]" />
              <span className="flex flex-col items-start text-left">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#A7F3D0] leading-none">
                  Touchtraks
                </span>
                <span className="mt-1 flex items-center gap-1">
                  <span className="h-1 w-6 rounded-full bg-[#10B981]/70" />
                  <span className="h-1 w-3 rounded-full bg-white/30" />
                </span>
              </span>
            </button>

            {/* Inline Chip 2: School ERP */}
            <button
              aria-label="Preview School ERP case study"
              className="group relative inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[#1A1A1D] border border-[#0A0A0A]/20 shadow-md hover:scale-105 hover:border-[#E85D04] transition-all duration-200 align-middle"
              type="button"
              onClick={() => onOpenCaseStudy(schoolErp)}
            >
              <span className="w-2 h-2 rounded-full bg-[#E85D04]" />
              <span className="flex flex-col items-start text-left">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#FDBA74] leading-none">
                  School ERP
                </span>
                <span className="mt-1 flex items-center gap-1">
                  <span className="h-1 w-4 rounded-full bg-[#E85D04]/80" />
                  <span className="h-1 w-5 rounded-full bg-white/30" />
                </span>
              </span>
            </button>

            <span className="text-[#6E6A63]">That Resonate.</span>
          </span>
        </h1>

        {/* Bottom split: Practice Metrics left + Studio statement right */}
        <div className="mt-16 pt-10 border-t border-[#0A0A0A]/10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-6">
            {PRACTICE_METRICS.map((metric, idx) => (
              <div
                key={metric.label}
                style={{ transitionDelay: `${idx * 70}ms` }}
                className="reveal-item flex flex-col gap-1"
              >
                <span className="text-[32px] md:text-[38px] font-normal tracking-tight text-[#0A0A0A]">
                  {metric.value}
                  {metric.accentSuffix && (
                    <span className="text-[#E85D04]">{metric.accentSuffix}</span>
                  )}
                </span>
                <span className="text-[11.5px] font-mono uppercase tracking-wider text-[#6E6A63]">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>

          <div className="lg:col-span-4 reveal-item">
            <p className="text-[14.5px] leading-relaxed text-[#5F5C56]">
              Four years of shipping foundational enterprise software, tokenized design systems, and
              human-centered workflows—all grown within my first company.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
