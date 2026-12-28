import { useEffect, useState } from 'react';
import type { CaseStudy } from '../data/portfolioData';

interface CaseStudyTakeoverProps {
  study: CaseStudy | null;
  onClose: () => void;
}

/**
 * Full-viewport brand-colored horizontal slide takeover inspired by karinasirqueira.com.
 */
export function CaseStudyTakeover({ study, onClose }: CaseStudyTakeoverProps) {
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    setSlideIndex(0);
  }, [study?.id]);

  useEffect(() => {
    if (!study) return;
    const total = study.slides.length;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setSlideIndex((prev) => (prev + 1) % total);
      if (e.key === 'ArrowLeft') setSlideIndex((prev) => (prev - 1 + total) % total);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [study, onClose]);

  if (!study) return null;

  const slide = study.slides[slideIndex];
  const total = study.slides.length;

  const goPrev = () => setSlideIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setSlideIndex((prev) => (prev + 1) % total);

  return (
    <div
      aria-labelledby="takeover-project-title"
      aria-modal="true"
      className="fixed inset-0 z-50 flex flex-col justify-between transition-colors duration-500"
      role="dialog"
      style={{ backgroundColor: study.takeoverBg, color: study.takeoverText }}
    >
      {/* Minimal corner chrome (Karina style) */}
      <div className="relative z-20 w-full max-w-[1440px] mx-auto px-6 md:px-10 pt-6 flex items-center justify-between">
        <div className="flex items-center gap-3 font-mono text-[12px] uppercase tracking-widest">
          <span id="takeover-project-title">{study.title}</span>
          <span style={{ color: study.takeoverMuted }}>· {study.year}</span>
        </div>

        <div className="flex items-center gap-4">
          <span className="font-mono text-[12px]" style={{ color: study.takeoverMuted }}>
            0{slideIndex + 1} / 0{total}
          </span>
          <button
            aria-label="Close case study takeover"
            className="w-9 h-9 rounded-full border border-white/25 hover:bg-white hover:text-[#0A0A0A] flex items-center justify-center text-lg transition-colors"
            type="button"
            onClick={onClose}
          >
            ×
          </button>
        </div>
      </div>

      {/* Left / Right edge hit-areas */}
      <button
        aria-label="Previous slide"
        className="hidden md:flex fixed left-0 top-20 bottom-20 w-[8vw] z-30 items-center justify-start pl-6 opacity-50 hover:opacity-100 transition-opacity"
        type="button"
        onClick={goPrev}
      >
        <span className="w-10 h-10 rounded-full border border-white/30 bg-black/15 backdrop-blur-sm flex items-center justify-center text-sm">
          ←
        </span>
      </button>

      <button
        aria-label="Next slide"
        className="hidden md:flex fixed right-0 top-20 bottom-20 w-[8vw] z-30 items-center justify-end pr-6 opacity-50 hover:opacity-100 transition-opacity"
        type="button"
        onClick={goNext}
      >
        <span className="w-10 h-10 rounded-full border border-white/30 bg-black/15 backdrop-blur-sm flex items-center justify-center text-sm">
          →
        </span>
      </button>

      {/* Main horizontal slide content */}
      <div className="relative z-20 flex-1 flex items-center justify-center px-6 md:px-28 py-8 overflow-y-auto">
        <div className="w-full max-w-[1040px] grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <span
              className="font-mono text-[11.5px] uppercase tracking-widest"
              style={{ color: study.accentColor }}
            >
              {slide.eyebrow}
            </span>
            <h2 className="mt-4 text-[30px] sm:text-[42px] font-normal tracking-tight leading-[1.12]">
              {slide.headline}
            </h2>
            <p
              className="mt-5 text-[16px] leading-relaxed"
              style={{ color: study.takeoverMuted }}
            >
              {slide.body}
            </p>

            {/* Project info matrix (Dao detail style) */}
            <div className="mt-8 pt-6 border-t border-white/15 grid grid-cols-2 gap-4 text-[13px]">
              <div>
                <span className="block font-mono text-[10.5px] uppercase tracking-widest opacity-60">
                  Role
                </span>
                <span className="mt-1 block">{study.role}</span>
              </div>
              <div>
                <span className="block font-mono text-[10.5px] uppercase tracking-widest opacity-60">
                  Industry
                </span>
                <span className="mt-1 block">{study.industry}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div
              className="rounded-2xl border border-white/20 p-7 shadow-2xl"
              style={{ backgroundColor: study.takeoverSurface }}
            >
              {slide.visualType === 'overview' && (
                <div className="space-y-4">
                  <span className="font-mono text-[11px] uppercase tracking-widest opacity-70">
                    Key UX Contributions
                  </span>
                  <ul className="space-y-3">
                    {study.highlights.map((item, idx) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 p-3.5 rounded-xl bg-black/20 border border-white/10 text-[14px]"
                      >
                        <span
                          className="font-mono text-[11px] mt-0.5"
                          style={{ color: study.accentColor }}
                        >
                          0{idx + 1}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {slide.visualType === 'screens' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-[11px] font-mono opacity-75">
                    <span>SYSTEM ARCHITECTURE</span>
                    <span>{study.services.join(' · ')}</span>
                  </div>
                  <div className="h-44 rounded-xl bg-black/25 border border-white/15 p-5 flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <span
                        className="px-2.5 py-1 rounded-full text-[10.5px] font-mono text-[#0A0A0A]"
                        style={{ backgroundColor: study.accentColor }}
                      >
                        {study.title.toUpperCase()} CANVAS
                      </span>
                      <span className="h-2 w-16 rounded-full bg-white/20" />
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      <div className="h-20 rounded-lg bg-white/10 border border-white/10" />
                      <div className="h-20 rounded-lg bg-white/15 border border-white/20" />
                      <div className="h-20 rounded-lg bg-white/10 border border-white/10" />
                    </div>
                  </div>
                </div>
              )}

              {slide.visualType === 'outcome' && slide.stats && (
                <div className="space-y-5">
                  <span className="font-mono text-[11px] uppercase tracking-widest opacity-70">
                    Measured Outcome
                  </span>
                  <div className="grid grid-cols-3 gap-3">
                    {slide.stats.map((stat) => (
                      <div
                        key={stat.label}
                        className="p-4 rounded-xl bg-black/20 border border-white/10"
                      >
                        <span className="block text-[22px] sm:text-[26px] font-medium">
                          {stat.value}
                        </span>
                        <span className="mt-1 block text-[11px] font-mono uppercase opacity-75">
                          {stat.label}
                        </span>
                      </div>
                    ))}
                  </div>
                  <p className="text-[14px] pt-2 border-t border-white/15 opacity-90">
                    {study.outcome}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom slide navigation pills */}
      <div className="relative z-20 w-full max-w-[1440px] mx-auto px-6 md:px-10 pb-7 flex items-center justify-between">
        <button
          className="md:hidden px-3 py-1.5 rounded-full border border-white/25 text-[12px]"
          type="button"
          onClick={goPrev}
        >
          ← Prev
        </button>

        <div className="mx-auto flex items-center gap-2">
          {study.slides.map((s, idx) => (
            <button
              key={s.eyebrow}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === slideIndex ? 'w-8 bg-white' : 'w-2 bg-white/35 hover:bg-white/60'
              }`}
              type="button"
              onClick={() => setSlideIndex(idx)}
            />
          ))}
        </div>

        <button
          className="md:hidden px-3 py-1.5 rounded-full border border-white/25 text-[12px]"
          type="button"
          onClick={goNext}
        >
          Next →
        </button>
      </div>
    </div>
  );
}
