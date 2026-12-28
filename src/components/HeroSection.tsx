export function HeroSection() {
  return (
    <section
      className="relative w-full max-w-[1100px] mx-auto px-6 pt-28 pb-24 md:pt-36 md:pb-32 flex flex-col items-center text-center"
      data-purpose="hero-section"
    >
      <h1 className="max-w-[820px] text-[40px] sm:text-[52px] md:text-[62px] font-normal tracking-tighter leading-[1.12] text-[#FAF9F6]">
        I&apos;m Jishnu Shaji, a UX designer crafting quiet, intentional systems.
      </h1>

      <p className="mt-7 max-w-[640px] text-[16px] sm:text-[18px] font-normal leading-[1.6] text-[#A1A1AA]">
        4 years of experience designing multi-tenant AI canvases, tokenized design systems, and
        frictionless enterprise workflows—all grown within my first company.
      </p>

      <div
        aria-hidden="true"
        className="mt-16 emblem-float group cursor-pointer p-4 rounded-2xl bg-[#1A1A1D] border border-[#27272A] hover:border-[#E85D04]/60 shadow-[0_4px_20px_rgba(0,0,0,0.3)] hover:shadow-[0_8px_28px_rgba(232,93,4,0.18)] transition-all duration-300"
        data-purpose="geometric-neural-emblem"
      >
        <svg
          className="w-16 h-16 text-[#FAF9F6] transition-transform duration-500 ease-out group-hover:rotate-45 group-hover:scale-110"
          fill="none"
          viewBox="0 0 64 64"
          xmlns="http://www.w3.org/2000/svg"
        >
          <polygon points="32,4 58,32 32,60 6,32" stroke="currentColor" strokeWidth="1.25" />
          <rect height="28" stroke="#8C877E" strokeWidth="1.25" width="28" x="18" y="18" />
          <line stroke="#3F3F46" strokeDasharray="2 2" strokeWidth="1" x1="32" x2="32" y1="4" y2="60" />
          <line stroke="#3F3F46" strokeDasharray="2 2" strokeWidth="1" x1="6" x2="58" y1="32" y2="32" />
          <circle cx="32" cy="32" fill="#E85D04" r="4" />
          <circle cx="32" cy="4" fill="currentColor" r="1.75" />
          <circle cx="58" cy="32" fill="currentColor" r="1.75" />
          <circle cx="32" cy="60" fill="currentColor" r="1.75" />
          <circle cx="6" cy="32" fill="currentColor" r="1.75" />
        </svg>
      </div>
    </section>
  );
}
