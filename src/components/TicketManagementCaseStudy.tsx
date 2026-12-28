import { useState } from 'react';
import { CaseStudyLightbox, type LightboxImageItem } from './CaseStudyLightbox';
import { RollingText } from './RollingText';

const TICKET_NOTION_IMAGES: LightboxImageItem[] = [
  {
    src: './case-studies/ticket/cover.png',
    caption: 'Enterprise Ticket Management + Human-Controlled AI Concept Cover',
    section: 'Overview',
  },
  {
    src: './case-studies/ticket/overview.png',
    caption: '01 · Ticket Management Overview & Evolution',
    section: '01 Overview',
  },
  {
    src: './case-studies/ticket/product-envs.png',
    caption: '02 · Reusable Core with Isolated Product Environments',
    section: '02 Background & Product Context',
  },
  {
    src: './case-studies/ticket/traditional-workflow.png',
    caption: '03 · Traditional Manual Ticket Resolution Process',
    section: '03 Understanding the Problem',
  },
  {
    src: './case-studies/ticket/zoho-desk.png',
    caption: '04 · Competitor Reference — Zoho Desk Helpdesk Exploration',
    section: '04 Research & Discovery',
  },
  {
    src: './case-studies/ticket/directions-hypothesis.png',
    caption: '05 · Strategic Directions & Agentic AI Design Hypothesis',
    section: '05 Design Opportunity',
  },
  {
    src: './case-studies/ticket/proposed-ai-workflow.png',
    caption: '06 · Proposed Six-Step Human-Controlled AI Support Workflow',
    section: '06 Proposed AI Workflow',
  },
  {
    src: './case-studies/ticket/research-limitations.png',
    caption: '04 · Discovery Research Limitations & Open Validation Questions',
    section: '05 Evaluation & Reflection',
  },
];

function NotionVisualCard({
  imageIndex,
  onOpen,
}: {
  imageIndex: number;
  onOpen: (idx: number) => void;
}) {
  const item = TICKET_NOTION_IMAGES[imageIndex];
  if (!item) return null;
  return (
    <figure className="group rounded-2xl border border-[#0A0A0A]/12 bg-white overflow-hidden shadow-[0_6px_24px_rgba(10,10,10,0.05)]">
      <button
        aria-label={`Inspect ${item.caption || 'case study diagram'}`}
        className="relative w-full block text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D04]"
        type="button"
        onClick={() => onOpen(imageIndex)}
      >
        <div className="relative bg-[#FAF9F6] overflow-hidden">
          <img
            alt={item.caption || 'Ticket management visual'}
            className="w-full max-h-[560px] object-contain mx-auto transition-transform duration-300 group-hover:scale-[1.012]"
            loading="lazy"
            src={item.src}
          />
          <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#0A0A0A]/80 text-white font-mono text-[10px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
            Zoom ↗
          </span>
        </div>
        {item.caption && (
          <figcaption className="px-4 py-2.5 border-t border-[#0A0A0A]/8 font-mono text-[11px] text-[#6E6A63]">
            {item.caption}
          </figcaption>
        )}
      </button>
    </figure>
  );
}
import {
  EVALUATION_QUESTIONS,
  KEY_FRICTION_POINTS,
  PRODUCT_ENVIRONMENTS,
  PROJECT_STATUS_SUMMARY,
  PROPOSED_AI_FLOW,
  PROPOSED_MEASURES,
  RESEARCH_LIMITATIONS,
  SCENARIO_ACTION_STATES,
  SEVEN_LAYER_ARCHITECTURE,
  THREE_DIRECTIONS,
  TICKET_METADATA,
  TRADITIONAL_RESOLUTION_FLOW,
  type FlowStep,
} from '../data/ticketCaseStudyData';

interface TicketManagementCaseStudyProps {
  onBackToWorks: () => void;
  onOpenNextProject: () => void;
}

