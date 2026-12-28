import { CASE_STUDIES, type CaseStudy } from '../data/portfolioData';
import { RollingText } from './RollingText';

interface SelectedWorksProps {
  onSelectCaseStudy: (study: CaseStudy) => void;
}

export function SelectedWorks({ onSelectCaseStudy }: SelectedWorksProps) {
  return (
    <section
      className="w-full bg-[#0A0A0A] text-[#FAF9F6]"
      data-purpose="selected-works"
      id="works"
    >
      <div className="w-full divide-y divide-white/10 border-t border-white/10">
        {CASE_STUDIES.map((study) => (
          <article
            key={study.id}
            className="group relative w-full overflow-hidden transition-colors duration-500 cursor-pointer"
            style={{
              background: `radial-gradient(circle at 75% 40%, ${study.takeoverBg}88 0%, #0A0A0A 68%)`,
            }}
            onClick={() => onSelectCaseStudy(study)}
          >
            {/* Full-width B&W low-opacity project mockup background */}
            {study.previewImage && (
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
                <img
                  alt=""
                  className="w-full h-full object-cover object-center grayscale contrast-110 opacity-[0.14] group-hover:opacity-[0.22] transition-all duration-700 ease-out group-hover:scale-[1.03]"
                  loading="lazy"
                  src={study.previewImage}
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(90deg, rgba(10,10,10,0.88) 0%, rgba(10,10,10,0.52) 55%, rgba(10,10,10,0.75) 100%)',
                  }}
                />
              </div>
            )}

            <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 md:px-10 py-16 md:py-24 flex flex-col gap-10">
              {/* Top metadata edge bar */}
              <div className="flex items-center justify-between text-[11.5px] font-mono uppercase tracking-widest text-[#A1A1AA]">
                <span>
                  {study.index} / {study.category}
                </span>
                <span>{study.year}</span>
              </div>

              {/* Title/Summary left + Action CTA right over full-width B&W background */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                <div className="lg:col-span-8">
                  <h3 className="text-[42px] sm:text-[56px] font-normal tracking-tightest text-white leading-none group-hover:translate-x-1 transition-transform duration-300">
                    {study.stylizedTitle}
                  </h3>
                  <p className="mt-4 text-[15px] leading-relaxed text-[#D4D4D8] max-w-[540px]">
                    {study.summary}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {study.services.map((srv) => (
                      <span
                        key={srv}
                        className="px-3 py-1 rounded-full border border-white/15 bg-black/30 backdrop-blur-sm text-[11.5px] text-white/85"
                      >
                        {srv}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-4 flex lg:justify-end">
                  <button
                    className="group/btn inline-flex items-center gap-2 px-5 py-2.5 rounded-sm border border-white/30 bg-black/25 backdrop-blur-sm hover:border-white hover:bg-white hover:text-[#0A0A0A] text-[12px] font-mono uppercase tracking-widest text-white transition-all duration-200"
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectCaseStudy(study);
                    }}
                  >
                    <RollingText text={study.hasDedicatedPage ? 'Case Study' : 'View More'} />
                    <span aria-hidden="true">↗</span>
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
