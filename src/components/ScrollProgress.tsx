import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HOME_SECTION_LINKS } from '../data/doorWorldData';
import { useMotionCapabilities } from '../hooks/useMotionCapabilities';

gsap.registerPlugin(ScrollTrigger);

interface ScrollProgressProps {
  routeKey?: string;
}

export function ScrollProgress({ routeKey = '/' }: ScrollProgressProps) {
  const { prefersReducedMotion } = useMotionCapabilities();
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion || !barRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        barRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
          },
        }
      );
    });

    return () => ctx.revert();
  }, [prefersReducedMotion, routeKey]);

  if (prefersReducedMotion) return null;

  return (
    <div
      ref={barRef}
      aria-hidden="true"
      style={{ transform: 'scaleX(0)' }}
      className="fixed top-0 left-0 right-0 h-[2px] z-[95] origin-left bg-gradient-to-r from-[#B8733B] via-[#E6C98B] to-[#B8733B] pointer-events-none"
    />
  );
}

interface SectionIndicatorProps {
  visible?: boolean;
}

export function SectionIndicator({ visible = true }: SectionIndicatorProps) {
  const { prefersReducedMotion } = useMotionCapabilities();
  const [activeNumeral, setActiveNumeral] = useState('01');

  useEffect(() => {
    const sections = HOME_SECTION_LINKS.map((l) => document.getElementById(l.sectionId)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const matched = HOME_SECTION_LINKS.find((l) => l.sectionId === entry.target.id);
            if (matched) setActiveNumeral(matched.numeral);
          }
        });
      },
      { rootMargin: '-40% 0px -48% 0px', threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <aside
      aria-label="Current section indicator"
      style={{ opacity: prefersReducedMotion || visible ? 1 : 0 }}
      className="hidden xl:flex fixed right-4 2xl:right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-2 pointer-events-none mix-blend-difference transition-opacity duration-500"
    >
      <span className="font-display text-sm font-medium text-[#E6C98B] tabular-nums">
        {activeNumeral}
      </span>
      <span className="w-[1px] h-10 bg-[#E6C98B]/50" />
      <span className="text-[10px] tracking-[0.2em] text-[#FBF8F3]/75 tabular-nums">
        06
      </span>
    </aside>
  );
}
