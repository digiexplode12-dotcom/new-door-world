import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, Phone, Star } from 'lucide-react';
import { BUSINESS_INFO, HERO_CONTENT } from '../data/doorWorldData';
import { useMotionCapabilities } from '../hooks/useMotionCapabilities';
import { LinkRollText, MagneticButton } from './MagneticButton';
import { SafeImage } from './SafeImage';

gsap.registerPlugin(ScrollTrigger);

const DOORS_SESSION_KEY = 'doorworld_pass8_doors_v1';

interface HeroProps {
  onExploreClick: () => void;
  hasAnnouncement: boolean;
  onIntroComplete?: () => void;
}

export function Hero({ onExploreClick, hasAnnouncement, onIntroComplete }: HeroProps) {
  const { prefersReducedMotion, isDesktopPointer, isTouchDevice } = useMotionCapabilities();

  const [doorsVisible, setDoorsVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.sessionStorage.getItem(DOORS_SESSION_KEY) !== 'true';
  });
  const [triggerShimmer, setTriggerShimmer] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const heroImgRef = useRef<HTMLImageElement | null>(null);

  // Opening doors refs
  const doorsOverlayRef = useRef<HTMLDivElement>(null);
  const leftDoorRef = useRef<HTMLDivElement>(null);
  const rightDoorRef = useRef<HTMLDivElement>(null);
  const leftShadowRef = useRef<HTMLDivElement>(null);
  const rightShadowRef = useRef<HTMLDivElement>(null);
  const seamGroupRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);

  // Hero photo & UI refs (transform + opacity only)
  const photoSettlingRef = useRef<HTMLDivElement>(null);
  const photoBrightnessScrimRef = useRef<HTMLDivElement>(null);
  const scrollPhotoRef = useRef<HTMLDivElement>(null);
  const scrollDarkenRef = useRef<HTMLDivElement>(null);
  const scrollTextRef = useRef<HTMLDivElement>(null);
  const photoMouseRef = useRef<HTMLDivElement>(null);
  const uiMouseRef = useRef<HTMLDivElement>(null);

  const eyebrowRowRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const hairlineRef = useRef<HTMLDivElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const ctaWrapRef = useRef<HTMLDivElement>(null);

  const hasStartedIntroRef = useRef(false);
  const onIntroCompleteRef = useRef(onIntroComplete);
  onIntroCompleteRef.current = onIntroComplete;

  // 1. Sliding Wooden Doors Opening (waits for hero image decode) + Clean Transform/Opacity Content Entrance
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || hasStartedIntroRef.current) return;
    hasStartedIntroRef.current = true;

    let cancelled = false;
    let ctx: gsap.Context | null = null;

    const lockScroll = () => {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    };

    const unlockScroll = () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };

    const waitForHeroImageDecode = async () => {
      const img = heroImgRef.current;
      if (!img) return;
      if (!img.complete) {
        await new Promise<void>((resolve) => {
          const timer = window.setTimeout(resolve, 1200);
          const done = () => {
            window.clearTimeout(timer);
            resolve();
          };
          img.addEventListener('load', done, { once: true });
          img.addEventListener('error', done, { once: true });
        });
      }
      if (typeof img.decode === 'function') {
        await Promise.race([
          img.decode().catch(() => undefined),
          new Promise((resolve) => window.setTimeout(resolve, 600)),
        ]);
      }
    };

    const alreadySeen =
      typeof window !== 'undefined' &&
      window.sessionStorage.getItem(DOORS_SESSION_KEY) === 'true';

    if (prefersReducedMotion) {
      if (typeof window !== 'undefined') {
        window.sessionStorage.setItem(DOORS_SESSION_KEY, 'true');
      }
      setDoorsVisible(false);
      ctx = gsap.context(() => {
        gsap.fromTo(
          scrollTextRef.current,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.4,
            ease: 'power2.out',
            onComplete: () => onIntroCompleteRef.current?.(),
          }
        );
      }, sectionRef);

      return () => {
        ctx?.revert();
      };
    }

    let safetyUnlockTimer: number | null = null;
    if (!alreadySeen) {
      lockScroll();
      safetyUnlockTimer = window.setTimeout(() => {
        unlockScroll();
        setDoorsVisible(false);
        onIntroCompleteRef.current?.();
      }, 2400);
    }

    const startIntro = async () => {
      if (!alreadySeen) {
        await waitForHeroImageDecode();
      }
      if (cancelled) return;

      const isMobile = window.innerWidth < 768;
      const preDelay = isMobile ? 0.35 : 0.5;
      const slideDur = isMobile ? 0.85 : 1.1;
      const settleDur = isMobile ? 1.2 : 1.6;

      ctx = gsap.context(() => {
        const buttons = ctaWrapRef.current ? Array.from(ctaWrapRef.current.children) : [];

        // Ensure hidden initial states cleanly before reveal
        gsap.set(eyebrowRowRef.current, { y: 16, opacity: 0 });
        gsap.set([line1Ref.current, line2Ref.current], { yPercent: 110, opacity: 0 });
        gsap.set(hairlineRef.current, { scaleX: 0, transformOrigin: 'left center' });
        gsap.set(paragraphRef.current, { y: 16, opacity: 0 });
        gsap.set(buttons, { y: 16, opacity: 0 });

        const tl = gsap.timeline();

        if (!alreadySeen && doorsOverlayRef.current) {
          gsap.set(photoSettlingRef.current, { scale: 1.12 });
          gsap.set(photoBrightnessScrimRef.current, { opacity: 0.45 });
          gsap.set(progressLineRef.current, { scaleX: 0, transformOrigin: 'left center' });

          // Progress line draws across seam during pause
          tl.to(
            progressLineRef.current,
            {
              scaleX: 1,
              duration: preDelay,
              ease: 'power2.inOut',
            },
            0
          )
            // Center logo & progress fade out cleanly as doors unlatch
            .to(
              seamGroupRef.current,
              {
                opacity: 0,
                duration: 0.2,
                ease: 'power2.out',
              },
              preDelay - 0.05
            )
            // Two full-height panels slide horizontally apart
            .to(
              leftDoorRef.current,
              {
                xPercent: -100,
                duration: slideDur,
                ease: 'expo.inOut',
              },
              preDelay
            )
            .to(
              rightDoorRef.current,
              {
                xPercent: 100,
                duration: slideDur,
                ease: 'expo.inOut',
                onComplete: () => {
                  if (typeof window !== 'undefined') {
                    window.sessionStorage.setItem(DOORS_SESSION_KEY, 'true');
                  }
                  unlockScroll();
                  setDoorsVisible(false);
                },
              },
              preDelay
            )
            // Inner-edge shadows fade out smoothly
            .to(
              [leftShadowRef.current, rightShadowRef.current],
              {
                opacity: 0,
                duration: slideDur * 0.8,
                ease: 'power2.out',
              },
              preDelay + 0.1
            )
            // Photo camera settles from 1.12 -> 1.0 and brightens (scrim opacity 0.45 -> 0)
            .to(
              photoSettlingRef.current,
              {
                scale: 1,
                duration: settleDur,
                ease: 'power3.out',
              },
              0
            )
            .to(
              photoBrightnessScrimRef.current,
              {
                opacity: 0,
                duration: settleDur,
                ease: 'power3.out',
              },
              0
            );
        } else {
          gsap.set(photoSettlingRef.current, { scale: 1 });
          gsap.set(photoBrightnessScrimRef.current, { opacity: 0 });
        }

        // Content entrance begins cleanly as doors open
        const contentStart = alreadySeen ? 0.08 : preDelay + slideDur * 0.55;

        tl.to(
          eyebrowRowRef.current,
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power3.out',
          },
          contentStart
        )
          .to(
            [line1Ref.current, line2Ref.current],
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.9,
              stagger: 0.12,
              ease: 'power3.out',
              onComplete: () => setTriggerShimmer(true),
            },
            contentStart + 0.08
          )
          .to(
            hairlineRef.current,
            {
              scaleX: 1,
              duration: 0.8,
              ease: 'power3.out',
            },
            contentStart + 0.25
          )
          .to(
            paragraphRef.current,
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              ease: 'power3.out',
            },
            contentStart + 0.34
          )
          .to(
            buttons,
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              stagger: 0.1,
              ease: 'power3.out',
              onComplete: () => onIntroCompleteRef.current?.(),
            },
            contentStart + 0.42
          );
      }, sectionRef);
    };

    startIntro();

    return () => {
      cancelled = true;
      if (safetyUnlockTimer !== null) window.clearTimeout(safetyUnlockTimer);
      unlockScroll();
      ctx?.revert();
    };
  }, [prefersReducedMotion]);

  // 2. Smooth Curtain Reveal Parallax (Collections slides up OVER sticky Hero)
  useEffect(() => {
    if (prefersReducedMotion) return;

    const collectionsEl = document.getElementById('collections');
    if (!collectionsEl || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop (>= 768px): light photo parallax (y 12%, scale 1.06), text up/fade, overlay darken
      mm.add('(min-width: 768px)', () => {
        const toggleWillChange = (active: boolean) => {
          const val = active ? 'transform' : 'auto';
          if (scrollPhotoRef.current) scrollPhotoRef.current.style.willChange = val;
          if (scrollTextRef.current) scrollTextRef.current.style.willChange = val;
        };

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: collectionsEl,
            start: 'top bottom',
            end: 'top top',
            scrub: true,
            onEnter: () => toggleWillChange(true),
            onEnterBack: () => toggleWillChange(true),
            onLeave: () => toggleWillChange(false),
            onLeaveBack: () => toggleWillChange(false),
          },
        });

        tl.to(
          scrollPhotoRef.current,
          {
            yPercent: 12,
            scale: 1.06,
            ease: 'none',
          },
          0
        )
          .to(
            scrollTextRef.current,
            {
              y: -40,
              opacity: 0.15,
              ease: 'none',
            },
            0
          )
          .to(
            scrollDarkenRef.current,
            {
              opacity: 0.45,
              ease: 'none',
            },
            0
          );
      });

      // Mobile (< 768px): only overlay darken + text fade (zero scale parallax)
      mm.add('(max-width: 767px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: collectionsEl,
            start: 'top bottom',
            end: 'top top',
            scrub: true,
          },
        });

        tl.to(
          scrollTextRef.current,
          {
            opacity: 0.15,
            ease: 'none',
          },
          0
        ).to(
          scrollDarkenRef.current,
          {
            opacity: 0.45,
            ease: 'none',
          },
          0
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  // 3. Lightweight Single-RAF Mouse Parallax (Desktop only, disabled on touch)
  useEffect(() => {
    if (prefersReducedMotion || !isDesktopPointer || isTouchDevice) return;
    const section = sectionRef.current;
    const photoEl = photoMouseRef.current;
    const uiEl = uiMouseRef.current;
    if (!section || !photoEl || !uiEl) return;

    let targetNx = 0;
    let targetNy = 0;
    let currentNx = 0;
    let currentNy = 0;
    let rafId = 0;

    const tick = () => {
      currentNx += (targetNx - currentNx) * 0.1;
      currentNy += (targetNy - currentNy) * 0.1;

      photoEl.style.transform = `translate3d(${(currentNx * 10).toFixed(2)}px, ${(currentNy * 10).toFixed(2)}px, 0)`;
      uiEl.style.transform = `translate3d(${(-currentNx * 5).toFixed(2)}px, ${(-currentNy * 5).toFixed(2)}px, 0)`;

      const settled =
        Math.abs(targetNx - currentNx) < 0.004 &&
        Math.abs(targetNy - currentNy) < 0.004;

      if (!settled) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const scheduleTick = () => {
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    const onMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      targetNx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      targetNy = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
      scheduleTick();
    };

    const onLeave = () => {
      targetNx = 0;
      targetNy = 0;
      scheduleTick();
    };

    section.addEventListener('mousemove', onMove, { passive: true });
    section.addEventListener('mouseleave', onLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      section.removeEventListener('mousemove', onMove);
      section.removeEventListener('mouseleave', onLeave);
    };
  }, [prefersReducedMotion, isDesktopPointer, isTouchDevice]);

  const topClearanceClass = hasAnnouncement
    ? 'pt-[76px] lg:pt-[114px]'
    : 'pt-[76px] lg:pt-[86px]';

  const heroHeightClass = hasAnnouncement
    ? 'h-[calc(100svh-36px)] lg:h-[100svh]'
    : 'h-[100svh]';

  return (
    <>
      {/* Sticky Full-Height Hero */}
      <section
        ref={sectionRef}
        id="home"
        aria-label="Door World Architectural Showcase"
        className={`sticky top-0 ${heroHeightClass} w-full z-[1] overflow-hidden bg-[#0E0C0A] text-[#FBF8F3] flex flex-col`}
      >
        {/* Full-Bleed Architectural Wooden Door Photo */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div ref={scrollPhotoRef} className="w-full h-full">
            <div ref={photoSettlingRef} className="w-full h-full">
              {/* Oversized inset prevents any black edge strip during mouse parallax */}
              <div
                ref={photoMouseRef}
                className="absolute -inset-6 w-[calc(100%+48px)] h-[calc(100%+48px)]"
              >
                <SafeImage
                  imgRef={heroImgRef}
                  src={HERO_CONTENT.doorImage}
                  alt={HERO_CONTENT.doorImageAlt}
                  width={HERO_CONTENT.doorWidth}
                  height={HERO_CONTENT.doorHeight}
                  loading="eager"
                  fetchPriority="high"
                  sizes="100vw"
                  className="w-full h-full object-cover object-[50%_45%] md:object-center editorial-photo"
                />
              </div>
            </div>
          </div>

          {/* Intro brightness scrim (animates opacity 0.45 -> 0 as doors open, 0 filter cost) */}
          <div
            ref={photoBrightnessScrimRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#0E0C0A] opacity-0"
          />

          {/* Directional Ink Overlay: stronger at left & bottom for WCAG AA contrast, lighter in center */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(14,12,10,0.88)_0%,rgba(14,12,10,0.52)_42%,rgba(14,12,10,0.26)_70%,rgba(14,12,10,0.58)_100%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0C0A]/92 via-[#0E0C0A]/24 to-[#0E0C0A]/55"
          />

          {/* Curtain reveal darken overlay (0 -> 0.45 opacity on scroll) */}
          <div
            ref={scrollDarkenRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#0E0C0A] opacity-0"
          />
        </div>

        {/* Foreground Hero Editorial Content */}
        <div
          ref={scrollTextRef}
          className={`relative z-20 flex-1 flex flex-col w-full max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12 xl:pr-16 pb-6 lg:pb-12 ${topClearanceClass}`}
        >
          <div
            ref={uiMouseRef}
            className="flex-1 flex flex-col justify-end lg:justify-between gap-3.5 sm:gap-4 lg:gap-0"
          >
            {/* Top Row: Eyebrow + Google Rating */}
            <div
              ref={eyebrowRowRef}
              className="flex flex-col lg:flex-row lg:items-center justify-between gap-3.5 sm:gap-4 lg:gap-4"
            >
              <p className="lg:hidden text-[0.66rem] uppercase tracking-[0.16em] text-[#E6C98B] font-medium whitespace-nowrap truncate">
                {HERO_CONTENT.kickerMobile}
              </p>
              <p className="hidden lg:block text-[0.72rem] uppercase tracking-[0.22em] text-[#E6C98B] font-medium">
                {HERO_CONTENT.kickerDesktop}
              </p>

              <div className="inline-flex items-center gap-2 text-[0.72rem] uppercase tracking-[0.22em] text-[#F1E8DA] font-medium tabular-nums">
                <Star className="w-3.5 h-3.5 text-[#E6C98B] fill-[#E6C98B] shrink-0" aria-hidden="true" />
                <span>
                  {BUSINESS_INFO.googleRating} · {BUSINESS_INFO.reviewCount} Google Reviews
                </span>
              </div>
            </div>

            {/* Split Display Headline (Masked Line Reveal — zero character split) */}
            <div className="lg:my-auto lg:py-4">
              <h1 className="font-display font-semibold tracking-[-0.025em] leading-[1.02] text-[clamp(2.1rem,9vw,2.6rem)] lg:text-[clamp(2.75rem,5.5vw,5.25rem)] text-[#FBF8F3] drop-shadow-[0_6px_24px_rgba(14,12,10,0.88)]">
                <span className="block overflow-hidden pb-0.5">
                  <span ref={line1Ref} className="block text-[#FBF8F3]">
                    {HERO_CONTENT.line1}
                  </span>
                </span>
                <span className="block overflow-hidden pb-1 italic font-medium">
                  <span
                    ref={line2Ref}
                    className={`block pr-1 ${
                      triggerShimmer && !prefersReducedMotion
                        ? 'hero-gold-shimmer-once'
                        : 'text-[#E6C98B]'
                    }`}
                  >
                    {HERO_CONTENT.line2}
                  </span>
                </span>
              </h1>
            </div>

            {/* Bottom Hairline + Paragraph & Action Buttons */}
            <div>
              <div
                ref={hairlineRef}
                aria-hidden="true"
                className="hidden lg:block h-px w-full bg-[#E6C98B]/35 mb-5"
              />

              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 lg:gap-8">
                <p
                  ref={paragraphRef}
                  className="font-sans text-[0.95rem] lg:text-[1.0625rem] leading-[1.55] lg:leading-[1.68] text-[#FBF8F3] lg:text-[#F1E8DA] max-w-[48ch] drop-shadow-[0_2px_10px_rgba(14,12,10,0.85)]"
                >
                  {HERO_CONTENT.subheading}
                </p>

                <div
                  ref={ctaWrapRef}
                  className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 lg:gap-4 w-full lg:w-auto shrink-0"
                >
                  <MagneticButton
                    onClick={onExploreClick}
                    wrapperClassName="w-full sm:w-auto inline-block"
                    className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-3 bg-[#B8733B] hover:bg-[#E6C98B] text-[#FBF8F3] hover:text-[#0E0C0A] text-xs uppercase tracking-[0.2em] font-semibold px-6 py-3.5 rounded-[4px] transition-colors duration-200 cursor-pointer whitespace-nowrap"
                  >
                    <LinkRollText text={HERO_CONTENT.primaryCta} />
                    <ArrowDownRight
                      className="w-4 h-4 shrink-0 transition-transform duration-300 lg:group-hover:translate-x-0.5 lg:group-hover:translate-y-0.5"
                      aria-hidden="true"
                    />
                  </MagneticButton>

                  <MagneticButton
                    href={BUSINESS_INFO.phoneHref}
                    wrapperClassName="w-full sm:w-auto inline-block"
                    className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 border border-[#E6C98B]/60 hover:border-[#E6C98B] bg-[#0E0C0A]/80 text-[#FBF8F3] text-xs uppercase tracking-[0.18em] font-medium px-6 py-3.5 rounded-[4px] transition-colors duration-200 whitespace-nowrap tabular-nums"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#E6C98B] shrink-0" aria-hidden="true" />
                    <span className="relative py-0.5 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-full after:bg-[#E6C98B] after:origin-left after:scale-x-0 lg:group-hover:after:scale-x-100 after:transition-transform after:duration-300">
                      <LinkRollText text={HERO_CONTENT.secondaryCta} />
                    </span>
                  </MagneticButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Once-Per-Session Sliding Wooden Doors Intro (unmounted from DOM on finish) */}
      {doorsVisible && !prefersReducedMotion && (
        <div
          ref={doorsOverlayRef}
          aria-hidden="true"
          className="fixed inset-0 z-[120] flex overflow-hidden pointer-events-auto select-none"
        >
          {/* Left Wooden Door Panel */}
          <div
            ref={leftDoorRef}
            className="relative w-1/2 h-full wood-leaf-texture border-r border-[#E6C98B]/40"
          >
            <div className="absolute inset-6 sm:inset-14 border border-[#E6C98B]/10 pointer-events-none" />
            {/* Slim Brass Inner Handle */}
            <div className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-[3px] h-24 sm:h-36 rounded-full bg-gradient-to-b from-[#B8733B] via-[#E6C98B] to-[#B8733B]" />
            {/* Subtle Inner Edge Shadow Overlay (opacity animates cleanly to 0) */}
            <div
              ref={leftShadowRef}
              className="absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-black/55 to-transparent pointer-events-none"
            />
          </div>

          {/* Right Wooden Door Panel */}
          <div
            ref={rightDoorRef}
            className="relative w-1/2 h-full wood-leaf-texture border-l border-[#E6C98B]/40"
          >
            <div className="absolute inset-6 sm:inset-14 border border-[#E6C98B]/10 pointer-events-none" />
            {/* Slim Brass Inner Handle */}
            <div className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-[3px] h-24 sm:h-36 rounded-full bg-gradient-to-b from-[#B8733B] via-[#E6C98B] to-[#B8733B]" />
            {/* Subtle Inner Edge Shadow Overlay */}
            <div
              ref={rightShadowRef}
              className="absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-black/55 to-transparent pointer-events-none"
            />
          </div>

          {/* Center Seam Gold Line + Small Door World Logo & Gold Progress Bar */}
          <div
            ref={seamGroupRef}
            className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
          >
            <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-px bg-gradient-to-b from-transparent via-[#E6C98B]/70 to-transparent" />

            <div className="relative z-10 flex flex-col items-center bg-[#FBF8F3] border border-[#E6C98B]/55 px-6 py-4 rounded-[6px] shadow-2xl">
              <img
                src="/images/brand/doorsworld-logo.png"
                alt="DoorsWorld — The Complete Doors Solutions"
                width={1121}
                height={554}
                className="h-14 sm:h-16 w-auto object-contain mb-3.5"
              />
              <div className="w-32 h-[2px] bg-[#0E0C0A]/15 overflow-hidden rounded-full">
                <div
                  ref={progressLineRef}
                  className="w-full h-full bg-gradient-to-r from-[#B8733B] via-[#0F3B33] to-[#B8733B]"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
