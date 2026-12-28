import { useEffect } from 'react';

export interface LightboxImageItem {
  src: string;
  caption?: string;
  section?: string;
}

interface CaseStudyLightboxProps {
  images: LightboxImageItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (idx: number) => void;
}

/**
 * Full-screen editorial lightbox for inspecting case study UI screens,
 * sketches, diagrams, and competitor references in high detail.
 */
export function CaseStudyLightbox({
  images,
  activeIndex,
  onClose,
  onSelectIndex,
}: CaseStudyLightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && images.length > 1) {
        onSelectIndex((activeIndex + 1) % images.length);
      } else if (e.key === 'ArrowLeft' && images.length > 1) {
        onSelectIndex((activeIndex - 1 + images.length) % images.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, images.length, onClose, onSelectIndex]);

  if (activeIndex === null || !images[activeIndex]) return null;
  const current = images[activeIndex];

  return (
    <div
      aria-label="Case study visual inspection"
      aria-modal="true"
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0A0A0A]/94 backdrop-blur-md text-[#FAF9F6] p-4 sm:p-8"
      role="dialog"
      onClick={onClose}
    >
      {/* Top Bar */}
      <div
        className="w-full max-w-[1320px] mx-auto flex items-center justify-between gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#E85D04] shrink-0">
            {String(activeIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
          </span>
          {current.section && (
            <span className="font-mono text-[11px] uppercase tracking-widest text-white/60 truncate">
              {current.section}
            </span>
          )}
        </div>

        <button
          aria-label="Close image preview"
          className="w-9 h-9 rounded-full border border-white/20 hover:border-[#E85D04] hover:text-[#E85D04] flex items-center justify-center text-lg transition-colors shrink-0"
          type="button"
          onClick={onClose}
        >
          ×
        </button>
      </div>

      {/* Main Image Frame */}
      <div
        className="flex-1 min-h-0 w-full max-w-[1320px] mx-auto my-4 flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          alt={current.caption || 'Case study visual'}
          className="max-w-full max-h-full object-contain rounded-xl border border-white/15 bg-white/5 shadow-2xl"
          src={current.src}
        />
      </div>

      {/* Caption & Navigation */}
      <div
        className="w-full max-w-[1320px] mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-[13.5px] text-white/80">
          {current.caption || 'Design & research artifact from Notion case study'}
        </p>

        {images.length > 1 && (
          <div className="flex items-center gap-3 font-mono text-[11.5px] uppercase tracking-widest shrink-0">
            <button
              className="px-3.5 py-1.5 rounded-full border border-white/20 hover:border-white hover:bg-white hover:text-[#0A0A0A] transition-colors"
              type="button"
              onClick={() => onSelectIndex((activeIndex - 1 + images.length) % images.length)}
            >
              ← Prev
            </button>
            <button
              className="px-3.5 py-1.5 rounded-full border border-white/20 hover:border-white hover:bg-white hover:text-[#0A0A0A] transition-colors"
              type="button"
              onClick={() => onSelectIndex((activeIndex + 1) % images.length)}
            >
              Next →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
