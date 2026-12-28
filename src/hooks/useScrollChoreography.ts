import { useEffect, useState } from 'react';
import type { SectionId } from '../data/portfolioData';

export interface ScrollChoreographyState {
  activeSection: SectionId;
  setActiveSection: (section: SectionId) => void;
  scrollY: number;
  scrollProgress: number;
  scrollActionLabel: string;
}

const SECTION_LABELS: Record<SectionId, string> = {
  home: '01 · GREETING',
  studio: '02 · PHILOSOPHY',
  works: '03 · SELECTED WORK',
  capabilities: '04 · CAPABILITIES',
  timeline: '05 · CHRONOLOGY',
  connect: '06 · CONNECT',
  art: '07 · ARTISTIC PRACTICE',
};

/**
 * Tracks normalized scroll progress, staggered `.reveal-item` entrances,
 * and active section state for the scroll choreography and navigation.
 */
export function useScrollChoreography(
  initialSection: SectionId = 'home',
  viewKey = 'portfolio',
): ScrollChoreographyState {
  const [activeSection, setActiveSection] = useState<SectionId>(initialSection);
  const [scrollY, setScrollY] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealItems = document.querySelectorAll<HTMLElement>('.reveal-item');

    let revealObserver: IntersectionObserver | null = null;
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealItems.forEach((el) => el.classList.add('is-visible'));
    } else {
      revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -24px 0px' },
      );
      revealItems.forEach((el) => revealObserver?.observe(el));
    }

    const sectionIds: SectionId[] = ['home', 'studio', 'works', 'capabilities', 'timeline', 'connect'];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    let navObserver: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window && sections.length > 0) {
      navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(entry.target.id as SectionId);
            }
          });
        },
        { threshold: 0.3 },
      );
      sections.forEach((sec) => navObserver?.observe(sec));
    }

    let rafId = 0;
    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const y = window.scrollY;
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        setScrollY(y);
        setScrollProgress(Math.min(1, Math.max(0, y / maxScroll)));
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      revealObserver?.disconnect();
      navObserver?.disconnect();
    };
  }, [viewKey]);

  return {
    activeSection,
    setActiveSection,
    scrollY,
    scrollProgress,
    scrollActionLabel: SECTION_LABELS[activeSection],
  };
}
