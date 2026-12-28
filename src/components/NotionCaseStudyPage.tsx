import { useMemo, useState } from 'react';
import type { CaseStudyBlock, CaseStudyDocument } from '../data/notionCaseStudyTypes';
import {
  PRODUCT_ENVIRONMENTS,
  PROPOSED_AI_FLOW,
  SCENARIO_ACTION_STATES,
  SEVEN_LAYER_ARCHITECTURE,
  TRADITIONAL_RESOLUTION_FLOW,
} from '../data/ticketCaseStudyData';
import { CaseStudyLightbox, type LightboxImageItem } from './CaseStudyLightbox';
import { RollingText } from './RollingText';

interface NotionCaseStudyPageProps {
  study: CaseStudyDocument;
  onBackToWorks: () => void;
  onOpenProject: (projectId: 'touchtraks' | 'school-erp' | 'hastenway' | 'ticket-management') => void;
}

const IMAGE_GRID_CLASSES: Record<1 | 2 | 3 | 4 | 5, string> = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 md:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
  5: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5',
};

const CARD_GRID_CLASSES: Record<2 | 3 | 4, string> = {
  2: 'grid-cols-1 md:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
};

export function NotionCaseStudyPage({
  study,
  onBackToWorks,
  onOpenProject,
}: NotionCaseStudyPageProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [ticketFlowMode, setTicketFlowMode] = useState<'ai' | 'traditional'>('ai');
  const [activeStateId, setActiveStateId] = useState<(typeof SCENARIO_ACTION_STATES)[number]['id']>(
    'proposed',
  );
  const activeScenario =
    SCENARIO_ACTION_STATES.find((s) => s.id === activeStateId) ?? SCENARIO_ACTION_STATES[0];

  // Build flat ordered list of zoomable images across hero cover + all sections
  const { allImages, indexBySrc } = useMemo(() => {
    const items: LightboxImageItem[] = [
      {
        src: study.coverImage.src,
        caption: study.coverImage.caption,
        section: 'Overview Cover',
      },
    ];
    const map = new Map<string, number>([[study.coverImage.src, 0]]);

    study.sections.forEach((sec) => {
      sec.blocks.forEach((block) => {
        if (block.type !== 'images') return;
        block.items.forEach((img) => {
          if (!map.has(img.src)) {
            map.set(img.src, items.length);
            items.push({
              src: img.src,
              caption: img.caption,
              section: `${sec.number} · ${sec.title}`,
            });
          }
        });
      });
    });

    return { allImages: items, indexBySrc: map };
  }, [study]);

  const openImage = (src: string) => {
    const idx = indexBySrc.get(src);
    if (typeof idx === 'number') {
      setLightboxIndex(idx);
    }
  };

  const renderBlock = (block: CaseStudyBlock, keyIdx: number) => {
    if (block.type === 'subheading') {
      return (
        <div key={keyIdx} className="pt-4">
          <h3 className="text-[20px] sm:text-[22px] font-medium tracking-tight text-[#0A0A0A]">
            {block.title}
          </h3>
          {block.subtitle && (
            <p className="mt-1 text-[14px] text-[#5F5C56]">{block.subtitle}</p>
          )}
        </div>
      );
    }

    if (block.type === 'paragraph') {
      return (
        <p
          key={keyIdx}
          className={`text-[15.5px] leading-[1.72] text-[#3F3D38] max-w-[780px] ${
            block.italic ? 'italic' : ''
          }`}
        >
          {block.emphasisPrefix && (
            <span className="font-semibold text-[#0A0A0A] mr-1.5">{block.emphasisPrefix}</span>
          )}
          {block.text}
        </p>
      );
    }

    if (block.type === 'list') {
      const Tag = block.ordered ? 'ol' : 'ul';
      return (
        <div key={keyIdx} className="rounded-2xl border border-[#0A0A0A]/10 bg-white p-5 sm:p-6">
          {block.title && (
            <h4 className="font-mono text-[11px] uppercase tracking-widest text-[#6E6A63] mb-3.5">
              {block.title}
            </h4>
          )}
          <Tag className="space-y-2.5 text-[14.5px] leading-relaxed text-[#3F3D38]">
            {block.items.map((item, i) => (
              <li key={item} className="flex items-start gap-3">
                <span
                  className="font-mono text-[11px] mt-1 shrink-0"
                  style={{ color: study.accentColor }}
                >
                  {block.ordered ? `${String(i + 1).padStart(2, '0')}.` : '—'}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </Tag>
        </div>
      );
    }

    if (block.type === 'callout') {
      const isAccent = block.tone === 'accent';
      const isMuted = block.tone === 'muted';
      return (
        <div
          key={keyIdx}
          className={`rounded-2xl border p-6 sm:p-7 ${
            isMuted
              ? 'border-[#0A0A0A]/10 bg-[#F5F5F3]'
              : isAccent
                ? 'border-[#0A0A0A]/15 bg-white shadow-sm'
                : 'border-[#0A0A0A]/12 bg-[#FAF9F6]'
          }`}
          style={
            isAccent
              ? { borderLeftWidth: '4px', borderLeftColor: study.accentColor }
              : undefined
          }
        >
          <span
            className="block font-mono text-[10.5px] uppercase tracking-widest mb-2"
            style={{ color: isMuted ? '#6E6A63' : study.accentColor }}
          >
            {block.label}
          </span>
          <p className="text-[16px] sm:text-[17px] leading-[1.6] font-normal text-[#0A0A0A]">
            {block.text}
          </p>
        </div>
      );
    }

    if (block.type === 'flow') {
      return (
        <div key={keyIdx} className="rounded-2xl border border-[#0A0A0A]/12 bg-white p-5 sm:p-6">
          {block.label && (
            <span className="block font-mono text-[10.5px] uppercase tracking-widest text-[#6E6A63] mb-4">
              {block.label}
            </span>
          )}
          <div className="flex flex-wrap items-center gap-2.5">
            {block.steps.map((step, i) => (
              <div key={step} className="inline-flex items-center gap-2.5">
                <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[#0A0A0A]/12 bg-[#FAF9F6] text-[13px] font-medium text-[#0A0A0A]">
                  <span className="font-mono text-[10.5px]" style={{ color: study.accentColor }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>{step}</span>
                </div>
                {i < block.steps.length - 1 && (
                  <span aria-hidden="true" className="font-mono text-[12px] text-[#8C877E]">
                    →
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (block.type === 'cards') {
      const cols = block.columns ?? 3;
      return (
        <div key={keyIdx} className={`grid ${CARD_GRID_CLASSES[cols]} gap-4`}>
          {block.items.map((card) => (
            <div
              key={card.title}
              className="rounded-2xl border border-[#0A0A0A]/12 bg-white p-5 flex flex-col justify-between"
            >
              <div>
                {card.badge && (
                  <span
                    className="inline-block font-mono text-[10px] uppercase tracking-widest mb-2"
                    style={{ color: study.accentColor }}
                  >
                    {card.badge}
                  </span>
                )}
                <h4 className="text-[17px] font-medium tracking-tight text-[#0A0A0A]">
                  {card.title}
                </h4>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#5F5C56]">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      );
    }

    if (block.type === 'table') {
      return (
        <div
          key={keyIdx}
          className="overflow-x-auto rounded-2xl border border-[#0A0A0A]/12 bg-white"
        >
          <table className="w-full text-left border-collapse text-[13.5px]">
            <thead>
              <tr className="border-b border-[#0A0A0A]/12 bg-[#FAF9F6]">
                {block.headers.map((header) => (
                  <th
                    key={header}
                    className="px-5 py-3.5 font-mono text-[10.5px] uppercase tracking-widest text-[#6E6A63]"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#0A0A0A]/10">
              {block.rows.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-[#FAF9F6]/60 transition-colors">
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`px-5 py-3.5 ${
                        cIdx === 0 ? 'font-medium text-[#0A0A0A]' : 'text-[#45433E]'
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }

    if (block.type === 'images') {
      const cols = block.columns ?? 1;
      return (
        <div key={keyIdx} className={`grid ${IMAGE_GRID_CLASSES[cols]} gap-4`}>
          {block.items.map((img) => (
            <figure
              key={img.src}
              className="group relative rounded-2xl border border-[#0A0A0A]/12 bg-white overflow-hidden shadow-[0_4px_20px_rgba(10,10,10,0.04)]"
            >
              <button
                aria-label={`Inspect ${img.caption || 'case study visual'} in fullscreen`}
                className="relative w-full block text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D04]"
                type="button"
                onClick={() => openImage(img.src)}
              >
                <div className="relative bg-[#FAF9F6] overflow-hidden">
                  <img
                    alt={img.caption || 'Notion case study visual'}
                    className={`w-full ${
                      cols === 1 ? 'max-h-[640px] object-contain mx-auto' : 'aspect-[16/10] object-cover object-top'
                    } transition-transform duration-300 group-hover:scale-[1.015]`}
                    loading="lazy"
                    src={img.src}
                  />
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#0A0A0A]/80 text-white font-mono text-[10px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                    Zoom ↗
                  </span>
                </div>
                {img.caption && (
                  <figcaption className="px-4 py-2.5 border-t border-[#0A0A0A]/8 font-mono text-[11px] text-[#6E6A63]">
                    {img.caption}
                  </figcaption>
                )}
              </button>
            </figure>
          ))}
        </div>
      );
    }

    if (block.type === 'video') {
      return (
        <figure
          key={keyIdx}
          className="rounded-2xl border border-[#0A0A0A]/12 bg-white overflow-hidden shadow-sm"
        >
          {block.kind === 'youtube' && block.embedUrl ? (
            <div className="aspect-video w-full bg-[#0A0A0A]">
              <iframe
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
                loading="lazy"
                src={block.embedUrl}
                title={block.caption}
              />
            </div>
          ) : (
            <video
              className="w-full max-h-[580px] bg-[#0A0A0A]"
              controls
              loop
              muted
              playsInline
              preload="metadata"
              src={block.src}
            />
          )}
          <figcaption className="px-5 py-3 border-t border-[#0A0A0A]/10 flex items-center justify-between gap-4 font-mono text-[11px] text-[#6E6A63]">
            <span>{block.caption}</span>
            {block.kind === 'youtube' && (
              <a
                className="text-[#0A0A0A] hover:text-[#E85D04] transition-colors shrink-0"
                href={block.src}
                rel="noreferrer"
                target="_blank"
              >
                Watch on YouTube ↗
              </a>
            )}
          </figcaption>
        </figure>
      );
    }

    if (block.type === 'prototype') {
      return (
        <div
          key={keyIdx}
          className="rounded-2xl border border-[#0A0A0A]/15 bg-white overflow-hidden shadow-lg"
        >
          <div className="px-5 py-3.5 bg-[#0A0A0A] text-white flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-widest text-white/75">
                <span
                  aria-hidden="true"
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: study.accentColor }}
                />
                LIVE INTERACTIVE PROTOTYPE
              </span>
              <h4 className="mt-0.5 text-[15px] font-medium text-white">{block.title}</h4>
            </div>
            <a
              className="px-3.5 py-1.5 rounded-full border border-white/25 hover:bg-white hover:text-[#0A0A0A] font-mono text-[11px] uppercase tracking-widest transition-colors"
              href={block.src}
              rel="noreferrer"
              target="_blank"
            >
              Open Fullscreen ↗
            </a>
          </div>
          <p className="px-5 py-2.5 border-b border-[#0A0A0A]/10 bg-[#FAF9F6] text-[13px] text-[#5F5C56]">
            {block.description}
          </p>
          <iframe
            className="w-full h-[640px] border-0 bg-white"
            loading="lazy"
            src={block.src}
            title={block.title}
          />
        </div>
      );
    }

    if (block.type === 'ticket-interactive') {
      if (block.widget === 'environments') {
        return (
          <div
            key={keyIdx}
            className="rounded-2xl border border-[#0A0A0A]/12 bg-[#FAF9F6] p-5 sm:p-6 space-y-4"
          >
            <div className="rounded-xl border border-[#6366F1]/35 bg-[#6366F1]/[0.06] px-4 py-3 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#0A0A0A]">
                <span className="w-2 h-2 rounded-full bg-[#6366F1]" />
                Shared Core Capability · Ticketing Engine + AI Orchestration
              </span>
              <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#4F46E5]">
                Isolated Tenant Boundaries
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {PRODUCT_ENVIRONMENTS.map((env) => (
                <div
                  key={env.name}
                  className="rounded-xl border border-[#0A0A0A]/12 bg-white p-4 flex flex-col justify-between"
                >
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#8C877E]">
                      Environment
                    </span>
                    <h4 className="mt-1 text-[16px] font-medium text-[#0A0A0A]">{env.name}</h4>
                    <p className="mt-1 text-[13px] text-[#5F5C56]">{env.scope}</p>
                  </div>
                  <div className="mt-3 pt-3 border-t border-[#0A0A0A]/8 space-y-1">
                    {env.isolatedAssets.map((asset) => (
                      <div
                        key={asset}
                        className="flex items-center gap-2 text-[12px] text-[#3F3D38]"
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
        );
      }

      if (block.widget === 'flow-toggle') {
        const steps =
          ticketFlowMode === 'ai' ? PROPOSED_AI_FLOW : TRADITIONAL_RESOLUTION_FLOW;
        return (
          <div
            key={keyIdx}
            className="rounded-2xl border border-[#0A0A0A]/12 bg-[#FAF9F6] p-5 sm:p-6 space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-[10.5px] uppercase tracking-widest text-[#6E6A63]">
                Interactive Workflow Comparison
              </span>
              <div
                aria-label="Workflow comparison toggle"
                className="inline-flex items-center gap-1 p-1 rounded-full bg-white border border-[#0A0A0A]/12"
                role="tablist"
              >
                <button
                  aria-selected={ticketFlowMode === 'ai'}
                  className={`px-3.5 py-1 rounded-full text-[12px] font-medium transition-colors ${
                    ticketFlowMode === 'ai'
                      ? 'bg-[#0A0A0A] text-white'
                      : 'text-[#5F5C56] hover:text-[#0A0A0A]'
                  }`}
                  role="tab"
                  type="button"
                  onClick={() => setTicketFlowMode('ai')}
                >
                  Proposed AI Workflow
                </button>
                <button
                  aria-selected={ticketFlowMode === 'traditional'}
                  className={`px-3.5 py-1 rounded-full text-[12px] font-medium transition-colors ${
                    ticketFlowMode === 'traditional'
                      ? 'bg-[#0A0A0A] text-white'
                      : 'text-[#5F5C56] hover:text-[#0A0A0A]'
                  }`}
                  role="tab"
                  type="button"
                  onClick={() => setTicketFlowMode('traditional')}
                >
                  Traditional Process
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {steps.map((item) => (
                <div
                  key={item.step}
                  className={`rounded-xl border p-4 bg-white ${
                    item.highlight === 'human-gate'
                      ? 'border-[#E85D04]/45'
                      : item.highlight === 'friction'
                        ? 'border-[#DC2626]/30'
                        : item.highlight === 'reuse'
                          ? 'border-[#10B981]/40'
                          : 'border-[#0A0A0A]/12'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10.5px] text-[#8C877E]">STEP {item.step}</span>
                    {item.tag && (
                      <span className="font-mono text-[9.5px] uppercase tracking-wider text-[#6366F1]">
                        {item.tag}
                      </span>
                    )}
                  </div>
                  <h4 className="mt-2 text-[15.5px] font-medium text-[#0A0A0A]">{item.title}</h4>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#5F5C56]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        );
      }

      if (block.widget === 'scenario-states') {
        return (
          <div
            key={keyIdx}
            className="rounded-2xl border border-[#0A0A0A]/12 bg-white p-5 sm:p-6 space-y-5"
          >
            <div className="flex flex-wrap gap-2" role="tablist">
              {SCENARIO_ACTION_STATES.map((state) => {
                const isSelected = state.id === activeScenario.id;
                return (
                  <button
                    key={state.id}
                    aria-selected={isSelected}
                    className={`px-3.5 py-1.5 rounded-full font-mono text-[11px] border transition-colors ${
                      isSelected
                        ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                        : 'bg-[#FAF9F6] text-[#5F5C56] border-[#0A0A0A]/12 hover:text-[#0A0A0A]'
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

            <div className="rounded-xl border border-[#0A0A0A]/10 bg-[#FAF9F6] p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full font-mono text-[10.5px] uppercase tracking-wider bg-white border"
                  style={{ borderColor: activeScenario.badgeColor, color: '#0A0A0A' }}
                >
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: activeScenario.badgeColor }}
                  />
                  {activeScenario.label}
                </span>
                <span className="font-mono text-[10.5px] text-[#8C877E]">
                  TICKET #ERP-4108 · NON-INTERCHANGEABLE STATE
                </span>
              </div>
              <h4 className="text-[17px] font-medium text-[#0A0A0A]">{activeScenario.summary}</h4>
              <p className="text-[14px] leading-relaxed text-[#3F3D38]">{activeScenario.aiAction}</p>
              <div className="pt-3 border-t border-[#0A0A0A]/10 grid grid-cols-1 sm:grid-cols-2 gap-3 text-[12.5px]">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#8C877E] block">
                    Evidence Source
                  </span>
                  <span className="text-[#0A0A0A]">{activeScenario.evidenceSource}</span>
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#8C877E] block">
                    Human Control
                  </span>
                  <span className="text-[#0A0A0A]">{activeScenario.agentControl}</span>
                </div>
              </div>
            </div>
          </div>
        );
      }

      if (block.widget === 'architecture') {
        return (
          <div
            key={keyIdx}
            className="rounded-2xl border border-[#0A0A0A]/12 bg-white divide-y divide-[#0A0A0A]/10 overflow-hidden"
          >
            {SEVEN_LAYER_ARCHITECTURE.map((row) => (
              <div
                key={row.layer}
                className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-[11px] text-[#6366F1] w-7 shrink-0">
                    {row.layer}
                  </span>
                  <h4 className="text-[15.5px] font-medium text-[#0A0A0A]">{row.title}</h4>
                </div>
                <p className="text-[13.5px] text-[#5F5C56] sm:text-right max-w-[460px]">
                  {row.responsibility}
                </p>
              </div>
            ))}
          </div>
        );
      }
    }

    return null;
  };

  return (
    <article
      className="w-full bg-[#F5F5F3] text-[#0A0A0A]"
      data-purpose={`case-study-${study.id}`}
      id={`case-study-${study.id}-top`}
    >
      {/* Sticky Case Study Sub-Bar */}
      <div className="sticky top-16 z-30 w-full bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#0A0A0A]/10 shadow-[0_1px_8px_rgba(10,10,10,0.04)]">
        <div className="w-full max-w-[1440px] mx-auto px-5 md:px-10 h-12 flex items-center justify-between gap-4 text-[12px]">
          <button
            className="inline-flex items-center gap-2 font-mono uppercase tracking-widest text-[#5F5C56] hover:text-[#E85D04] transition-colors whitespace-nowrap shrink-0"
            type="button"
            onClick={onBackToWorks}
          >
            <span>←</span>
            <span>Back to Work</span>
          </button>

          <span className="font-mono text-[11px] uppercase tracking-widest text-[#8C877E] whitespace-nowrap shrink-0">
            {study.caseNumber}
          </span>
        </div>
      </div>

      {/* Editorial Hero Header + Notion Cover Showcase */}
      <header className="relative w-full bg-arch-grid border-b border-[#0A0A0A]/12">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-editorial-cols" />

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 md:px-10 pt-14 pb-16 md:pt-20 md:pb-20">
          <div className="inline-flex items-center gap-2 font-mono text-[11.5px] uppercase tracking-widest text-[#6E6A63]">
            <span
              aria-hidden="true"
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: study.accentColor }}
            />
            <span>{study.eyebrow}</span>
          </div>

          <h1 className="mt-6 max-w-[1120px] text-[34px] sm:text-[48px] md:text-[62px] font-normal tracking-tightest leading-[1.07] text-[#0A0A0A]">
            {study.title}
          </h1>

          <p className="mt-6 max-w-[780px] text-[16px] sm:text-[18px] leading-relaxed text-[#45433E]">
            {study.subtitle}
          </p>

          {/* Metadata Strip */}
          <div className="mt-10 pt-8 border-t border-[#0A0A0A]/12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {study.metadata.map((meta) => (
              <div key={meta.label}>
                <span className="block font-mono text-[10.5px] uppercase tracking-widest text-[#8C877E]">
                  {meta.label}
                </span>
                <span className="mt-1.5 block text-[14px] font-medium text-[#0A0A0A]">
                  {meta.value}
                </span>
              </div>
            ))}
          </div>

          {/* Notion Cover Visual */}
          <figure className="mt-10 group rounded-2xl border border-[#0A0A0A]/15 bg-white overflow-hidden shadow-[0_14px_40px_rgba(10,10,10,0.08)]">
            <button
              aria-label={`Inspect ${study.title} cover image`}
              className="relative w-full block text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D04]"
              type="button"
              onClick={() => openImage(study.coverImage.src)}
            >
              <img
                alt={study.coverImage.caption || study.title}
                className="w-full max-h-[640px] object-cover object-center transition-transform duration-500 group-hover:scale-[1.01]"
                src={study.coverImage.src}
              />
              <span className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-[#0A0A0A]/80 text-white font-mono text-[10.5px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                Inspect Cover ↗
              </span>
            </button>
          </figure>
        </div>
      </header>

      {/* Main Content Sections */}
      <div className="divide-y divide-[#0A0A0A]/10">
        {study.sections.map((section, sIdx) => (
          <section
            key={section.id}
            className={sIdx % 2 === 0 ? 'w-full bg-white' : 'w-full bg-[#FAF9F6]'}
            id={section.id}
          >
            <div className="w-full max-w-[1440px] mx-auto px-5 md:px-10 py-14 md:py-20">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                {/* Sticky Section Rail */}
                <div className="lg:col-span-4">
                  <div className="lg:sticky lg:top-32">
                    <span
                      className="font-mono text-[11px] uppercase tracking-widest"
                      style={{ color: study.accentColor }}
                    >
                      SECTION {section.number}
                    </span>
                    <h2 className="mt-2 text-[26px] sm:text-[32px] font-normal tracking-tight leading-[1.15] text-[#0A0A0A]">
                      {section.title}
                    </h2>
                  </div>
                </div>

                {/* Rich Notion Blocks */}
                <div className="lg:col-span-8 space-y-6">
                  {section.blocks.map((block, bIdx) => renderBlock(block, bIdx))}
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* Bottom Case Study Footer Navigation */}
      <footer className="w-full bg-[#F5F5F3] border-t border-[#0A0A0A]/12">
        <div className="w-full max-w-[1440px] mx-auto px-5 md:px-10 py-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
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
            onClick={() => onOpenProject(study.nextProject.id)}
          >
            <RollingText text={study.nextProject.label} />
            <span>↗</span>
          </button>
        </div>
      </footer>

      <CaseStudyLightbox
        activeIndex={lightboxIndex}
        images={allImages}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
      />
    </article>
  );
}
