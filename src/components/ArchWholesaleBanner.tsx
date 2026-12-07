import { useEffect, useRef, useState } from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import {
  ARCH_BANNER_WINDOWS,
  buildWhatsAppUrl,
  BUSINESS_INFO,
} from '../data/doorWorldData';
import { useMotionCapabilities } from '../hooks/useMotionCapabilities';
import { LinkRollText, MagneticButton } from './MagneticButton';
import { SafeImage } from './SafeImage';

const MOBILE_ARCH_HEIGHTS = [
  'h-[180px] lg:h-[330px]',
  'h-[230px] lg:h-[410px]',
  'h-[200px] lg:h-[360px]',
] as const;

export function ArchWholesaleBanner() {
  const { prefersReducedMotion, isDesktopPointer } = useMotionCapabilities();
  const [hoveredArch, setHoveredArch] = useState<string | null>(null);
  const [mobileOpenMap, setMobileOpenMap] = useState<Record<string, boolean>>({});
  const archesWrapRef = useRef<HTMLDivElement>(null);

  const whatsappHref = buildWhatsAppUrl(
    `Hello ${BUSINESS_INFO.contactPerson}, I am enquiring about bulk / contractor wholesale door rates at Door World, Mohali.`
  );

  // Mobile/tablet (< 1024px): stagger-open ALL THREE arch doors (0.15s apart) when entering viewport
  useEffect(() => {
    if (window.innerWidth >= 1024) return;

    if (prefersReducedMotion) {
      setMobileOpenMap({
        'arch-1': true,
        'arch-2': true,
        'arch-3': true,
      });
      return;
    }

    const el = archesWrapRef.current;
    if (!el) return;

    let hasTriggered = false;
    const timers: number[] = [];

    const openAllStaggered = () => {
      if (hasTriggered) return;
      hasTriggered = true;
      ARCH_BANNER_WINDOWS.forEach((win, idx) => {
        const id = window.setTimeout(() => {
          setMobileOpenMap((prev) => ({ ...prev, [win.id]: true }));
        }, idx * 150);
        timers.push(id);
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasTriggered) {
          openAllStaggered();
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);

    let rafId = 0;
    const onScroll = () => {
      if (rafId || hasTriggered) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
          openAllStaggered();
          observer.disconnect();
        }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    // Check immediately if already in viewport
    const initialRect = el.getBoundingClientRect();
    if (initialRect.top < window.innerHeight * 0.92 && initialRect.bottom > 0) {
      openAllStaggered();
      observer.disconnect();
    }

    const fallbackId = window.setTimeout(() => {
      if (!hasTriggered && el.getBoundingClientRect().top < window.innerHeight) {
        openAllStaggered();
        observer.disconnect();
      }
    }, 2200);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
      window.clearTimeout(fallbackId);
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [prefersReducedMotion]);

  const handleArchClick = (id: string) => {
    if (window.innerWidth < 1024) {
      setMobileOpenMap((prev) => ({ ...prev, [id]: !prev[id] }));
    } else {
      setHoveredArch((prev) => (prev === id ? null : id));
    }
  };

  return (
    <section
      id="wholesale-banner"
      aria-labelledby="arch-wholesale-heading"
      className="pt-[76px] pb-12 lg:py-36 bg-[#0F3B33] text-[#FBF8F3] relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_80%_30%,rgba(27,92,79,0.75),transparent_58%)] pointer-events-none"
      />

      <div className="max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Copy & Two Buttons */}
          <div className="lg:col-span-5 space-y-5 lg:space-y-6">
            <p className="type-eyebrow text-[#E6C98B] font-semibold">
              B2B, Builder &amp; Factory-Direct Supply
            </p>
            <h2
              id="arch-wholesale-heading"
              className="type-h2 font-semibold text-[#FBF8F3]"
            >
              Building a project?{' '}
              <span className="italic font-normal text-[#E6C98B]">
                Source factory direct.
              </span>
            </h2>
            <p className="type-body text-[#F1E8DA]/85">
              Direct mill-to-site rates on architectural teakwood doors, PU &amp; veneer shutters, modular kitchens, wardrobes, and solid brass hardware supplied across Mohali, Yamuna Nagar, and PAN India.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
              <MagneticButton
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                wrapperClassName="w-full sm:w-auto inline-block"
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 bg-[#E6C98B] hover:bg-[#FBF8F3] text-[#0E0C0A] text-xs uppercase tracking-[0.2em] font-semibold px-6 py-3.5 lg:py-4 rounded-[4px] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#0F3B33]" aria-hidden="true" />
                <LinkRollText text="WhatsApp Quote" />
              </MagneticButton>

              <MagneticButton
                href={BUSINESS_INFO.phoneHref}
                wrapperClassName="w-full sm:w-auto inline-block"
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 border border-[#E6C98B]/55 hover:border-[#E6C98B] text-[#FBF8F3] text-xs uppercase tracking-[0.2em] font-medium px-6 py-3.5 lg:py-4 rounded-[4px] transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#E6C98B]" aria-hidden="true" />
                <LinkRollText text={`Call ${BUSINESS_INFO.phoneDisplay}`} />
              </MagneticButton>
            </div>
          </div>

          {/* Right: 3 Staggered Arch Door Windows + Rotating Circular Badge */}
          <div ref={archesWrapRef} className="lg:col-span-7 relative pt-8 lg:pt-0">
            {/* Rotating Circular SVG Badge overlapping arches top-right corner */}
            <div
              aria-hidden="true"
              className="absolute top-0 right-1 sm:right-6 lg:-top-6 lg:right-6 z-30 w-[72px] h-[72px] lg:w-28 lg:h-28 pointer-events-none"
            >
              <svg
                viewBox="0 0 120 120"
                className={`w-full h-full ${
                  prefersReducedMotion ? '' : 'animate-badge-spin'
                }`}
              >
                <defs>
                  <path
                    id="arch-badge-circle"
                    d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                  />
                </defs>
                <circle
                  cx="60"
                  cy="60"
                  r="54"
                  fill="#0E0C0A"
                  fillOpacity="0.88"
                  stroke="#E6C98B"
                  strokeWidth="0.75"
                  strokeOpacity="0.55"
                />
                <text
                  fill="#E6C98B"
                  fontSize="9.2"
                  fontWeight="600"
                  letterSpacing="2.35"
                >
                  <textPath href="#arch-badge-circle" startOffset="0%">
                    WHOLESALE • MOHALI • FACTORY •
                  </textPath>
                </text>
              </svg>
            </div>

            <div className="flex lg:grid lg:grid-cols-3 justify-center items-end gap-[10px] lg:gap-5">
              {ARCH_BANNER_WINDOWS.map((win, idx) => {
                const isOpen = isDesktopPointer
                  ? hoveredArch === win.id
                  : Boolean(mobileOpenMap[win.id] ?? hoveredArch === win.id);
                const heightCls = MOBILE_ARCH_HEIGHTS[idx] ?? win.heightClass;

                return (
                  <button
                    key={win.id}
                    type="button"
                    onMouseEnter={isDesktopPointer ? () => setHoveredArch(win.id) : undefined}
                    onMouseLeave={isDesktopPointer ? () => setHoveredArch(null) : undefined}
                    onClick={() => handleArchClick(win.id)}
                    aria-pressed={isOpen}
                    aria-label={`${win.title} — ${isOpen ? 'Close' : 'Open'} arch door preview`}
                    style={{
                      borderRadius: '999px 999px 0 0',
                      perspective: '1100px',
                    }}
                    className={`relative w-[28vw] max-w-[140px] lg:w-full lg:max-w-none ${heightCls} shrink-0 overflow-hidden border border-[#E6C98B]/45 bg-[#1C1511] cursor-pointer group text-left`}
                  >
                    {/* Bright Interior Door Image Revealed Behind */}
                    <SafeImage
                      src={win.src}
                      alt={win.alt}
                      loading="lazy"
                      sizes="(max-width: 1023px) 28vw, 20vw"
                      className="absolute inset-0 w-full h-full object-cover brightness-105 contrast-105 saturate-110 editorial-photo lg:transition-transform lg:duration-700 lg:group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0E0C0A]/75 to-transparent pointer-events-none"
                    />
                    <div aria-hidden="true" className="hidden lg:block absolute inset-0 film-grain-overlay" />

                    {/* Wooden Door Overlay: swings open & fades cleanly on mobile so all 3 images show bright */}
                    <div
                      style={{
                        transformOrigin: 'left center',
                        transform: prefersReducedMotion
                          ? undefined
                          : isOpen
                            ? 'rotateY(-84deg)'
                            : 'rotateY(0deg)',
                        opacity: !isDesktopPointer && isOpen ? 0 : prefersReducedMotion && isOpen ? 0.08 : 1,
                        transition:
                          'transform 0.7s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s ease 0.15s',
                      }}
                      className="absolute inset-0 wood-leaf-texture border-r border-[#E6C98B]/45 flex items-center justify-end pr-2.5 sm:pr-4"
                    >
                      <div className="w-[2px] h-10 sm:h-12 bg-[#E6C98B]/85 rounded-full" />
                    </div>

                    <div className="absolute bottom-2 inset-x-1.5 sm:inset-x-3 z-20 pointer-events-none">
                      <span className="lg:hidden block text-[10px] leading-tight uppercase tracking-[0.14em] text-[#FBF8F3] bg-[#0E0C0A]/88 px-1.5 py-1 rounded-[2px] text-center">
                        {win.mobileTitle}
                      </span>
                      <span className="hidden lg:block text-[10px] uppercase tracking-[0.2em] text-[#FBF8F3] bg-[#0E0C0A]/85 px-2.5 py-1 rounded-[2px] text-center truncate">
                        {win.title}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
            <p className="lg:hidden mt-3 text-[11px] uppercase tracking-[0.2em] text-[#E6C98B]/85 text-center">
              Tap an arch door to toggle preview
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
