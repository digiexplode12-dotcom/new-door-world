import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Factory, Mail, MapPin, Navigation, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/doorWorldData';
import { useMotionCapabilities } from '../hooks/useMotionCapabilities';
import { LinkRollText, MagneticButton } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

export function DoorOpeningCtaBanner() {
  const { prefersReducedMotion, isDesktopPointer } = useMotionCapabilities();
  const sectionRef = useRef<HTMLElement>(null);
  const [mobileOpened, setMobileOpened] = useState(prefersReducedMotion);
  const [mobileDoorsRemoved, setMobileDoorsRemoved] = useState(prefersReducedMotion);
  const openedRef = useRef(prefersReducedMotion);

  // Desktop (>= 1024px): Unchanged GSAP ScrollTrigger 4-door swing
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      const doors = el.querySelectorAll<HTMLElement>('.cta-door-leaf');

      mm.add('(min-width: 1024px)', () => {
        gsap.fromTo(
          doors,
          { rotateY: 0 },
          {
            rotateY: (idx) => (idx % 2 === 0 ? -74 : 74),
            duration: 1.05,
            stagger: 0.14,
            ease: 'power3.inOut',
            scrollTrigger: {
              trigger: el,
              start: 'top 72%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const triggerMobileOpen = useCallback(() => {
    if (openedRef.current) return;
    openedRef.current = true;
    setMobileOpened(true);
  }, []);

  // Remove mobile door layer completely once CSS transition finishes (plus hard 1250ms guarantee)
  useEffect(() => {
    if (!mobileOpened || mobileDoorsRemoved) return;
    const timer = window.setTimeout(() => {
      setMobileDoorsRemoved(true);
    }, 1250);
    return () => window.clearTimeout(timer);
  }, [mobileOpened, mobileDoorsRemoved]);

  // Mobile/tablet (< 1024px): IntersectionObserver (0.25) + rAF scroll check + 2.5s mount fallback
  useEffect(() => {
    if (window.innerWidth >= 1024) return;

    if (prefersReducedMotion) {
      openedRef.current = true;
      setMobileOpened(true);
      setMobileDoorsRemoved(true);
      return;
    }

    const el = sectionRef.current;
    if (!el) return;

    const isInViewport = () => {
      const rect = el.getBoundingClientRect();
      return rect.top < window.innerHeight * 0.9 && rect.bottom > 0;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
          triggerMobileOpen();
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);

    let rafId = 0;
    const checkOnScroll = () => {
      rafId = 0;
      if (!openedRef.current && isInViewport()) {
        triggerMobileOpen();
        observer.disconnect();
      }
    };
    const onScroll = () => {
      if (!rafId && !openedRef.current) {
        rafId = window.requestAnimationFrame(checkOnScroll);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    // Hard 2.5s fallback if banner is already in viewport on mount/jump
    const fallbackTimer = window.setTimeout(() => {
      if (!openedRef.current && el.getBoundingClientRect().top < window.innerHeight && el.getBoundingClientRect().bottom > 0) {
        triggerMobileOpen();
        observer.disconnect();
      }
    }, 2500);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
      window.clearTimeout(fallbackTimer);
    };
  }, [prefersReducedMotion, triggerMobileOpen]);

  return (
    <section
      id="showroom-cta-banner"
      ref={sectionRef}
      aria-labelledby="showroom-cta-heading"
      className={`showroom-cta relative mt-0 min-h-[78svh] lg:min-h-0 flex items-center justify-center pt-[76px] pb-14 lg:py-36 bg-[#0E0C0A] lg:bg-[#1C1511] text-[#FBF8F3] overflow-hidden border-t border-[#E6C98B]/25 ${
        mobileOpened ? 'is-open' : ''
      }`}
    >
      {/* Warm Interior Radial Light + Dark Contrast Backdrop behind Content */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(230,201,139,0.28),rgba(14,12,10,0.96)_72%)] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="lg:hidden absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(14,12,10,0.82)_0%,rgba(14,12,10,0.95)_85%)] pointer-events-none"
      />

      {/* Mobile/Tablet (< 1024px): Two Sliding Doors Covering Content at z-2, Unmounted/Hidden After Open */}
      {!prefersReducedMotion && !mobileDoorsRemoved && (
        <div
          aria-hidden="true"
          onClick={triggerMobileOpen}
          className={`lg:hidden showroom-doors ${mobileDoorsRemoved ? 'is-removed' : ''}`}
        >
          <div
            onTransitionEnd={(e) => {
              if (e.propertyName === 'transform' && mobileOpened) {
                setMobileDoorsRemoved(true);
              }
            }}
            className="showroom-door-left wood-leaf-texture border-r border-[#E6C98B]/45 flex items-center justify-end pr-3"
          >
            <div className="w-[3px] h-20 bg-[#E6C98B]/90 rounded-full" />
          </div>
          <div className="showroom-door-right wood-leaf-texture border-l border-[#E6C98B]/45 flex items-center justify-start pl-3">
            <div className="w-[3px] h-20 bg-[#E6C98B]/90 rounded-full" />
          </div>
        </div>
      )}

      {/* Desktop (>= 1024px): Row of 4 Swinging Wooden Doors (unchanged) */}
      <div
        aria-hidden="true"
        style={{ perspective: '1600px' }}
        className="hidden lg:grid absolute inset-0 grid-cols-4 gap-4 p-6 pointer-events-auto"
      >
        {[0, 1, 2, 3].map((doorIdx) => {
          const isLeftHinged = doorIdx % 2 === 0;
          return (
            <div
              key={doorIdx}
              style={{ perspective: '1400px' }}
              className="relative h-full border border-[#E6C98B]/20 group/door"
              onMouseEnter={
                isDesktopPointer && !prefersReducedMotion
                  ? (e) => {
                      const inner = e.currentTarget.querySelector<HTMLElement>('.cta-door-hover');
                      if (inner) {
                        gsap.to(inner, {
                          rotateY: isLeftHinged ? -10 : 10,
                          duration: 0.45,
                          ease: 'power2.out',
                        });
                      }
                    }
                  : undefined
              }
              onMouseLeave={
                isDesktopPointer && !prefersReducedMotion
                  ? (e) => {
                      const inner = e.currentTarget.querySelector<HTMLElement>('.cta-door-hover');
                      if (inner) {
                        gsap.to(inner, {
                          rotateY: 0,
                          duration: 0.45,
                          ease: 'power2.out',
                        });
                      }
                    }
                  : undefined
              }
            >
              <div
                style={{
                  transformOrigin: isLeftHinged ? 'left center' : 'right center',
                  transformStyle: 'preserve-3d',
                  transform: prefersReducedMotion
                    ? `rotateY(${isLeftHinged ? -62 : 62}deg)`
                    : undefined,
                }}
                className="cta-door-leaf w-full h-full"
              >
                <div
                  style={{
                    transformOrigin: isLeftHinged ? 'left center' : 'right center',
                    transformStyle: 'preserve-3d',
                  }}
                  className={`cta-door-hover w-full h-full wood-leaf-texture border border-[#E6C98B]/40 flex items-center ${
                    isLeftHinged ? 'justify-end pr-4' : 'justify-start pl-4'
                  }`}
                >
                  <div className="w-[3px] h-24 bg-[#E6C98B]/90 shadow-[0_0_12px_rgba(230,201,139,0.45)]" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Centered Showroom & Factory Invitation (Always opacity: 1 at z-1 on mobile, z-20 on desktop) */}
      <div className="relative z-[1] lg:z-20 w-full max-w-4xl mx-auto px-5 md:px-8 text-center lg:pointer-events-none">
        <div className="bg-[#0E0C0A]/92 lg:bg-[#0E0C0A]/90 border border-[#E6C98B]/35 rounded-[4px] p-6 sm:p-10 lg:p-12 pointer-events-auto shadow-2xl space-y-6">
          <div>
            <p className="type-eyebrow text-[#E6C98B] font-semibold mb-3">
              {BUSINESS_INFO.hours}
            </p>
            <h2
              id="showroom-cta-heading"
              className="type-h2 font-semibold text-[#FBF8F3]"
            >
              Visit Our Master Gallery &amp; Factory
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left border-t border-b border-[#E6C98B]/20 py-5">
            <div className="bg-[#1C1511]/85 border border-[#E6C98B]/20 rounded-[4px] p-4 flex flex-col justify-between gap-3">
              <div>
                <p className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#E6C98B] font-semibold mb-1.5">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{BUSINESS_INFO.masterGallery.label}</span>
                </p>
                <p className="text-xs sm:text-sm text-[#F1E8DA]/90 leading-relaxed">
                  {BUSINESS_INFO.masterGallery.address}
                </p>
              </div>
              <a
                href={BUSINESS_INFO.masterGallery.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[40px] inline-flex items-center justify-center gap-2 bg-[#B8733B] hover:bg-[#E6C98B] text-[#FBF8F3] hover:text-[#0E0C0A] text-xs uppercase tracking-[0.18em] font-semibold px-4 py-2 rounded-[4px] transition-colors self-start"
              >
                <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </div>

            <div className="bg-[#1C1511]/85 border border-[#E6C98B]/20 rounded-[4px] p-4 flex flex-col justify-between gap-3">
              <div>
                <p className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#E6C98B] font-semibold mb-1.5">
                  <Factory className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{BUSINESS_INFO.manufacturingFactory.label}</span>
                </p>
                <p className="text-xs sm:text-sm text-[#F1E8DA]/90 leading-relaxed">
                  {BUSINESS_INFO.manufacturingFactory.address}
                </p>
              </div>
              <a
                href={BUSINESS_INFO.manufacturingFactory.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[40px] inline-flex items-center justify-center gap-2 border border-[#E6C98B]/55 hover:bg-[#E6C98B] text-[#FBF8F3] hover:text-[#0E0C0A] text-xs uppercase tracking-[0.18em] font-semibold px-4 py-2 rounded-[4px] transition-colors self-start"
              >
                <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-[#F1E8DA]">
            <a
              href={BUSINESS_INFO.landline.href}
              className="inline-flex items-center gap-1.5 hover:text-[#E6C98B] transition-colors tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-[#E6C98B]" aria-hidden="true" />
              <span>Landline: {BUSINESS_INFO.landline.display}</span>
            </a>
            {BUSINESS_INFO.mobileNumbers.map((num) => (
              <a
                key={num.href}
                href={num.href}
                className="inline-flex items-center gap-1.5 hover:text-[#E6C98B] transition-colors tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-[#E6C98B]" aria-hidden="true" />
                <span>{num.display}</span>
              </a>
            ))}
            <a
              href={BUSINESS_INFO.emailHref}
              className="inline-flex items-center gap-1.5 text-[#E6C98B] hover:text-[#FBF8F3] transition-colors"
            >
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{BUSINESS_INFO.email}</span>
            </a>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-3 sm:gap-4 pt-1">
            <MagneticButton
              href={BUSINESS_INFO.masterGallery.mapDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              wrapperClassName="w-full sm:w-auto inline-block"
              className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 bg-[#B8733B] hover:bg-[#E6C98B] text-[#FBF8F3] hover:text-[#0E0C0A] text-xs uppercase tracking-[0.2em] font-semibold px-6 py-3.5 lg:py-4 rounded-[4px] transition-colors whitespace-nowrap"
            >
              <Navigation className="w-4 h-4" aria-hidden="true" />
              <LinkRollText text="Master Gallery Map" />
            </MagneticButton>

            <MagneticButton
              href={BUSINESS_INFO.phoneHref}
              wrapperClassName="w-full sm:w-auto inline-block"
              className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 border border-[#E6C98B]/60 hover:border-[#E6C98B] text-[#FBF8F3] text-xs uppercase tracking-[0.2em] font-medium px-6 py-3.5 lg:py-4 rounded-[4px] transition-colors whitespace-nowrap tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#E6C98B]" aria-hidden="true" />
              <LinkRollText text="Call Now" />
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
