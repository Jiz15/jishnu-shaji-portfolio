import { CONTACT_INDEX } from '../data/portfolioData';
import { RollingText } from './RollingText';

interface FooterProps {
  scrollProgress: number;
}

export function Footer({ scrollProgress }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Scroll-synced tilt angle for the Pablo-inspired bottom-right portrait frame
  const dockRotateY = (scrollProgress - 0.5) * 28;
  const dockRotateX = (1 - scrollProgress) * 8;

  return (
    <footer
      className="w-full bg-[#050505] text-[#FAF9F6] border-t border-white/10"
      data-purpose="site-footer"
      id="connect"
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 md:px-10 pt-20 pb-10">
        {/* Top Editorial Stage (Pablo Sánchez-inspired stark obsidian framing) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end pb-16 border-b border-white/10">
          <div className="lg:col-span-7">
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#A1A1AA]">
              Get in Touch
            </span>
            <h2 className="mt-4 text-[32px] sm:text-[46px] font-normal tracking-tight leading-[1.1] max-w-[600px]">
              Designer for quiet, <span className="font-serif italic text-[#E85D04]">intentional</span>{' '}
              digital systems.
            </h2>

            {/* Pablo Sánchez-style tabular contact index */}
            <div className="mt-10 space-y-3 text-[14.5px]">
              {CONTACT_INDEX.map((row) => (
                <div key={row.code} className="flex flex-wrap items-baseline gap-4 sm:gap-5">
                  <span className="w-4 font-mono text-[12px] text-[#6E6A63] shrink-0">
                    {row.code}
                  </span>
                  <span className="w-20 font-mono text-[11px] uppercase tracking-wider text-[#8C877E] shrink-0">
                    {row.label}
                  </span>
                  <a
                    className="group inline-flex items-center gap-2 font-serif text-[19px] text-[#FAF9F6] hover:text-[#E85D04] transition-colors"
                    href={row.href}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <span>{row.value}</span>
                    <span
                      aria-hidden="true"
                      className="font-sans text-[12px] opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    >
                      ↗
                    </span>
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom-right Scroll-Synced Portrait Frame (Pablo Sánchez corner portrait homage) */}
          <div className="lg:col-span-5 flex lg:justify-end">
            <button
              aria-label="Scroll back to top"
              className="group text-left focus:outline-none"
              type="button"
              onClick={scrollToTop}
            >
              <div className="w-44 h-44 sm:w-52 sm:h-52 rounded-2xl overflow-hidden border border-white/15 bg-[#121214] p-1.5 shadow-2xl">
                <div
                  className="w-full h-full rounded-xl overflow-hidden bg-[#1A1A1D] transition-transform duration-200 ease-out"
                  style={{
                    transform: `perspective(700px) rotateX(${dockRotateX}deg) rotateY(${dockRotateY}deg)`,
                  }}
                >
                  <img
                    alt="Stylized portrait of Jishnu Shaji"
                    className="w-full h-full object-cover object-top grayscale contrast-125 group-hover:grayscale-0 transition-all duration-500"
                    src="./sculpture.jpg"
                  />
                </div>
              </div>
              <span className="mt-2.5 flex items-center justify-between font-mono text-[10.5px] uppercase tracking-widest text-[#71717A] group-hover:text-[#E85D04] transition-colors">
                <span>SCROLL SYNC</span>
                <span>{Math.round(scrollProgress * 100)}%</span>
              </span>
            </button>
          </div>
        </div>

        {/* Dao-inspired action & legal/origin bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <button
            className="group inline-flex items-center gap-2 text-[12px] font-mono uppercase tracking-widest text-[#A1A1AA] hover:text-white transition-colors"
            type="button"
            onClick={scrollToTop}
          >
            <RollingText text="Back to top" />
            <span>↑</span>
          </button>

          <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono uppercase tracking-widest text-[#71717A]">
            <span>CRAFTED IN KOCHI</span>
            <span>•</span>
            <span>© 2025 JISHNU SHAJI</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