function FlowDiagram({ steps, mode }: { steps: FlowStep[]; mode: 'traditional' | 'ai' }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {steps.map((item, idx) => {
        const isFriction = item.highlight === 'friction';
        const isGate = item.highlight === 'human-gate';
        const isReuse = item.highlight === 'reuse';

        return (
          <div
            key={item.step}
            className={`relative rounded-xl border p-5 flex flex-col justify-between transition-colors ${
              isGate
                ? 'border-[#E85D04]/45 bg-[#E85D04]/[0.05]'
                : isFriction
                  ? 'border-[#DC2626]/30 bg-[#DC2626]/[0.04]'
                  : isReuse
                    ? 'border-[#10B981]/35 bg-[#10B981]/[0.05]'
                    : 'border-[#0A0A0A]/12 bg-white'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-widest text-[#6E6A63]">
                  STEP {item.step}
                </span>
                {item.tag && (
                  <span
                    className={`px-2 py-0.5 rounded-full font-mono text-[10px] uppercase tracking-wider ${
                      isGate
                        ? 'bg-[#E85D04]/15 text-[#E85D04]'
                        : isFriction
                          ? 'bg-[#DC2626]/12 text-[#B91C1C]'
                          : isReuse
                            ? 'bg-[#10B981]/15 text-[#047857]'
                            : 'bg-[#0A0A0A]/5 text-[#5F5C56]'
                    }`}
                  >
                    {item.tag}
                  </span>
                )}
              </div>

              <h4 className="mt-3 text-[17px] font-medium tracking-tight text-[#0A0A0A]">
                {item.title}
              </h4>
              <p className="mt-2 text-[13.5px] leading-relaxed text-[#5F5C56]">{item.detail}</p>
            </div>

            {idx < steps.length - 1 && (
              <div className="mt-4 pt-3 border-t border-[#0A0A0A]/8 flex items-center justify-between font-mono text-[10.5px] text-[#8C877E]">
                <span>{mode === 'traditional' ? 'Manual handoff' : 'Verified transition'}</span>
                <span>→ {steps[idx + 1].step}</span>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function TicketManagementCaseStudy({
  onBackToWorks,
  onOpenNextProject,
}: TicketManagementCaseStudyProps) {
  const [flowMode, setFlowMode] = useState<'ai' | 'traditional'>('ai');
  const [activeStateId, setActiveStateId] = useState<(typeof SCENARIO_ACTION_STATES)[number]['id']>('proposed');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const activeScenario =
    SCENARIO_ACTION_STATES.find((s) => s.id === activeStateId) ?? SCENARIO_ACTION_STATES[0];

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <article
      className="w-full bg-[#F5F5F3] text-[#0A0A0A]"
      data-purpose="ticket-management-case-study"
      id="ticket-case-study-top"
    >
      {/* Sticky Case Study Sub-Bar */}
      <div className="sticky top-16 z-30 w-full bg-[#FAF9F6]/90 backdrop-blur-md border-b border-[#0A0A0A]/10">
        <div className="w-full max-w-[1440px] mx-auto px-5 md:px-10 h-12 flex items-center justify-between gap-4 text-[12px]">
          <button
            className="inline-flex items-center gap-2 font-mono uppercase tracking-widest text-[#5F5C56] hover:text-[#E85D04] transition-colors whitespace-nowrap"
            type="button"
            onClick={onBackToWorks}
          >
            <span>←</span>
            <span>Back to Work</span>
          </button>

          <nav
            aria-label="Case study sections"
            className="hidden md:flex items-center gap-6 font-mono text-[11px] uppercase tracking-widest text-[#6E6A63]"
          >
            {[
              { id: 'cs-overview', label: '01 Overview' },
              { id: 'cs-flowcharts', label: '02 Flowcharts' },
              { id: 'cs-scenario', label: '03 Scenario' },
              { id: 'cs-architecture', label: '04 Architecture' },
              { id: 'cs-evaluation', label: '05 Evaluation' },
            ].map((item) => (
              <button
                key={item.id}
                className="hover:text-[#0A0A0A] transition-colors"
                type="button"
                onClick={() => scrollToSection(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <span className="font-mono text-[11px] uppercase tracking-widest text-[#8C877E] whitespace-nowrap">
            CASE STUDY 04
          </span>
        </div>
      </div>

      {/* Hero Section */}
      <header className="relative w-full bg-arch-grid border-b border-[#0A0A0A]/12">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-editorial-cols" />

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 md:px-10 pt-14 pb-16 md:pt-20 md:pb-24">
          <div className="inline-flex items-center gap-2 font-mono text-[11.5px] uppercase tracking-widest text-[#6E6A63]">
            <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#E85D04]" />
            <span>Ticket Management · Existing Product + AI Concept Exploration</span>
          </div>

          <h1 className="mt-6 max-w-[1120px] text-[34px] sm:text-[48px] md:text-[62px] font-normal tracking-tightest leading-[1.08] text-[#0A0A0A]">
            How might we reduce the <span className="font-serif italic">cognitive</span> and
            operational workload of support teams handling large volumes of tickets?
          </h1>

          <p className="mt-6 max-w-[740px] text-[16px] sm:text-[18px] leading-relaxed text-[#45433E]">
            A UX case study exploring the evolution of an enterprise ticket management system—built
            initially for School ERP and reusable across products—into a human-controlled,
            evidence-backed AI-assisted support experience.
          </p>

          {/* 4-Column Project Metadata */}
          <div className="mt-12 pt-8 border-t border-[#0A0A0A]/12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TICKET_METADATA.map((meta) => (
              <div key={meta.label}>
                <span className="block font-mono text-[10.5px] uppercase tracking-widest text-[#8C877E]">
                  {meta.label}
                </span>
                <span className="mt-1.5 block text-[14.5px] font-medium text-[#0A0A0A]">
                  {meta.value}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <NotionVisualCard imageIndex={0} onOpen={setLightboxIndex} />
          </div>
        </div>
      </header>

      {/* Honest Project Status Banner */}
      <section className="w-full bg-white border-b border-[#0A0A0A]/10" id="cs-overview">
        <div className="w-full max-w-[1440px] mx-auto px-5 md:px-10 py-14 md:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#6E6A63]">
                01 / Context &amp; Transparency
              </span>
              <h2 className="mt-2 text-[28px] md:text-[34px] font-normal tracking-tight">
                Separating Shipped Product Work from Proposed AI Exploration
              </h2>
            </div>
            <p className="max-w-[380px] text-[13.5px] text-[#5F5C56]">
              The AI-assisted workflow is a design exploration; usability and operational impact
              require live evaluation before being claimed as outcomes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROJECT_STATUS_SUMMARY.map((bucket) => (
              <div
                key={bucket.heading}
                className="rounded-2xl border border-[#0A0A0A]/12 bg-[#FAF9F6] p-6"
              >
                <div className="flex items-center gap-2 mb-4">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      bucket.tone === 'completed'
                        ? 'bg-[#10B981]'
                        : bucket.tone === 'proposed'
                          ? 'bg-[#E85D04]'
                          : 'bg-[#71717A]'
                    }`}
                  />
                  <h3 className="font-mono text-[11.5px] uppercase tracking-widest text-[#0A0A0A]">
                    {bucket.heading}
                  </h3>
                </div>
                <ul className="space-y-2.5 text-[13.5px] text-[#45433E]">
                  {bucket.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="font-mono text-[11px] text-[#8C877E] mt-0.5">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* 4 Key Friction Points */}
          <div className="mt-16 pt-12 border-t border-[#0A0A0A]/10">
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#6E6A63]">
              Core Friction Identified
            </span>
            <h3 className="mt-2 text-[24px] md:text-[28px] font-normal tracking-tight">
              Why Managing Ticket Queues Alone Isn’t Enough
            </h3>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {KEY_FRICTION_POINTS.map((point) => (
                <div
                  key={point.index}
                  className="rounded-xl border border-[#0A0A0A]/12 bg-white p-5"
                >
                  <span className="font-mono text-[11px] text-[#E85D04]">{point.index}</span>
                  <h4 className="mt-2 text-[17px] font-medium text-[#0A0A0A]">{point.title}</h4>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#5F5C56]">
                    {point.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* UX Visual #1: Multi-Product Reusability vs Workspace Isolation */}
          <div className="mt-16 rounded-2xl bg-[#0A0A0A] text-[#FAF9F6] p-7 md:p-10 border border-white/10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-8 border-b border-white/10">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-widest text-[#E85D04]">
                  UX Architecture Diagram · Multi-Product Isolation
                </span>
                <h3 className="mt-2 text-[24px] md:text-[28px] font-normal tracking-tight">
                  One Reusable Ticketing Core, Strict Product Boundaries
                </h3>
              </div>
              <p className="max-w-[400px] text-[13.5px] text-[#A1A1AA]">
                Reusability did not mean mixing support workspaces—each product keeps isolated
                tickets, knowledge bases, escalation rules, and permissions.
              </p>
            </div>

            {/* Shared Core Bar */}
            <div className="mt-8 rounded-xl border border-[#E85D04]/40 bg-[#E85D04]/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-[#E85D04]" />
                <span className="font-mono text-[12px] uppercase tracking-widest text-white">
                  Shared Core Capability · Ticketing Engine + AI Orchestration
                </span>
              </div>
              <span className="font-mono text-[11px] text-[#FDBA74]">
                REUSABLE PATTERNS · ISOLATED TENANT DATA
              </span>
            </div>

            {/* Vertical connectors */}
            <div aria-hidden="true" className="hidden md:grid grid-cols-3 gap-6 h-8">
              {[0, 1, 2].map((col) => (
                <div key={col} className="flex justify-center">
                  <div className="w-[1px] h-full bg-white/25" />
                </div>
              ))}
            </div>

            {/* Isolated Product Environments */}
            <div className="mt-4 md:mt-0 grid grid-cols-1 md:grid-cols-3 gap-5">
              {PRODUCT_ENVIRONMENTS.map((env) => (
                <div
                  key={env.name}
                  className="rounded-xl border border-white/15 bg-[#141417] p-5"
                >
                  <span className="font-mono text-[10.5px] uppercase tracking-widest text-[#A1A1AA]">
                    Isolated Environment
                  </span>
                  <h4 className="mt-1.5 text-[19px] font-medium text-white">{env.name}</h4>
                  <p className="mt-1 text-[13px] text-[#A1A1AA]">{env.scope}</p>
                  <div className="mt-4 pt-3 border-t border-white/10 space-y-1.5">
                    {env.isolatedAssets.map((asset) => (
                      <div
                        key={asset}
                        className="flex items-center gap-2 text-[12.5px] text-[#D4D4D8]"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                        <span>{asset}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Notion Visuals: Overview & Multi-Product Isolation */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            <NotionVisualCard imageIndex={1} onOpen={setLightboxIndex} />
            <NotionVisualCard imageIndex={2} onOpen={setLightboxIndex} />
          </div>
        </div>
      </section>

      {/* Section 02: Interactive Flowcharts & Explored Directions */}
      <section className="w-full bg-[#FAF9F6] border-b border-[#0A0A0A]/10" id="cs-flowcharts">
        <div className="w-full max-w-[1440px] mx-auto px-5 md:px-10 py-16 md:py-24">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#6E6A63]">
                02 / Workflow Flowcharts &amp; Design Directions
              </span>
              <h2 className="mt-2 text-[28px] md:text-[36px] font-normal tracking-tight">
                From Manual Ticket Queues to Human-Controlled AI Assistance
              </h2>
            </div>

            <div
              aria-label="Workflow comparison toggle"
              className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1 p-1 rounded-2xl sm:rounded-full bg-white border border-[#0A0A0A]/12 self-start lg:self-auto max-w-full"
              role="tablist"
            >
              <button
                aria-selected={flowMode === 'ai'}
                className={`px-3.5 sm:px-4 py-1.5 rounded-xl sm:rounded-full text-[12px] font-medium whitespace-nowrap transition-colors ${
                  flowMode === 'ai' ? 'bg-[#0A0A0A] text-white' : 'text-[#5F5C56] hover:text-[#0A0A0A]'
                }`}
                role="tab"
                type="button"
                onClick={() => setFlowMode('ai')}
              >
                Proposed AI Workflow (6 Steps)
              </button>
              <button
                aria-selected={flowMode === 'traditional'}
                className={`px-3.5 sm:px-4 py-1.5 rounded-xl sm:rounded-full text-[12px] font-medium whitespace-nowrap transition-colors ${
                  flowMode === 'traditional'
                    ? 'bg-[#0A0A0A] text-white'
                    : 'text-[#5F5C56] hover:text-[#0A0A0A]'
                }`}
                role="tab"
                type="button"
                onClick={() => setFlowMode('traditional')}
              >
                Traditional &amp; KB Loop
              </button>
            </div>
          </div>

          <FlowDiagram
            mode={flowMode}
            steps={flowMode === 'ai' ? PROPOSED_AI_FLOW : TRADITIONAL_RESOLUTION_FLOW}
          />

          {/* Three Explored Directions + Hypothesis */}
          <div className="mt-16 pt-12 border-t border-[#0A0A0A]/12">
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#6E6A63]">
              Three Strategic Directions Evaluated
            </span>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
              {THREE_DIRECTIONS.map((dir) => (
                <div
                  key={dir.index}
                  className={`rounded-xl border p-6 ${
                    dir.isSelected
                      ? 'border-[#E85D04] bg-white shadow-sm'
                      : 'border-[#0A0A0A]/12 bg-white/60'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] text-[#8C877E]">
                      DIRECTION {dir.index}
                    </span>
                    {dir.isSelected && (
                      <span className="px-2.5 py-0.5 rounded-full bg-[#E85D04]/10 text-[#E85D04] font-mono text-[10px] uppercase">
                        Explored Further
                      </span>
                    )}
                  </div>
                  <h3 className="mt-3 text-[19px] font-medium text-[#0A0A0A]">{dir.title}</h3>
                  <p className="mt-2 text-[13.5px] text-[#5F5C56]">{dir.summary}</p>
                  <p className="mt-4 pt-3 border-t border-[#0A0A0A]/10 text-[13px] text-[#3F3D38]">
                    {dir.limitationOrOpportunity}
                  </p>
                </div>
              ))}
            </div>

            <blockquote className="mt-8 rounded-2xl border border-[#0A0A0A]/12 bg-white p-6 md:p-8">
              <span className="block font-mono text-[10.5px] uppercase tracking-widest text-[#E85D04]">
                Design Hypothesis (To Be Evaluated)
              </span>
              <p className="mt-2 text-[17px] md:text-[20px] font-normal leading-relaxed text-[#0A0A0A]">
                “If support agents receive context-aware investigation, evidence-backed
                recommendations, and controlled assistance with permitted actions, they may spend
                less effort on repetitive tasks while retaining full control over important
                decisions.”
              </p>
            </blockquote>

            {/* Notion Workflow & Discovery Visuals */}
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
              <NotionVisualCard imageIndex={3} onOpen={setLightboxIndex} />
              <NotionVisualCard imageIndex={4} onOpen={setLightboxIndex} />
              <NotionVisualCard imageIndex={5} onOpen={setLightboxIndex} />
              <NotionVisualCard imageIndex={6} onOpen={setLightboxIndex} />
            </div>
          </div>
        </div>
      </section>

      {/* Section 03: Concrete Scenario & Interactive 5 Action States */}
      <section className="w-full bg-[#0A0A0A] text-[#FAF9F6] border-b border-white/10" id="cs-scenario">
        <div className="w-full max-w-[1440px] mx-auto px-5 md:px-10 py-16 md:py-24">
          <div className="max-w-[780px]">
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#E85D04]">
              03 / Concrete Prototype Scenario · Trust, Control &amp; Failure
            </span>
            <h2 className="mt-2 text-[28px] md:text-[36px] font-normal tracking-tight">
              Scenario: “I am unable to mark attendance for my class in School ERP.”
            </h2>
            <p className="mt-3 text-[14.5px] leading-relaxed text-[#A1A1AA]">
              Because an AI assistant can misinterpret incomplete tickets or encounter unavailable
              permissions, the interface separates five non-interchangeable action states. Inspect
              each state below:
            </p>
          </div>

          {/* Interactive 5-State Selector */}
          <div
            aria-label="AI action states"
            className="mt-8 flex flex-wrap gap-2"
            role="tablist"
          >
            {SCENARIO_ACTION_STATES.map((state) => {
              const isSelected = state.id === activeScenario.id;
              return (
                <button
                  key={state.id}
                  aria-selected={isSelected}
                  className={`px-4 py-2 rounded-full font-mono text-[11.5px] border transition-all ${
                    isSelected
                      ? 'bg-white text-[#0A0A0A] border-white'
                      : 'bg-[#141416] text-[#A1A1AA] border-white/15 hover:text-white'
                  }`}
                  role="tab"
                  type="button"
                  onClick={() => setActiveStateId(state.id)}
                >
                  {state.label}
                </button>
              );
            })}
          </div>

          {/* Interactive Ticket Workspace Simulation */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 rounded-2xl border border-white/15 bg-[#121215] p-6 md:p-8">
            {/* Left: Ticket Context */}
            <div className="lg:col-span-5 space-y-5 border-b lg:border-b-0 lg:border-r border-white/10 pb-6 lg:pb-0 lg:pr-6">
              <div className="flex items-center justify-between text-[11px] font-mono text-[#A1A1AA]">
                <span>TICKET #ERP-4108</span>
                <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-white">
                  SCHOOL ERP ENV
                </span>
              </div>
              <div>
                <h3 className="text-[20px] font-medium text-white">
                  Unable to mark attendance for Class 8B
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#A1A1AA]">
                  “I am unable to mark attendance for my class in School ERP. The save button stays
                  disabled when I open today’s register.”
                </p>
              </div>
              <div className="rounded-xl bg-black/40 border border-white/10 p-4 space-y-2 text-[12.5px]">
                <span className="block font-mono text-[10.5px] uppercase tracking-widest text-[#71717A]">
                  Retrieved Knowledge Evidence
                </span>
                <p className="text-[#E4E4E7]">{activeScenario.evidenceSource}</p>
              </div>
            </div>

            {/* Right: AI State Panel & Human Control */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full font-mono text-[11px] uppercase tracking-wider text-white"
                    style={{ backgroundColor: `${activeScenario.badgeColor}33`, border: `1px solid ${activeScenario.badgeColor}` }}
                  >
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: activeScenario.badgeColor }}
                    />
                    {activeScenario.label}
                  </span>
                  <span className="font-mono text-[11px] text-[#71717A]">
                    NON-INTERCHANGEABLE STATE
                  </span>
                </div>

                <h4 className="text-[19px] font-medium text-white">{activeScenario.summary}</h4>
                <p className="text-[14px] leading-relaxed text-[#D4D4D8]">
                  {activeScenario.aiAction}
                </p>

                <div className="rounded-xl bg-[#1A1A1F] border border-white/10 p-4">
                  <span className="block font-mono text-[10.5px] uppercase tracking-widest text-[#E85D04]">
                    Uncertainty &amp; Transparency Note
                  </span>
                  <p className="mt-1 text-[13.5px] text-[#D4D4D8]">
                    {activeScenario.uncertaintyNote}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="text-[13px] text-[#A1A1AA]">
                  <strong className="text-white font-medium">Human Control:</strong>{' '}
                  {activeScenario.agentControl}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 04: 7-Layer Conceptual Product Architecture */}
      <section className="w-full bg-white border-b border-[#0A0A0A]/10" id="cs-architecture">
        <div className="w-full max-w-[1440px] mx-auto px-5 md:px-10 py-16 md:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#6E6A63]">
                04 / Conceptual System Architecture
              </span>
              <h2 className="mt-2 text-[28px] md:text-[34px] font-normal tracking-tight">
                Seven-Layer Orchestration with Policy &amp; Audit Boundaries
              </h2>
            </div>
            <p className="max-w-[360px] text-[13.5px] text-[#5F5C56]">
              Conceptual architecture separating UI oversight, scoped retrieval, permission gates,
              and verification—dependent on real API feasibility.
            </p>
          </div>

          <div className="border-t border-[#0A0A0A]/15 divide-y divide-[#0A0A0A]/15 border-b">
            {SEVEN_LAYER_ARCHITECTURE.map((row) => (
              <div
                key={row.layer}
                className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-[11.5px] text-[#E85D04] w-8 shrink-0">
                    {row.layer}
                  </span>
                  <h3 className="text-[18px] font-medium text-[#0A0A0A]">{row.title}</h3>
                </div>
                <p className="pl-12 sm:pl-0 text-[14px] text-[#5F5C56] sm:text-right max-w-[560px]">
                  {row.responsibility}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 05: Research Limitations, Evaluation Plan & Reflection */}
      <section className="w-full bg-[#FAF9F6]" id="cs-evaluation">
        <div className="w-full max-w-[1440px] mx-auto px-5 md:px-10 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5">
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#6E6A63]">
                05 / Research Limitations &amp; Next Steps
              </span>
              <h2 className="mt-2 text-[28px] md:text-[34px] font-normal tracking-tight">
                Evaluation Plan &amp; Honest Reflection
              </h2>
              <p className="mt-4 text-[14.5px] leading-relaxed text-[#5F5C56]">
                Introducing AI does not automatically improve a workflow. A useful support
                experience depends on understanding agent behavior, respecting system constraints,
                and designing for failure as carefully as for success.
              </p>

              <div className="mt-8 rounded-xl border border-[#0A0A0A]/12 bg-white p-5">
                <span className="font-mono text-[10.5px] uppercase tracking-widest text-[#E85D04]">
                  Current Research Limitations
                </span>
                <ul className="mt-3 space-y-2.5 text-[13.5px] text-[#45433E]">
                  {RESEARCH_LIMITATIONS.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="font-mono text-[11px] text-[#8C877E] mt-0.5">·</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <NotionVisualCard imageIndex={7} onOpen={setLightboxIndex} />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="rounded-2xl border border-[#0A0A0A]/12 bg-white p-6 md:p-8">
                <span className="font-mono text-[11px] uppercase tracking-widest text-[#6E6A63]">
                  Usability Evaluation Research Questions
                </span>
                <ul className="mt-4 space-y-3 text-[14.5px] text-[#0A0A0A]">
                  {EVALUATION_QUESTIONS.map((q, idx) => (
                    <li key={q} className="flex items-start gap-3">
                      <span className="font-mono text-[11.5px] text-[#E85D04] mt-0.5">
                        Q{idx + 1}
                      </span>
                      <span>{q}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#0A0A0A]/12 bg-white p-6 md:p-8">
                <span className="font-mono text-[11px] uppercase tracking-widest text-[#6E6A63]">
                  Proposed Future Success Measures (Not Claimed Outcomes)
                </span>
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {PROPOSED_MEASURES.map((measure) => (
                    <div
                      key={measure}
                      className="px-3.5 py-2.5 rounded-lg border border-[#0A0A0A]/10 bg-[#FAF9F6] text-[13px] text-[#3F3D38]"
                    >
                      {measure}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Live Interactive HTML Prototype Embedded from Notion */}
          <div className="mt-14 rounded-2xl border border-[#0A0A0A]/15 bg-white overflow-hidden shadow-lg">
            <div className="px-5 py-3.5 bg-[#0A0A0A] text-white flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-widest text-[#A78BFA]">
                  <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#6366F1]" />
                  10 / INTERACTIVE TICKETING PROTOTYPE
                </span>
                <h3 className="mt-0.5 text-[15px] font-medium text-white">
                  Touchworld Ticketing Demo — Live Interactive Prototype
                </h3>
              </div>
              <a
                className="px-3.5 py-1.5 rounded-full border border-white/25 hover:bg-white hover:text-[#0A0A0A] font-mono text-[11px] uppercase tracking-widest transition-colors"
                href="./case-studies/ticket/Touchworld_ticketing_demo.html"
                rel="noreferrer"
                target="_blank"
              >
                Open Fullscreen ↗
              </a>
            </div>
            <p className="px-5 py-2.5 border-b border-[#0A0A0A]/10 bg-[#FAF9F6] text-[13px] text-[#5F5C56]">
              Research and design artifact from Notion demonstrating ticket triage, AI investigation
              panel, knowledge evidence retrieval, approval gates, and activity history.
            </p>
            <iframe
              className="w-full h-[640px] border-0 bg-white"
              loading="lazy"
              src="./case-studies/ticket/Touchworld_ticketing_demo.html"
              title="Touchworld ticketing interactive prototype"
            />
          </div>

          {/* Bottom Case Study Footer Navigation */}
          <div className="mt-16 pt-8 border-t border-[#0A0A0A]/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <button
              className="group inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-widest text-[#5F5C56] hover:text-[#0A0A0A] transition-colors"
              type="button"
              onClick={onBackToWorks}
            >
              <span>←</span>
              <RollingText text="Back to Selected Works" />
            </button>

            <button
              className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0A0A0A] hover:bg-[#E85D04] text-white text-[12px] font-mono uppercase tracking-widest transition-colors"
              type="button"
              onClick={onOpenNextProject}
            >
              <RollingText text="Next: Touchtraks" />
              <span>↗</span>
            </button>
          </div>
        </div>
      </section>

      <CaseStudyLightbox
        activeIndex={lightboxIndex}
        images={TICKET_NOTION_IMAGES}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
      />
    </article>
  );
}
