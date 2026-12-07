import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, Mail, Menu, Navigation, Phone, X } from 'lucide-react';
import {
  AppRoute,
  BUSINESS_INFO,
  HOME_SECTION_LINKS,
  NAV_LINKS,
} from '../data/doorWorldData';
import { useMotionCapabilities } from '../hooks/useMotionCapabilities';
import { Logo } from './Logo';
import { LinkRollText, MagneticButton } from './MagneticButton';

interface NavbarProps {
  currentPath: AppRoute;
  onNavigate: (href: string) => void;
  hasAnnouncement: boolean;
}

export function Navbar({ currentPath, onNavigate, hasAnnouncement }: NavbarProps) {
  const { prefersReducedMotion } = useMotionCapabilities();
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdownHref, setOpenDropdownHref] = useState<string | null>(null);
  const [mobileExpandedHref, setMobileExpandedHref] = useState<string | null>('/categories');

  const navRef = useRef<HTMLElement>(null);
  const dropdownTimeoutRef = useRef<number | null>(null);
  const isScrolledRef = useRef(false);
  const isHiddenRef = useRef(false);
  const lastScrollYRef = useRef(0);
  const mobileMenuOpenRef = useRef(mobileMenuOpen);
  mobileMenuOpenRef.current = mobileMenuOpen;

  // Single passive scroll listener throttled by requestAnimationFrame
  useEffect(() => {
    let rafId = 0;

    const syncScroll = () => {
      rafId = 0;
      const y = window.scrollY || window.pageYOffset || 0;
      const prevY = lastScrollYRef.current;
      lastScrollYRef.current = y;

      const nav = navRef.current;
      const isMobile = window.innerWidth < 1024;

      const announceH = hasAnnouncement ? Math.max(0, 36 - y) : 0;
      document.documentElement.style.setProperty('--announce-h', `${announceH}px`);

      const nextScrolled = y > (isMobile ? 24 : 48);
      if (nav) {
        nav.classList.toggle('is-scrolled', nextScrolled);
      }
      if (nextScrolled !== isScrolledRef.current) {
        isScrolledRef.current = nextScrolled;
        setIsScrolled(nextScrolled);
      }

      if (prefersReducedMotion || mobileMenuOpenRef.current) {
        if (isHiddenRef.current) {
          isHiddenRef.current = false;
          nav?.classList.remove('is-hidden');
          if (nav && !isMobile) {
            gsap.to(nav, { yPercent: 0, duration: 0.25, ease: 'power3.out' });
          }
        }
        return;
      }

      if (isMobile) {
        if (nav && nav.style.transform && nav.style.transform !== 'none') {
          gsap.set(nav, { clearProps: 'transform' });
        }
        if (y > 200 && y > prevY + 8 && !isHiddenRef.current) {
          isHiddenRef.current = true;
          nav?.classList.add('is-hidden');
        } else if ((y < prevY - 2 || y <= 120) && isHiddenRef.current) {
          isHiddenRef.current = false;
          nav?.classList.remove('is-hidden');
        }
      } else {
        nav?.classList.remove('is-hidden');
        if (y > 160 && y > prevY + 5 && !isHiddenRef.current) {
          isHiddenRef.current = true;
          setOpenDropdownHref(null);
          if (nav) {
            gsap.to(nav, { yPercent: -115, duration: 0.3, ease: 'power2.out' });
          }
        } else if ((y < prevY - 4 || y <= 90) && isHiddenRef.current) {
          isHiddenRef.current = false;
          if (nav) {
            gsap.to(nav, { yPercent: 0, duration: 0.3, ease: 'power2.out' });
          }
        }
      }
    };

    const scheduleSync = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(syncScroll);
      }
    };

    syncScroll();
    window.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('resize', scheduleSync, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleSync);
      window.removeEventListener('resize', scheduleSync);
    };
  }, [hasAnnouncement, prefersReducedMotion]);

  useEffect(() => {
    if (currentPath !== '/') {
      setActiveSection('');
      return;
    }

    setActiveSection('home');
    const sections = HOME_SECTION_LINKS.map((l) => document.getElementById(l.sectionId)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -48% 0px', threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [currentPath]);

  useEffect(() => {
    const overflowValue = mobileMenuOpen ? 'hidden' : '';
    document.body.style.overflow = overflowValue;
    document.documentElement.style.overflow = overflowValue;
    if (mobileMenuOpen && navRef.current) {
      isHiddenRef.current = false;
      navRef.current.classList.remove('is-hidden');
      if (window.innerWidth >= 1024) {
        gsap.set(navRef.current, { yPercent: 0 });
      }
    }
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdownHref(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    setOpenDropdownHref(null);
    onNavigate(href);
  };

  const isNavItemActive = (href: string, sectionId: string) => {
    if (href === '/') return currentPath === '/' && activeSection === sectionId;
    if (href === '/categories') return currentPath === '/categories' || currentPath.startsWith('/categories/');
    if (href === '/gallery') return currentPath === '/gallery';
    return currentPath === href;
  };

  const openDropdown = (href: string) => {
    if (dropdownTimeoutRef.current !== null) {
      window.clearTimeout(dropdownTimeoutRef.current);
      dropdownTimeoutRef.current = null;
    }
    setOpenDropdownHref(href);
  };

  const scheduleCloseDropdown = () => {
    if (dropdownTimeoutRef.current !== null) {
      window.clearTimeout(dropdownTimeoutRef.current);
    }
    dropdownTimeoutRef.current = window.setTimeout(() => {
      setOpenDropdownHref(null);
    }, 140);
  };

  return (
    <>
      <nav
        ref={navRef}
        aria-label="Primary Navigation"
        className={`site-nav lg:fixed lg:inset-x-0 lg:z-[60] lg:transition-[top,background-color] lg:duration-[250ms] ${
          hasAnnouncement ? 'lg:top-9' : 'lg:top-0'
        } ${
          isScrolled
            ? 'is-scrolled lg:bg-[#0E0C0A]/88 lg:backdrop-blur-md lg:border-b lg:border-[#E6C98B]/20 lg:py-3'
            : 'lg:bg-transparent lg:py-5'
        }`}
      >
        <div className="w-full max-w-[1440px] mx-auto lg:px-6 xl:px-10 flex items-center justify-between gap-2 lg:gap-4 xl:gap-6">
          {/* Brand Logo */}
          <Logo
            variant="dark"
            showTagline
            animateDraw
            onClick={(e) => handleLinkClick(e, '/')}
          />

          {/* Desktop Navigation Links with Dropdowns (Categories & Gallery) */}
          <div className="hidden lg:flex items-center gap-3 xl:gap-5 2xl:gap-6 text-[11px] xl:text-[12px] uppercase tracking-[0.11em] xl:tracking-[0.16em] font-medium text-[#F1E8DA]">
            {NAV_LINKS.map((item) => {
              const isActive = isNavItemActive(item.href, item.sectionId);
              const hasDropdown = Boolean(item.dropdown && item.dropdown.length > 0);
              const isDropdownOpen = openDropdownHref === item.href;

              if (!hasDropdown) {
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className={`relative py-1 whitespace-nowrap shrink-0 group transition-colors ${
                      isActive ? 'text-[#E6C98B]' : 'text-[#F1E8DA] hover:text-[#FBF8F3]'
                    }`}
                  >
                    <LinkRollText text={item.label} />
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-line"
                        aria-hidden="true"
                        className="absolute left-0 right-0 -bottom-0.5 h-[1px] bg-[#E6C98B]"
                      />
                    )}
                  </a>
                );
              }

              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => openDropdown(item.href)}
                  onMouseLeave={scheduleCloseDropdown}
                >
                  <div className="inline-flex items-center gap-1">
                    <a
                      href={item.href}
                      aria-current={isActive ? 'page' : undefined}
                      aria-expanded={isDropdownOpen}
                      aria-haspopup="menu"
                      onClick={(e) => handleLinkClick(e, item.href)}
                      onFocus={() => openDropdown(item.href)}
                      className={`relative py-1 whitespace-nowrap shrink-0 group transition-colors inline-flex items-center gap-1 ${
                        isActive ? 'text-[#E6C98B]' : 'text-[#F1E8DA] hover:text-[#FBF8F3]'
                      }`}
                    >
                      <LinkRollText text={item.label} />
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isDropdownOpen ? 'rotate-180 text-[#E6C98B]' : 'text-[#E6C98B]/80'
                        }`}
                        aria-hidden="true"
                      />
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-line"
                          aria-hidden="true"
                          className="absolute left-0 right-0 -bottom-0.5 h-[1px] bg-[#E6C98B]"
                        />
                      )}
                    </a>
                  </div>

                  <AnimatePresence>
                    {isDropdownOpen && item.dropdown && (
                      <motion.div
                        role="menu"
                        aria-label={`${item.label} submenu`}
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0, y: 6 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        onMouseEnter={() => openDropdown(item.href)}
                        onMouseLeave={scheduleCloseDropdown}
                        className="absolute left-0 top-full pt-3 z-[80] w-[300px]"
                      >
                        <div className="bg-[#0E0C0A]/98 backdrop-blur-md border border-[#E6C98B]/30 rounded-[4px] shadow-[0_20px_50px_rgba(0,0,0,0.65)] py-2">
                          {item.dropdown.map((sub, subIdx) => {
                            const subActive =
                              currentPath === sub.href ||
                              (typeof window !== 'undefined' &&
                                `${window.location.pathname}${window.location.search}` === sub.href);
                            return (
                              <a
                                key={sub.href}
                                href={sub.href}
                                role="menuitem"
                                onClick={(e) => handleLinkClick(e, sub.href)}
                                className={`block px-4 py-2.5 transition-colors normal-case tracking-normal ${
                                  subIdx === 0
                                    ? 'border-b border-[#E6C98B]/15 mb-1 pb-3'
                                    : ''
                                } ${
                                  subActive
                                    ? 'bg-[#0F3B33]/80 text-[#E6C98B]'
                                    : 'text-[#FBF8F3] hover:bg-[#1C1511] hover:text-[#E6C98B]'
                                }`}
                              >
                                <span className="block font-display text-[0.95rem] font-medium leading-tight">
                                  {sub.label}
                                </span>
                                {sub.subtitle && (
                                  <span className="block text-[11px] text-[#8A7F73] mt-0.5 leading-snug">
                                    {sub.subtitle}
                                  </span>
                                )}
                              </a>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Primary Actions: Enquire Now + Call Now + Mobile Menu Trigger */}
          <div className="flex items-center gap-2 lg:gap-2.5 shrink-0">
            {/* Compact 44x44px Call Icon Button on Mobile/Tablet */}
            <a
              href={BUSINESS_INFO.phoneHref}
              aria-label={`Call Door World (${BUSINESS_INFO.phoneDisplay})`}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-[4px] bg-[#B8733B] text-[#FBF8F3] shrink-0"
            >
              <Phone className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
            </a>

            {/* Enquire Now CTA on Desktop */}
            <MagneticButton
              onClick={() => onNavigate('/contact-us')}
              wrapperClassName="hidden xl:inline-block"
              className="inline-flex items-center justify-center border border-[#E6C98B]/55 hover:border-[#E6C98B] bg-[#0F3B33]/85 hover:bg-[#0F3B33] text-[#FBF8F3] font-medium text-[11px] uppercase tracking-[0.14em] px-4 py-2.5 rounded-[4px] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <LinkRollText text="Enquire Now" />
            </MagneticButton>

            {/* Existing Call Now CTA on Desktop */}
            <MagneticButton
              href={BUSINESS_INFO.phoneHref}
              wrapperClassName="hidden lg:inline-block"
              className="inline-flex items-center gap-2 bg-[#B8733B] hover:bg-[#E6C98B] text-[#FBF8F3] hover:text-[#0E0C0A] font-medium text-[11px] uppercase tracking-[0.14em] px-4 xl:px-5 py-2.5 rounded-[4px] transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              <Phone className="w-3.5 h-3.5" strokeWidth={1.8} aria-hidden="true" />
              <LinkRollText text="Call Now" />
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-[4px] text-[#FBF8F3] bg-[#0E0C0A]/75 border border-[#E6C98B] hover:bg-[#1C1511] transition-colors cursor-pointer shrink-0"
              aria-label={mobileMenuOpen ? 'Close full-screen menu' : 'Open full-screen menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-fullscreen-menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Full-Screen Staggered Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-fullscreen-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[1100] bg-[#0E0C0A] text-[#FBF8F3] flex flex-col justify-between px-5 pt-4 pb-[calc(2rem+env(safe-area-inset-bottom))] overflow-y-auto no-scrollbar lg:hidden"
          >
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#E6C98B]/15">
              <Logo
                variant="dark"
                showTagline
                onClick={(e) => handleLinkClick(e, '/')}
              />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="w-11 h-11 rounded-[4px] border border-[#E6C98B]/45 flex items-center justify-center text-[#FBF8F3] cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div role="navigation" aria-label="Full-screen Mobile Navigation" className="my-auto py-4">
              <ul className="space-y-2.5">
                {NAV_LINKS.map((item, idx) => {
                  const isActive = isNavItemActive(item.href, item.sectionId);
                  const hasDropdown = Boolean(item.dropdown && item.dropdown.length > 0);
                  const isExpanded = mobileExpandedHref === item.href;

                  return (
                    <motion.li
                      key={item.href}
                      initial={prefersReducedMotion ? false : { opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.045, duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                      className="border-b border-[#E6C98B]/15 pb-2.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <a
                          href={item.href}
                          onClick={(e) => handleLinkClick(e, item.href)}
                          className="flex-1 flex items-baseline justify-between min-h-[44px] py-1 group"
                        >
                          <span
                            className={`font-display text-[1.6rem] sm:text-[1.8rem] leading-tight font-medium transition-colors ${
                              isActive
                                ? 'text-[#E6C98B]'
                                : 'text-[#FBF8F3] group-active:text-[#E6C98B]'
                            }`}
                          >
                            {item.label}
                          </span>
                          {!hasDropdown && (
                            <span className="text-xs tracking-[0.25em] text-[#E6C98B] tabular-nums">
                              {item.numeral}
                            </span>
                          )}
                        </a>

                        {hasDropdown && (
                          <button
                            type="button"
                            aria-label={`Toggle ${item.label} links`}
                            aria-expanded={isExpanded}
                            onClick={() =>
                              setMobileExpandedHref((prev) => (prev === item.href ? null : item.href))
                            }
                            className="w-11 h-11 rounded-[4px] border border-[#E6C98B]/25 flex items-center justify-center text-[#E6C98B] shrink-0 cursor-pointer"
                          >
                            <ChevronDown
                              className={`w-4 h-4 transition-transform duration-200 ${
                                isExpanded ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                        )}
                      </div>

                      {hasDropdown && isExpanded && item.dropdown && (
                        <ul className="mt-2 mb-1 pl-3 border-l border-[#E6C98B]/30 space-y-1">
                          {item.dropdown.map((sub) => (
                            <li key={sub.href}>
                              <a
                                href={sub.href}
                                onClick={(e) => handleLinkClick(e, sub.href)}
                                className="block py-2 text-sm text-[#F1E8DA]/85 hover:text-[#E6C98B] transition-colors"
                              >
                                {sub.label}
                              </a>
                            </li>
                          ))}
                        </ul>
                      )}
                    </motion.li>
                  );
                })}
              </ul>

              <div className="grid grid-cols-2 gap-3 mt-5">
                <a
                  href="/contact-us"
                  onClick={(e) => handleLinkClick(e, '/contact-us')}
                  className="min-h-[46px] inline-flex items-center justify-center bg-[#0F3B33] border border-[#E6C98B]/40 text-[#FBF8F3] text-xs uppercase tracking-[0.16em] font-semibold rounded-[4px]"
                >
                  Enquire Now
                </a>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="min-h-[46px] inline-flex items-center justify-center gap-2 bg-[#B8733B] text-[#FBF8F3] text-xs uppercase tracking-[0.16em] font-semibold rounded-[4px]"
                >
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
              </div>
            </div>

            <div className="pt-5 border-t border-[#E6C98B]/20 text-xs text-[#8A7F73] space-y-3">
              <p className="text-[#E6C98B] uppercase tracking-[0.22em]">
                {BUSINESS_INFO.hours}
              </p>
              <div className="space-y-2">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.16em] text-[#E6C98B] block">
                    {BUSINESS_INFO.masterGallery.label}
                  </span>
                  <p className="text-[#F1E8DA]">{BUSINESS_INFO.masterGallery.address}</p>
                  <a
                    href={BUSINESS_INFO.masterGallery.mapDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.16em] font-semibold text-[#E6C98B] underline decoration-[#E6C98B]/40 underline-offset-4 py-1"
                  >
                    <Navigation className="w-3 h-3" aria-hidden="true" />
                    <span>Get Directions</span>
                  </a>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-[0.16em] text-[#E6C98B] block">
                    {BUSINESS_INFO.manufacturingFactory.label}
                  </span>
                  <p className="text-[#F1E8DA]">{BUSINESS_INFO.manufacturingFactory.address}</p>
                  <a
                    href={BUSINESS_INFO.manufacturingFactory.mapDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.16em] font-semibold text-[#E6C98B] underline decoration-[#E6C98B]/40 underline-offset-4 py-1"
                  >
                    <Navigation className="w-3 h-3" aria-hidden="true" />
                    <span>Get Directions</span>
                  </a>
                </div>
              </div>
              <div className="space-y-1 pt-1">
                <a
                  href={BUSINESS_INFO.landline.href}
                  className="inline-flex items-center gap-1.5 min-h-[36px] tabular-nums text-sm text-[#E6C98B] font-semibold mr-4"
                >
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{BUSINESS_INFO.landline.display}</span>
                </a>
                <div className="flex flex-wrap gap-x-4 gap-y-1">
                  {BUSINESS_INFO.mobileNumbers.map((num) => (
                    <a
                      key={num.href}
                      href={num.href}
                      className="inline-flex items-center min-h-[36px] tabular-nums text-sm text-[#FBF8F3] font-semibold"
                    >
                      {num.display}
                    </a>
                  ))}
                </div>
                <a
                  href={BUSINESS_INFO.emailHref}
                  className="inline-flex items-center gap-1.5 min-h-[36px] text-xs text-[#E6C98B] font-medium break-all"
                >
                  <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{BUSINESS_INFO.email}</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
