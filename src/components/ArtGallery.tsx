import { useEffect, useState } from 'react';
import { ArtistStudioCanvas, useCharacterController } from '../character';
import {
  ART_MEDIUMS,
  ART_PIECES,
  type ArtMedium,
  type ArtPiece,
} from '../data/portfolioData';

interface ArtGalleryProps {
  artVisitKey?: number;
}

function ArtworkVisual({
  piece,
  isLightbox = false,
}: {
  piece: ArtPiece;
  isLightbox?: boolean;
}) {
  if (piece.imageSrc) {
    return (
      <img
        alt={piece.title}
        className={
          isLightbox
            ? 'w-full h-full max-h-[76vh] object-contain bg-[#111111]'
            : 'w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]'
        }
        loading={isLightbox ? undefined : 'lazy'}
        src={piece.imageSrc}
      />
    );
  }

  if (piece.medium === 'Pencil Drawing') {
    return (
      <div
        className="relative w-full h-full flex items-center justify-center p-6 overflow-hidden"
        style={{ backgroundColor: piece.palette[0] }}
      >
        {/* Subtle graphite paper grain & geometric charcoal study */}
        <svg className="w-full h-full max-w-[220px]" fill="none" viewBox="0 0 200 240">
          <ellipse
            cx="100"
            cy="110"
            rx="56"
            ry="74"
            stroke={piece.palette[2]}
            strokeDasharray={piece.id === 'charcoal-form' ? '5 4' : undefined}
            strokeWidth="1.2"
          />
          <path
            d="M44 188 C62 152, 138 152, 156 188"
            stroke={piece.palette[2]}
            strokeWidth="1.2"
          />
          <line
            stroke={piece.palette[1]}
            strokeWidth="0.9"
            x1="100"
            x2="100"
            y1="26"
            y2="196"
          />
          <line
            stroke={piece.palette[1]}
            strokeWidth="0.9"
            x1="34"
            x2="166"
            y1="104"
            y2="104"
          />
          <path
            d="M66 96 Q100 80 134 96 M72 136 Q100 148 128 136"
            stroke={piece.palette[2]}
            strokeOpacity="0.65"
            strokeWidth="1"
          />
          <circle cx="100" cy="104" fill={piece.palette[2]} fillOpacity="0.08" r="36" />
        </svg>
        <span className="absolute bottom-3 left-3 font-mono text-[10px] uppercase tracking-widest text-[#6E6A63]">
          Graphite Study
        </span>
      </div>
    );
  }

  if (piece.medium === 'Painting') {
    return (
      <div
        className="relative w-full h-full overflow-hidden flex items-center justify-center"
        style={{
          background: `linear-gradient(155deg, ${piece.palette[0]} 0%, ${piece.palette[1]}45 55%, ${piece.palette[2]} 100%)`,
        }}
      >
        <div
          className="w-3/4 h-1/2 rounded-full blur-2xl opacity-75"
          style={{ backgroundColor: piece.palette[1] }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-1/3 opacity-85"
          style={{
            background: `linear-gradient(180deg, transparent 0%, ${piece.palette[2]} 100%)`,
          }}
        />
        <span className="absolute bottom-3 left-3 font-mono text-[10px] uppercase tracking-widest text-white/80">
          Canvas Study
        </span>
      </div>
    );
  }

  // Digital Art non-image study
  return (
    <div
      className="relative w-full h-full overflow-hidden flex items-center justify-center"
      style={{ backgroundColor: piece.palette[0] }}
    >
      <div
        className="w-40 h-40 rounded-full blur-xl opacity-85 transition-transform duration-500 group-hover:scale-110"
        style={{ backgroundColor: piece.palette[1] }}
      />
      <div
        className="absolute w-28 h-28 rounded-full border border-white/25"
        style={{ backgroundColor: `${piece.palette[2]}14` }}
      />
      <span className="absolute bottom-3 left-3 font-mono text-[10px] uppercase tracking-widest text-white/70">
        Digital Study
      </span>
    </div>
  );
}

export function ArtGallery({ artVisitKey = 0 }: ArtGalleryProps) {
  const [selectedMedium, setSelectedMedium] = useState<ArtMedium>('All');
  const [activePiece, setActivePiece] = useState<ArtPiece | null>(null);
  const [artistMode, setArtistMode] = useState<'painting' | 'waving'>('painting');
  const { isReducedMotion, isLowPowerDevice } = useCharacterController({
    cursorTrackingIntensity: 0,
  });

  const visiblePieces =
    selectedMedium === 'All'
      ? ART_PIECES
      : ART_PIECES.filter((piece) => piece.medium === selectedMedium);

  useEffect(() => {
    if (!activePiece) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActivePiece(null);
      } else if (e.key === 'ArrowRight') {
        const idx = visiblePieces.findIndex((p) => p.id === activePiece.id);
        setActivePiece(visiblePieces[(idx + 1) % visiblePieces.length]);
      } else if (e.key === 'ArrowLeft') {
        const idx = visiblePieces.findIndex((p) => p.id === activePiece.id);
        setActivePiece(visiblePieces[(idx - 1 + visiblePieces.length) % visiblePieces.length]);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePiece, visiblePieces]);

  return (
    <section
      className="relative w-full min-h-[calc(100vh-4rem)] bg-arch-grid text-[#0A0A0A]"
      id="art"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-editorial-cols" />

      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 md:px-10 pt-8 pb-16 md:pt-10 md:pb-20">
        {/* Centered 3D Artist & Studio Easel Stage above the heading */}
        <div className="pb-8 flex flex-col items-center">
          <div className="relative w-full max-w-[680px] h-[340px] sm:h-[400px] lg:h-[420px]">
            <ArtistStudioCanvas
              isLowPowerDevice={isLowPowerDevice}
              isReducedMotion={isReducedMotion}
              visitKey={artVisitKey}
              onModeChange={setArtistMode}
            />
          </div>
          <p className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#6E6A63] text-center">
            {artistMode === 'waving'
              ? 'Greeting at the studio · Back to painting soon'
              : 'Studio Live · Click artist to wave'}
          </p>
        </div>

        {/* Gallery Hero Header below the 3D Artist Stage */}
        <div className="pt-8 pb-10 border-t border-[#0A0A0A]/10 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-[760px]">
            <span className="inline-flex items-center gap-2 font-mono text-[11.5px] uppercase tracking-widest text-[#6E6A63]">
              <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#E85D04]" />
              Fine &amp; Digital Art
            </span>
            <h1 className="mt-4 text-[38px] sm:text-[52px] md:text-[60px] font-normal tracking-tightest leading-[1.06] text-[#0A0A0A]">
              Pencil Drawings, <span className="font-serif italic">Paintings</span> &amp; Digital
              Art.
            </h1>
            <p className="mt-5 max-w-[560px] text-[15px] leading-relaxed text-[#5F5C56]">
              Outside product design, my studio practice centers on observational graphite drawing,
              traditional paint, and digital studies of light, value, and form.
            </p>
          </div>

          {/* Medium Filter Pills */}
          <div
            aria-label="Filter artworks by medium"
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-full bg-white border border-[#0A0A0A]/12 self-start lg:self-auto shrink-0"
            role="tablist"
          >
            {ART_MEDIUMS.map((medium) => {
              const isSelected = selectedMedium === medium;
              const count =
                medium === 'All'
                  ? ART_PIECES.length
                  : ART_PIECES.filter((p) => p.medium === medium).length;
              return (
                <button
                  key={medium}
                  aria-selected={isSelected}
                  className={`px-3.5 py-1.5 rounded-full text-[12px] font-medium whitespace-nowrap transition-colors ${
                    isSelected
                      ? 'bg-[#0A0A0A] text-white'
                      : 'text-[#5F5C56] hover:text-[#0A0A0A]'
                  }`}
                  role="tab"
                  type="button"
                  onClick={() => setSelectedMedium(medium)}
                >
                  {medium} <span className="font-mono text-[10.5px] opacity-65">({count})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Artwork Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12 pt-4">
          {visiblePieces.map((piece) => (
            <article key={piece.id} className="group flex flex-col">
              <button
                aria-label={`Inspect ${piece.title} (${piece.medium})`}
                className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden border border-[#0A0A0A]/12 bg-white text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D04]"
                type="button"
                onClick={() => setActivePiece(piece)}
              >
                <ArtworkVisual piece={piece} />
                <span className="absolute top-3.5 right-3.5 px-2.5 py-1 rounded-full bg-white/90 border border-[#0A0A0A]/10 font-mono text-[10px] uppercase tracking-widest text-[#0A0A0A] opacity-0 group-hover:opacity-100 transition-opacity">
                  View ↗
                </span>
              </button>

              <div className="mt-4 flex items-baseline justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-widest text-[#8C877E]">
                    <span>{piece.index}</span>
                    <span>·</span>
                    <span className="text-[#E85D04]">{piece.medium}</span>
                  </div>
                  <h2 className="mt-1 text-[19px] font-medium tracking-tight text-[#0A0A0A] group-hover:text-[#E85D04] transition-colors">
                    {piece.title}
                  </h2>
                  <p className="mt-0.5 text-[13px] text-[#5F5C56]">{piece.surface}</p>
                </div>
                <span className="font-mono text-[11.5px] text-[#8C877E] shrink-0">
                  {piece.year}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Studio practice footer */}
        <div className="mt-16 pt-6 border-t border-[#0A0A0A]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12.5px] text-[#6E6A63]">
          <span>
            Original pencil drawings, sketchbook paintings, and digital illustrations by Jishnu
            Shaji.
          </span>
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#8C877E]">
            {visiblePieces.length} Works Shown
          </span>
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePiece && (
        <div
          aria-labelledby="art-lightbox-title"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A]/90 backdrop-blur-sm p-4 md:p-10"
          role="dialog"
          onClick={() => setActivePiece(null)}
        >
          <div
            className="w-full max-w-[960px] rounded-2xl bg-[#FAF9F6] text-[#0A0A0A] border border-white/15 overflow-hidden grid grid-cols-1 md:grid-cols-12 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="md:col-span-7 aspect-[4/5] md:aspect-auto md:min-h-[460px] bg-[#111111] flex items-center justify-center border-b md:border-b-0 md:border-r border-[#0A0A0A]/10">
              <ArtworkVisual isLightbox piece={activePiece} />
            </div>

            <div className="md:col-span-5 p-7 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-[#E85D04]">
                    {activePiece.index} / {activePiece.medium}
                  </span>
                  <button
                    aria-label="Close artwork preview"
                    className="w-8 h-8 rounded-full border border-[#0A0A0A]/15 hover:border-[#E85D04] hover:text-[#E85D04] flex items-center justify-center text-base transition-colors"
                    type="button"
                    onClick={() => setActivePiece(null)}
                  >
                    ×
                  </button>
                </div>

                <h3
                  className="mt-5 text-[28px] font-normal tracking-tight text-[#0A0A0A]"
                  id="art-lightbox-title"
                >
                  {activePiece.title}
                </h3>
                <p className="mt-1 font-mono text-[12px] text-[#6E6A63]">
                  {activePiece.surface} · {activePiece.year}
                </p>

                <p className="mt-5 text-[14.5px] leading-relaxed text-[#45433E]">
                  {activePiece.notes}
                </p>

                <div className="mt-6 flex items-center gap-2">
                  <span className="font-mono text-[10.5px] uppercase tracking-widest text-[#8C877E] mr-2">
                    Palette
                  </span>
                  {activePiece.palette.map((hex) => (
                    <span
                      key={hex}
                      className="w-5 h-5 rounded-full border border-[#0A0A0A]/15"
                      style={{ backgroundColor: hex }}
                      title={hex}
                    />
                  ))}
                </div>
              </div>

              <div className="pt-5 border-t border-[#0A0A0A]/10 flex items-center justify-between text-[12px] font-mono">
                <button
                  className="hover:text-[#E85D04] transition-colors"
                  type="button"
                  onClick={() => {
                    const idx = visiblePieces.findIndex((p) => p.id === activePiece.id);
                    setActivePiece(
                      visiblePieces[(idx - 1 + visiblePieces.length) % visiblePieces.length],
                    );
                  }}
                >
                  ← Prev
                </button>
                <button
                  className="hover:text-[#E85D04] transition-colors"
                  type="button"
                  onClick={() => {
                    const idx = visiblePieces.findIndex((p) => p.id === activePiece.id);
                    setActivePiece(visiblePieces[(idx + 1) % visiblePieces.length]);
                  }}
                >
                  Next →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
