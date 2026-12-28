import { useRef, useState, type KeyboardEvent } from 'react';
import { CAPABILITIES, CAREER_ROLES, CASE_STUDIES, type CaseStudy } from '../data/portfolioData';
import { RollingText } from './RollingText';

interface CapabilitiesAndTimelineProps {
  onSelectCaseStudy: (study: CaseStudy) => void;
}

const CASE_STUDY_BY_ID = new Map(CASE_STUDIES.map((study) => [study.id, study]));

function AccordionIndicator({ isExpanded }: { isExpanded: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex items-center justify-center w-6 h-6 shrink-0 text-[#0A0A0A] group-hover:text-[#E85D04] transition-transform duration-300 motion-reduce:transition-none ${
        isExpanded ? 'rotate-180 text-[#E85D04]' : 'group-hover:rotate-90'
      }`}
    >
      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 14 14">
        <line
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="1.4"
          x1="1.5"
          x2="12.5"
          y1="7"
          y2="7"
        />
        <line
          className={`origin-center transition-all duration-300 motion-reduce:transition-none ${
            isExpanded ? 'scale-y-0 opacity-0' : 'scale-y-100 opacity-100'
          }`}
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="1.4"
          x1="7"
          x2="7"
          y1="1.5"
          y2="12.5"
        />
      </svg>
    </span>
  );
}

export function CapabilitiesAndTimeline({ onSelectCaseStudy }: CapabilitiesAndTimelineProps) {
  const [expandedIndex, setExpandedIndex] = useState<string | null>(null);
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const toggleCapability = (index: string) => {
    setExpandedIndex((prev) => (prev === index ? null : index));
  };

  const handleAccordionKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    const count = CAPABILITIES.length;
    let targetIdx: number | null = null;

    if (e.key === 'ArrowDown') targetIdx = (idx + 1) % count;
    else if (e.key === 'ArrowUp') targetIdx = (idx - 1 + count) % count;
    else if (e.key === 'Home') targetIdx = 0;
    else if (e.key === 'End') targetIdx = count - 1;

    if (targetIdx !== null) {
      e.preventDefault();
      triggerRefs.current[targetIdx]?.focus();
    }
  };

  return (
    <div className="w-full bg-[#FAF9F6] text-[#0A0A0A]">
      {/* Capabilities & Craft Accordion */}
      <section
        className="w-full max-w-[1440px] mx-auto px-5 md:px-10 pt-20 pb-12"
        id="capabilities"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-8">
          <h2 className="font-mono text-[11.5px] uppercase tracking-widest text-[#6E6A63]">
            Capabilities &amp; Craft
          </h2>
          <p className="text-[13.5px] text-[#5F5C56]">
            Turning complex problems into meaningful product experiences.
          </p>
        </div>

        <div className="border-t border-[#0A0A0A]/15 divide-y divide-[#0A0A0A]/15 border-b">
          {CAPABILITIES.map((cap, idx) => {
            const isExpanded = expandedIndex === cap.index;
            const buttonId = `capability-trigger-${cap.index}`;
            const panelId = `capability-panel-${cap.index}`;
            const relatedWorks = cap.relatedWorkIds
              .map((id) => CASE_STUDY_BY_ID.get(id))
              .filter((study): study is CaseStudy => Boolean(study));

            return (
              <div key={cap.index} className="reveal-item py-1">
                <button
                  ref={(el) => {
                    triggerRefs.current[idx] = el;
                  }}
                  aria-controls={panelId}
                  aria-expanded={isExpanded}
                  className="group w-full py-5 text-left flex items-start md:items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D04] rounded-sm"
                  id={buttonId}
                  type="button"
                  onClick={() => toggleCapability(cap.index)}
                  onKeyDown={(e) => handleAccordionKeyDown(e, idx)}
                >
                  <div className="flex-1 min-w-0 flex flex-col md:flex-row md:items-center justify-between gap-2 md:gap-8">
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span
                        className={`font-mono text-[11px] shrink-0 transition-colors duration-200 ${
                          isExpanded
                            ? 'text-[#E85D04]'
                            : 'text-[#8C877E] group-hover:text-[#E85D04]'
                        }`}
                      >
                        {cap.index}
                      </span>
                      <h3
                        className={`text-[19px] sm:text-[21px] md:text-[24px] font-normal tracking-tight uppercase transition-colors duration-200 ${
                          isExpanded
                            ? 'text-[#E85D04]'
                            : 'text-[#0A0A0A] group-hover:text-[#E85D04]'
                        }`}
                      >
                        <RollingText text={cap.title} />
                      </h3>
                    </div>

                    <p className="pl-8 md:pl-0 text-[13.5px] leading-relaxed text-[#5F5C56] md:text-right max-w-[460px]">
                      {cap.shortDescription}
                    </p>
                  </div>

                  <AccordionIndicator isExpanded={isExpanded} />
                </button>

                <div
                  aria-hidden={!isExpanded}
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
                    isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                  id={panelId}
                  role="region"
                >
                  <div className="overflow-hidden">
                    <div className="pl-8 md:pl-9 pr-2 md:pr-10 pb-6 pt-1 space-y-5">
                      <p className="max-w-[720px] text-[14.5px] leading-relaxed text-[#3F3D38]">
                        {cap.expandedDescription}
                      </p>

                      <div className="flex flex-wrap items-center gap-2">
                        {cap.coreSkills.map((skill) => (
                          <span
                            key={skill}
                            className="px-3 py-1 rounded-full border border-[#0A0A0A]/12 text-[12px] text-[#5F5C56]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>

                      {relatedWorks.length > 0 && (
                        <div className="pt-1 flex flex-wrap items-center gap-x-5 gap-y-2">
                          <span className="font-mono text-[10.5px] uppercase tracking-widest text-[#8C877E]">
                            Related Work
                          </span>
                          <div className="flex flex-wrap items-center gap-4">
                            {relatedWorks.map((study) => (
                              <button
                                key={study.id}
                                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#0A0A0A] hover:text-[#E85D04] transition-colors focus:outline-none focus-visible:underline"
                                tabIndex={isExpanded ? 0 : -1}
                                type="button"
                                onClick={() => onSelectCaseStudy(study)}
                              >
                                <span>{study.title}</span>
                                <span aria-hidden="true" className="text-[12px]">
                                  ↗
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12.5px] text-[#6E6A63]">
          <span className="font-mono text-[10.5px] uppercase tracking-widest text-[#8C877E]">
            Artistic Practice
          </span>
          <span>
            Artist outside product screens — pencil drawing, painting, and digital art.
          </span>
        </div>
      </section>

      {/* 4-Year Chronology */}
      <section
        className="w-full max-w-[1440px] mx-auto px-5 md:px-10 py-16 md:py-24"
        data-purpose="career-chronology"
        id="timeline"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-4">
            <span className="inline-flex items-center gap-2 font-mono text-[11.5px] uppercase tracking-widest text-[#6E6A63]">
              <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#E85D04]" />
              4-Year Chronology
            </span>
            <h2 className="mt-3 text-[28px] md:text-[32px] font-normal tracking-tight text-[#0A0A0A]">
              Touchworld Technology LLC
            </h2>
            <p className="mt-3 text-[14px] leading-relaxed text-[#5F5C56]">
              Infopark, Kochi — Four years of continuous growth, shipping foundational enterprise
              software within my first company.
            </p>
          </div>

          <div className="md:col-span-8 divide-y divide-[#0A0A0A]/12 border-t border-[#0A0A0A]/12">
            {CAREER_ROLES.map((role) => (
              <div
                key={role.title}
                style={{ transitionDelay: `${role.delayMs}ms` }}
                className="reveal-item group py-7 px-4 -mx-4 rounded-xl hover:bg-[#EFECE6]/70 transition-colors duration-200 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-[18px] font-medium text-[#0A0A0A] group-hover:text-[#E85D04] transition-colors duration-200">
                      {role.title}
                    </h3>
                    {role.isCurrent ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#E85D04]/10 text-[#E85D04] border border-[#E85D04]/20">
                        <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#E85D04]" />
                        {role.badge}
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#EFECE6] text-[#5F5C56] border border-[#0A0A0A]/10">
                        {role.badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-[14px] text-[#5F5C56]">{role.description}</p>
                </div>
                <span className="font-mono text-[12px] text-[#6E6A63] shrink-0">
                  {role.period}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
