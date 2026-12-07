import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Navigation, Phone } from 'lucide-react';
import {
  BUSINESS_INFO,
  CATEGORY_DROPDOWN_LINKS,
  NAV_LINKS,
} from '../data/doorWorldData';
import { useMotionCapabilities } from '../hooks/useMotionCapabilities';
import { Logo } from './Logo';
import { LinkRollText } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

interface FooterProps {
  onNavigate: (href: string) => void;
  routeKey?: string;
}

const WORDMARK_LETTERS = 'DOOR WORLD'.split('');

export function Footer({ onNavigate, routeKey = '/' }: FooterProps) {
  const { prefersReducedMotion } = useMotionCapabilities();
  const wordmarkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wordmarkEl = wordmarkRef.current;
    if (!wordmarkEl || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const letters = wordmarkEl.querySelectorAll<HTMLElement>('.footer-letter');
      const triggerEl = document.getElementById('main-content') ?? wordmarkEl;

      gsap.fromTo(
        letters,
        { yPercent: 105, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.045,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: triggerEl,
            start: 'bottom 95%',
            once: true,
          },
        }
      );
    }, wordmarkRef);

    return () => ctx.revert();
  }, [prefersReducedMotion, routeKey]);

  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="site-footer"
      className="lg:sticky lg:bottom-0 z-0 bg-[#0E0C0A] text-[#F1E8DA] pt-14 lg:pt-20 pb-[calc(76px+env(safe-area-inset-bottom))] md:pb-8 border-t border-[#E6C98B]/20 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 lg:px-[5vw]">
        {/* Clean Single-Column Mobile / 3-Column Desktop Editorial Contact Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 pb-10 lg:pb-14 border-b border-[#E6C98B]/15">
          {/* Col 1: Brand Lockup & Master Gallery + Manufacturing Factory Addresses */}
          <div className="space-y-4">
            <Logo
              variant="dark"
              size="footer"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
            />
            <div className="space-y-3 text-xs leading-relaxed">
              <div>
                <p className="type-eyebrow text-[#E6C98B] font-semibold mb-1">
                  {BUSINESS_INFO.masterGallery.label}
                </p>
                <p className="text-[#F1E8DA]/85 max-w-xs">
                  {BUSINESS_INFO.masterGallery.address}
                </p>
                <a
                  href={BUSINESS_INFO.masterGallery.mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] font-semibold text-[#E6C98B] hover:text-[#FBF8F3] transition-colors mt-1 underline decoration-[#E6C98B]/40 underline-offset-4"
                >
                  <Navigation className="w-3 h-3" aria-hidden="true" />
                  <span>Get Directions</span>
                </a>
              </div>

              <div className="pt-2 border-t border-[#E6C98B]/12">
                <p className="type-eyebrow text-[#E6C98B] font-semibold mb-1">
                  {BUSINESS_INFO.manufacturingFactory.label}
                </p>
                <p className="text-[#F1E8DA]/85 max-w-xs">
                  {BUSINESS_INFO.manufacturingFactory.address}
                </p>
                <a
                  href={BUSINESS_INFO.manufacturingFactory.mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] font-semibold text-[#E6C98B] hover:text-[#FBF8F3] transition-colors mt-1 underline decoration-[#E6C98B]/40 underline-offset-4"
                >
                  <Navigation className="w-3 h-3" aria-hidden="true" />
                  <span>Get Directions</span>
                </a>
              </div>
            </div>
          </div>

          {/* Col 2: Navigation & Six Categories */}
          <div className="space-y-5">
            <div>
              <p className="type-eyebrow text-[#E6C98B] font-semibold mb-2.5 lg:mb-3">
                Index
              </p>
              <ul className="grid grid-cols-2 gap-y-1 lg:gap-y-2 gap-x-6 type-eyebrow">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(link.href);
                      }}
                      className="text-[#8A7F73] hover:text-[#E6C98B] transition-colors inline-flex items-center min-h-[36px] lg:min-h-0"
                    >
                      <LinkRollText text={link.label} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-3 border-t border-[#E6C98B]/12">
              <p className="type-eyebrow text-[#E6C98B] font-semibold mb-2">
                Six Categories
              </p>
              <ul className="grid grid-cols-2 gap-y-1.5 gap-x-4 text-[11px] tracking-[0.06em]">
                {CATEGORY_DROPDOWN_LINKS.slice(1).map((cat) => (
                  <li key={cat.href}>
                    <a
                      href={cat.href}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(cat.href);
                      }}
                      className="text-[#F1E8DA]/75 hover:text-[#E6C98B] transition-colors"
                    >
                      {cat.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Col 3: Direct Desk (Landline, 3 Mobiles, Official Email & Hours) */}
          <div className="space-y-2.5">
            <p className="type-eyebrow text-[#E6C98B] font-semibold mb-2">
              Direct Desk
            </p>

            <div className="text-xs text-[#8A7F73] space-y-1">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#E6C98B] shrink-0" aria-hidden="true" />
                <span className="uppercase tracking-[0.14em] text-[10px] text-[#E6C98B]">
                  Landline:
                </span>
                <a
                  href={BUSINESS_INFO.landline.href}
                  className="text-sm font-semibold text-[#FBF8F3] hover:text-[#E6C98B] transition-colors tabular-nums"
                >
                  {BUSINESS_INFO.landline.display}
                </a>
              </div>

              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 pt-0.5">
                <span className="uppercase tracking-[0.14em] text-[10px] text-[#E6C98B]">
                  Mobile:
                </span>
                <div className="flex flex-col sm:flex-row sm:flex-wrap gap-x-3 gap-y-0.5">
                  {BUSINESS_INFO.mobileNumbers.map((num) => (
                    <a
                      key={num.href}
                      href={num.href}
                      className="text-sm font-semibold text-[#FBF8F3] hover:text-[#E6C98B] transition-colors tabular-nums inline-flex items-center min-h-[32px] lg:min-h-0"
                    >
                      {num.display}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <Mail className="w-3.5 h-3.5 text-[#E6C98B] shrink-0" aria-hidden="true" />
              <a
                href={BUSINESS_INFO.emailHref}
                className="text-xs font-medium text-[#F1E8DA] hover:text-[#E6C98B] transition-colors break-all"
              >
                {BUSINESS_INFO.email}
              </a>
            </div>

            <p className="text-xs text-[#8A7F73] pt-1">
              {BUSINESS_INFO.hours}
            </p>
            <p className="text-xs text-[#E6C98B]/80 tabular-nums">
              {BUSINESS_INFO.googleRating} ★ · {BUSINESS_INFO.reviewCount} Google Reviews
            </p>
          </div>
        </div>

        {/* Wordmark "DOOR WORLD" with 20px mobile / 5vw desktop safe side margins */}
        <div
          ref={wordmarkRef}
          className="pt-6 lg:pt-8 pb-3 lg:pb-4 select-none overflow-hidden"
          aria-label="Door World"
        >
          <p className="type-footer-wordmark font-semibold text-[#FBF8F3] text-center whitespace-nowrap">
            {WORDMARK_LETTERS.map((char, idx) => (
              <span
                key={`${char}-${idx}`}
                className="inline-block overflow-hidden"
              >
                <span className="footer-letter inline-block">
                  {char === ' ' ? '\u00A0' : char}
                </span>
              </span>
            ))}
          </p>
        </div>

        <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 type-eyebrow text-[#8A7F73] text-center sm:text-left">
          <p>&copy; {currentYear} {BUSINESS_INFO.name}, Mohali</p>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-4">
            <p>Wooden Doors, Modular Kitchens &amp; Architectural Hardware</p>
            <button
              type="button"
              onClick={() => onNavigate('/admin/media')}
              className="text-[10px] uppercase tracking-[0.16em] text-[#8A7F73]/80 hover:text-[#E6C98B] transition-colors cursor-pointer underline decoration-[#8A7F73]/30 underline-offset-4"
            >
              Media Studio
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
