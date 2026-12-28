import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react';
import { PersonalCharacter, useCharacterController } from '../character';
import type { SectionId } from '../data/portfolioData';

interface HeroSculptureStageProps {
  activeSection: SectionId;
  scrollY: number;
}

export function HeroSculptureStage({
  activeSection,
  scrollY,
}: HeroSculptureStageProps) {
  const [entranceKey, setEntranceKey] = useState(0);
  const [showIntroBubble, setShowIntroBubble] = useState(false);
  const introTimerRef = useRef<number | null>(null);
  const {
    effectiveState,
    poseFrame,
    isWaveActive,
    tilt,
    isReducedMotion,
    isLowPowerDevice,
    triggerWaveSequence,
    settleToIdle,
    handlePointerPosition,
    resetPointer,
  } = useCharacterController({
    initialState: 'idle',
    cursorTrackingIntensity: 1,
    autoPlayGreeting: false,
  });

  const clearIntroTimer = useCallback(() => {
    if (introTimerRef.current !== null) {
      window.clearTimeout(introTimerRef.current);
      introTimerRef.current = null;
    }
  }, []);

  const triggerGreetingIntro = useCallback(() => {
    clearIntroTimer();
    setShowIntroBubble(true);
    triggerWaveSequence('greeting');
    introTimerRef.current = window.setTimeout(() => {
      setShowIntroBubble(false);
    }, 4000);
  }, [clearIntroTimer, triggerWaveSequence]);

  useEffect(() => clearIntroTimer, [clearIntroTimer]);

  // Dismiss intro bubble cleanly when the user scrolls down to sit
  useEffect(() => {
    if (scrollY > 36 && showIntroBubble) {
      clearIntroTimer();
      setShowIntroBubble(false);
    }
  }, [scrollY, showIntroBubble, clearIntroTimer]);

  // Show introduction statically on reduced-motion or low-power/mobile devices
  useEffect(() => {
    if (isReducedMotion || isLowPowerDevice) {
      setShowIntroBubble(true);
    }
  }, [isReducedMotion, isLowPowerDevice]);

  // Scroll-driven subtle vertical centering & scale (no rotation)
  const heroProgress = Math.min(1, Math.max(0, scrollY / 560));
  const scrollTranslateY = isReducedMotion ? 0 : heroProgress * -24;
  const scrollScale = isReducedMotion ? 1 : 1 - heroProgress * 0.08;

  const handlePointerMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    handlePointerPosition(
      (e.clientX - rect.left) / rect.width - 0.5,
      (e.clientY - rect.top) / rect.height - 0.5,
    );
  };

  return (
    <section
      className="relative w-full min-h-[calc(100vh-4rem)] bg-arch-grid flex flex-col justify-between overflow-hidden border-b border-[#0A0A0A]/10"
      data-purpose="hero-sculpture-stage"
      id="home"
      onMouseMove={handlePointerMove}
      onMouseLeave={resetPointer}
    >
      {/* Subtle 4-column hairline overlay */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-editorial-cols" />

      {/* Slow-moving background marquee watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center select-none overflow-hidden"
        style={{
          maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
        }}
      >
        <div className="hero-marquee-track text-[12vw] md:text-[8.5vw] font-semibold tracking-tightest text-[#0A0A0A]/[0.05] leading-none whitespace-nowrap">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-baseline gap-10 pr-10">
              <span>UX</span>
              <span className="font-normal opacity-50">·</span>
              <span>Product</span>
              <span className="font-normal opacity-50">·</span>
              <span>Research</span>
              <span className="font-normal opacity-50">·</span>
              <span className="font-serif italic font-normal">Art</span>
              <span className="font-normal opacity-50">·</span>
              <span>UX</span>
              <span className="font-normal opacity-50">·</span>
              <span>Product</span>
              <span className="font-normal opacity-50">·</span>
              <span>Research</span>
              <span className="font-normal opacity-50">·</span>
              <span className="font-serif italic font-normal">Art</span>
              <span className="font-normal opacity-50">·</span>
            </div>
          ))}
        </div>
      </div>

      {/* Centerpiece: Interactive 3D Character + Studio Chair Proof of Concept */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center py-8 px-4 sm:px-6">
        <div
          className="relative w-full flex items-center justify-center"
          style={{ perspective: '1200px' }}
        >
          <PersonalCharacter
            activeSection={activeSection}
            animationState={effectiveState}
            chairMode
            cursorTrackingIntensity={1}
            dampedTilt={tilt}
            entranceKey={entranceKey}
            isLowPowerDevice={isLowPowerDevice}
            isReducedMotion={isReducedMotion}
            isWaveActive={isWaveActive}
            poseFrame={poseFrame}
            position={{ x: 0, y: scrollTranslateY, z: 0 }}
            rotation={{ x: 0, y: 0, z: 0 }}
            scale={scrollScale}
            scrollY={scrollY}
            transitionDurationMs={180}
            visible
            onActivate={triggerGreetingIntro}
            onEntranceFinished={triggerGreetingIntro}
            onWaveFinished={settleToIdle}
          />

          {/* Editorial intro speech pill synced with arrival wave in front of the chair */}
          <div
            aria-live="polite"
            className={`pointer-events-none absolute z-20 left-[calc(50%+68px)] sm:left-[calc(50%+94px)] top-[10%] sm:top-[12%] transition-all duration-300 ease-out motion-reduce:transition-none ${
              showIntroBubble
                ? 'opacity-100 translate-y-0 scale-100'
                : 'opacity-0 translate-y-2 scale-95'
            }`}
          >
            <div className="relative inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/95 backdrop-blur-md border border-[#0A0A0A]/12 shadow-[0_10px_28px_rgba(10,10,10,0.08)]">
              <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#E85D04] shrink-0" />
              <span className="text-[13px] sm:text-[14px] font-medium tracking-tight text-[#0A0A0A] whitespace-nowrap">
                Hey, I&apos;m Jishnu
              </span>
              <span
                aria-hidden="true"
                className="absolute -left-1.5 top-1/2 -translate-y-1/2 w-3 h-3 rotate-45 bg-white/95 border-l border-b border-[#0A0A0A]/12 rounded-[2px]"
              />
            </div>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-4">
          <p className="text-[11.5px] font-mono uppercase tracking-[0.2em] text-[#6E6A63] text-center">
            Move cursor, click to wave, or scroll
          </p>
          {!isReducedMotion && !isLowPowerDevice && (
            <button
              className="px-3 py-1 rounded-full bg-white/80 hover:bg-[#0A0A0A] text-[#0A0A0A] hover:text-white border border-[#0A0A0A]/12 font-mono text-[10.5px] uppercase tracking-widest transition-colors"
              type="button"
              onClick={() => {
                clearIntroTimer();
                setShowIntroBubble(false);
                settleToIdle();
                setEntranceKey((k) => k + 1);
              }}
            >
              ↺ Replay Walk-In
            </button>
          )}
        </div>
      </div>

      {/* Bottom Metadata Strip */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 md:px-10 pb-7 pt-4 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="flex items-start gap-4 max-w-[460px]">
          <a
            aria-label="Scroll to studio philosophy"
            className="mt-0.5 w-9 h-9 rounded-full bg-white border border-[#0A0A0A]/15 hover:border-[#E85D04] hover:text-[#E85D04] flex items-center justify-center text-[15px] text-[#0A0A0A] transition-colors shrink-0 shadow-sm"
            href="#studio"
          >
            ↓
          </a>
          <p className="text-[13.5px] leading-[1.55] text-[#45433E]">
            <span className="font-medium text-[#0A0A0A]">Jishnu Shaji</span> is a Team Lead UX
            designer shaping product strategy, user research, and enterprise systems—rooted in a
            practice of drawing and painting.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 sm:gap-8 text-[#0A0A0A]">
          <div className="flex items-center gap-2.5">
            <span className="text-[28px] font-normal tracking-tight leading-none">
              04<span className="text-[#E85D04]">+</span>
            </span>
            <span className="text-[11px] leading-[1.25] text-[#6E6A63]">
              Years of
              <br />
              Experience
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <svg
              aria-hidden="true"
              className="w-7 h-7 text-[#0A0A0A]/75"
              fill="none"
              viewBox="0 0 28 28"
            >
              <circle cx="14" cy="14" r="11" stroke="currentColor" strokeWidth="1.2" />
              <ellipse cx="14" cy="14" rx="5.5" ry="11" stroke="currentColor" strokeWidth="1.1" />
              <line stroke="currentColor" strokeWidth="1.1" x1="3" x2="25" y1="14" y2="14" />
            </svg>
            <span className="text-[11px] leading-[1.25] text-[#6E6A63]">
              UX &amp; Product
              <br />
              Systems
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <svg
              aria-hidden="true"
              className="w-7 h-7 text-[#0A0A0A]/75"
              fill="none"
              viewBox="0 0 28 28"
            >
              <circle cx="12.5" cy="12.5" r="7.5" stroke="currentColor" strokeWidth="1.2" />
              <line
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="1.3"
                x1="18"
                x2="24"
                y1="18"
                y2="24"
              />
              <circle cx="12.5" cy="12.5" fill="#E85D04" r="2" />
            </svg>
            <span className="text-[11px] leading-[1.25] text-[#6E6A63]">
              Research &amp;
              <br />
              Problem Solving
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <svg
              aria-hidden="true"
              className="w-7 h-7 text-[#0A0A0A]/75"
              fill="none"
              viewBox="0 0 28 28"
            >
              <circle cx="14" cy="14" r="4" stroke="#E85D04" strokeWidth="1.3" />
              <line stroke="currentColor" strokeWidth="1.2" x1="14" x2="14" y1="2" y2="8" />
              <line stroke="currentColor" strokeWidth="1.2" x1="14" x2="14" y1="20" y2="26" />
              <line stroke="currentColor" strokeWidth="1.2" x1="2" x2="8" y1="14" y2="14" />
              <line stroke="currentColor" strokeWidth="1.2" x1="20" x2="26" y1="14" y2="14" />
              <line stroke="currentColor" strokeWidth="1.2" x1="5.5" x2="9.8" y1="5.5" y2="9.8" />
              <line stroke="currentColor" strokeWidth="1.2" x1="18.2" x2="22.5" y1="18.2" y2="22.5" />
            </svg>
            <span className="text-[11px] leading-[1.25] text-[#6E6A63]">
              Drawing, Paint
              <br />
              &amp; Digital Art
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
