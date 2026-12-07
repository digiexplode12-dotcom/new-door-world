import { FormEvent, MouseEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion, PanInfo } from 'motion/react';
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Factory,
  Info,
  Mail,
  MapPin,
  Maximize2,
  MessageCircle,
  Navigation,
  Phone,
  Send,
  X,
} from 'lucide-react';
import { buildWhatsAppUrl, BUSINESS_INFO } from '../data/doorWorldData';
import {
  CABINET_CATEGORIES,
  CABINET_DOOR_MODELS,
  CabinetDoorCategory,
  CabinetDoorModel,
  COLOUR_GROUPS,
  ColourGroupName,
  KITCHEN_BUDGET_OPTIONS,
  KITCHEN_COLLECTIONS,
  KITCHEN_COLOUR_PALETTE,
  KITCHEN_CONSULTATION,
  KITCHEN_CRAFTSMANSHIP_PILLARS,
  KITCHEN_FINISH_SYSTEMS,
  KITCHEN_GALLERY_PHOTOS,
  KITCHEN_HARDWARE_ITEMS,
  KITCHEN_HERO,
  KITCHEN_LAYOUT_FORM_OPTIONS,
  KITCHEN_LAYOUTS,
  KITCHEN_STYLE_FORM_OPTIONS,
  KitchenColourShade,
  KitchenGalleryPhoto,
} from '../data/kitchenData';
import { useMotionCapabilities } from '../hooks/useMotionCapabilities';
import { LazyVideoPlayer } from '../components/LazyVideoPlayer';
import { LinkRollText, MagneticButton } from '../components/MagneticButton';
import { SafeImage } from '../components/SafeImage';

gsap.registerPlugin(ScrollTrigger);

interface KitchensPageProps {
  onNavigate: (href: string) => void;
  hasAnnouncement: boolean;
}

interface KitchenFormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  city?: string;
}

const EASE_LUXURY: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function KitchensPage({ onNavigate, hasAnnouncement }: KitchensPageProps) {
  const { prefersReducedMotion } = useMotionCapabilities();
  const pageRef = useRef<HTMLDivElement>(null);
  const heroBgRef = useRef<HTMLDivElement>(null);
  const galleryTrackRef = useRef<HTMLDivElement>(null);

  // Hero crossfade slide index
  const [heroSlideIdx, setHeroSlideIdx] = useState(0);

  // Interactive Filters & Expand State for Kitchen Cabinet Shutter Studio
  const [activeCategory, setActiveCategory] = useState<CabinetDoorCategory>('All');
  const [showAllAllTab, setShowAllAllTab] = useState(false);

  // Colours & Finishes Studio State
  const [activeFinishId, setActiveFinishId] = useState<string>(KITCHEN_FINISH_SYSTEMS[0].id);
  const [activeColourGroup, setActiveColourGroup] = useState<ColourGroupName>('Ivory & Whites');
  const [selectedShadeName, setSelectedShadeName] = useState<string>(
    KITCHEN_COLOUR_PALETTE[0].name
  );

  // Horizontal Gallery scroll progress & pointer drag state
  const [galleryProgress, setGalleryProgress] = useState(0);
  const isDraggingGalleryRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragScrollLeftRef = useRef(0);

  // Lightboxes (Kitchen Cabinet Shutter Model or Kitchen Gallery Photo)
  const [doorLightboxIdx, setDoorLightboxIdx] = useState<number | null>(null);
  const [galleryLightboxIdx, setGalleryLightboxIdx] = useState<number | null>(null);

  // Preserved Kitchen Consultation Form State
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Mohali');
  const [preferredStyle, setPreferredStyle] = useState<string>(KITCHEN_STYLE_FORM_OPTIONS[0]);
  const [kitchenLayout, setKitchenLayout] = useState<string>(KITCHEN_LAYOUT_FORM_OPTIONS[1]);
  const [budget, setBudget] = useState<string>(KITCHEN_BUDGET_OPTIONS[1]);
  const [notes, setNotes] = useState('');
  const [formErrors, setFormErrors] = useState<KitchenFormErrors>({});
  const [submittedEnquiry, setSubmittedEnquiry] = useState<{
    fullName: string;
    phone: string;
    email: string;
    city: string;
    preferredStyle: string;
    kitchenLayout: string;
    budget: string;
    notes: string;
  } | null>(null);

  // Subtle hero crossfade cadence
  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setHeroSlideIdx((prev) => (prev + 1) % KITCHEN_HERO.slides.length);
    }, 6800);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  // Scoped GSAP subtle parallax for hero image & craftsmanship scenes
  useEffect(() => {
    if (prefersReducedMotion || !pageRef.current) return;
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        if (heroBgRef.current) {
          gsap.fromTo(
            heroBgRef.current,
            { yPercent: 0 },
            {
              yPercent: 10,
              ease: 'none',
              scrollTrigger: {
                trigger: '#kitchen-hero-section',
                start: 'top top',
                end: 'bottom top',
                scrub: 0.6,
              },
            }
          );
        }

        const parallaxTargets = gsap.utils.toArray<HTMLElement>('.kitchen-craft-parallax');
        parallaxTargets.forEach((el) => {
          gsap.fromTo(
            el,
            { y: -18 },
            {
              y: 18,
              ease: 'none',
              scrollTrigger: {
                trigger: el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.5,
              },
            }
          );
        });
      });
    }, pageRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const filteredDoors = useMemo(() => {
    if (activeCategory === 'All') return CABINET_DOOR_MODELS;
    return CABINET_DOOR_MODELS.filter((d) => d.category === activeCategory);
  }, [activeCategory]);

  const visibleDoors = useMemo(() => {
    if (activeCategory === 'All' && !showAllAllTab) {
      return filteredDoors.slice(0, 12);
    }
    return filteredDoors;
  }, [activeCategory, filteredDoors, showAllAllTab]);

  const activeShades = useMemo(
    () => KITCHEN_COLOUR_PALETTE.filter((c) => c.group === activeColourGroup),
    [activeColourGroup]
  );

  const selectedShade: KitchenColourShade = useMemo(() => {
    return (
      activeShades.find((s) => s.name === selectedShadeName) ??
      activeShades[0] ??
      KITCHEN_COLOUR_PALETTE[0]
    );
  }, [activeShades, selectedShadeName]);

  const activeFinishSystem = useMemo(() => {
    return (
      KITCHEN_FINISH_SYSTEMS.find((f) => f.id === activeFinishId) ?? KITCHEN_FINISH_SYSTEMS[0]
    );
  }, [activeFinishId]);

  const featuredHardware = useMemo(
    () => KITCHEN_HARDWARE_ITEMS.filter((item) => item.featured),
    []
  );
  const secondaryHardware = useMemo(
    () => KITCHEN_HARDWARE_ITEMS.filter((item) => !item.featured),
    []
  );

  // Sync first shade when changing colour group
  const handleSelectColourGroup = (group: ColourGroupName) => {
    setActiveColourGroup(group);
    const firstInGroup = KITCHEN_COLOUR_PALETTE.find((s) => s.group === group);
    if (firstInGroup) {
      setSelectedShadeName(firstInGroup.name);
    }
  };

  // Horizontal Gallery scroll & arrow controls
  const handleGalleryScroll = useCallback(() => {
    const track = galleryTrackRef.current;
    if (!track) return;
    const maxScroll = Math.max(1, track.scrollWidth - track.clientWidth);
    setGalleryProgress(Math.min(1, Math.max(0, track.scrollLeft / maxScroll)));
  }, []);

  const stepGalleryTrack = useCallback((direction: -1 | 1) => {
    const track = galleryTrackRef.current;
    if (!track) return;
    const step = Math.max(300, Math.round(track.clientWidth * 0.72));
    track.scrollBy({ left: direction * step, behavior: 'smooth' });
  }, []);

  const handleGalleryPointerDown = (e: MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    const track = galleryTrackRef.current;
    if (!track) return;
    isDraggingGalleryRef.current = true;
    dragStartXRef.current = e.pageX - track.offsetLeft;
    dragScrollLeftRef.current = track.scrollLeft;
  };

  const handleGalleryPointerMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!isDraggingGalleryRef.current) return;
    const track = galleryTrackRef.current;
    if (!track) return;
    e.preventDefault();
    const x = e.pageX - track.offsetLeft;
    const walk = (x - dragStartXRef.current) * 1.25;
    track.scrollLeft = dragScrollLeftRef.current - walk;
  };

  const stopGalleryDrag = () => {
    isDraggingGalleryRef.current = false;
  };

  // Keyboard support for Lightboxes
  useEffect(() => {
    if (doorLightboxIdx === null && galleryLightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDoorLightboxIdx(null);
        setGalleryLightboxIdx(null);
      } else if (e.key === 'ArrowRight') {
        if (doorLightboxIdx !== null) {
          setDoorLightboxIdx((doorLightboxIdx + 1) % filteredDoors.length);
        } else if (galleryLightboxIdx !== null) {
          setGalleryLightboxIdx((galleryLightboxIdx + 1) % KITCHEN_GALLERY_PHOTOS.length);
        }
      } else if (e.key === 'ArrowLeft') {
        if (doorLightboxIdx !== null) {
          setDoorLightboxIdx((doorLightboxIdx - 1 + filteredDoors.length) % filteredDoors.length);
        } else if (galleryLightboxIdx !== null) {
          setGalleryLightboxIdx(
            (galleryLightboxIdx - 1 + KITCHEN_GALLERY_PHOTOS.length) % KITCHEN_GALLERY_PHOTOS.length
          );
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [doorLightboxIdx, galleryLightboxIdx, filteredDoors.length]);

  const handleGalleryLightboxDragEnd = (
    _event: globalThis.MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.y > 85 || info.velocity.y > 380) {
      setGalleryLightboxIdx(null);
      return;
    }
    if (info.offset.x < -55 || info.velocity.x < -300) {
      setGalleryLightboxIdx((prev) =>
        prev === null ? null : (prev + 1) % KITCHEN_GALLERY_PHOTOS.length
      );
    } else if (info.offset.x > 55 || info.velocity.x > 300) {
      setGalleryLightboxIdx((prev) =>
        prev === null
          ? null
          : (prev - 1 + KITCHEN_GALLERY_PHOTOS.length) % KITCHEN_GALLERY_PHOTOS.length
      );
    }
  };

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const prefillAndScrollToEnquiry = (opts: { style?: string; layout?: string; note?: string }) => {
    if (opts.style) {
      const normalized = opts.style.toLowerCase().replace(/[^a-z0-9\s]/g, '');
      const match = KITCHEN_STYLE_FORM_OPTIONS.find(
        (s) => s.toLowerCase().replace(/[^a-z0-9\s]/g, '').includes(normalized) || s === opts.style
      );
      if (match) setPreferredStyle(match);
    }
    if (opts.layout) {
      const normalized = opts.layout.toLowerCase().replace('s', '');
      const match = KITCHEN_LAYOUT_FORM_OPTIONS.find((l) =>
        l.toLowerCase().includes(normalized)
      );
      if (match) setKitchenLayout(match);
    }
    if (opts.note) {
      setNotes(opts.note);
    }
    setSubmittedEnquiry(null);
    scrollToSection('kitchen-enquiry');
  };

  const handleEnquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs: KitchenFormErrors = {};
    if (fullName.trim().length < 2) {
      errs.fullName = 'Please enter your full name (at least 2 characters).';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      errs.phone = 'Please enter a valid 10-digit phone or WhatsApp number.';
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (city.trim().length < 2) {
      errs.city = 'Please enter your city or locality.';
    }

    if (Object.keys(errs).length > 0) {
      setFormErrors(errs);
      return;
    }

    setFormErrors({});
    setSubmittedEnquiry({
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      city: city.trim(),
      preferredStyle,
      kitchenLayout,
      budget,
      notes: notes.trim(),
    });
    setFullName('');
    setPhone('');
    setEmail('');
    setNotes('');
  };

  const topPadClass = hasAnnouncement
    ? 'pt-[96px] lg:pt-[152px]'
    : 'pt-[88px] lg:pt-[124px]';

  const activeDoor: CabinetDoorModel | null =
    doorLightboxIdx !== null ? filteredDoors[doorLightboxIdx] ?? null : null;
  const activeGalleryPhoto: KitchenGalleryPhoto | null =
    galleryLightboxIdx !== null ? KITCHEN_GALLERY_PHOTOS[galleryLightboxIdx] ?? null : null;

  const activeHeroSlide = KITCHEN_HERO.slides[heroSlideIdx] ?? KITCHEN_HERO.slides[0];

  return (
    <div ref={pageRef} className="bg-[#0E0C0A] text-[#FBF8F3]">
      {/* 1. CINEMATIC ARCHITECTURAL HERO SECTION */}
      <section
        id="kitchen-hero-section"
        aria-labelledby="kitchen-hero-heading"
        className={`relative min-h-[84svh] lg:min-h-[92svh] overflow-hidden bg-[#1C1511] text-[#FBF8F3] pb-12 lg:pb-16 flex flex-col justify-end border-b border-[#E6C98B]/20 ${topPadClass}`}
      >
        {/* Mask-reveal crossfading luminous kitchen backdrop with gentle scroll parallax */}
        <motion.div
          initial={prefersReducedMotion ? false : { clipPath: 'inset(3% 0% 0% 0%)', opacity: 0.7 }}
          animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
          transition={{ duration: 0.6, ease: EASE_LUXURY }}
          className="absolute inset-0 z-0 overflow-hidden"
        >
          <div ref={heroBgRef} className="absolute -inset-y-6 inset-x-0">
            <AnimatePresence initial={false} mode="sync">
              <motion.div
                key={activeHeroSlide.id}
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.04 }}
                animate={{
                  opacity: 1,
                  scale: prefersReducedMotion ? 1 : 1.07,
                }}
                exit={{ opacity: 0 }}
                transition={{
                  opacity: { duration: 1.1, ease: EASE_LUXURY },
                  scale: { duration: 8.5, ease: 'linear' },
                }}
                className="absolute inset-0"
              >
                <SafeImage
                  src={activeHeroSlide.image}
                  alt={activeHeroSlide.imageAlt}
                  loading="eager"
                  fetchPriority="high"
                  sizes="100vw"
                  className="w-full h-full object-cover object-center editorial-photo"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controlled gradient ONLY behind text so right/center cabinetry & stone gleams clearly */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(96deg,rgba(14,12,10,0.82)_0%,rgba(14,12,10,0.52)_42%,rgba(14,12,10,0.12)_76%,rgba(14,12,10,0.16)_100%)]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(0deg,rgba(14,12,10,0.78)_0%,rgba(14,12,10,0.18)_44%,rgba(14,12,10,0.42)_100%)]"
          />
        </motion.div>

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 md:px-8 lg:px-12 mt-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
            <div className="lg:col-span-8">
              <div className="mb-4 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/categories')}
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#E6C98B] hover:text-[#FBF8F3] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>All 6 Product Categories</span>
                </button>
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#F1E8DA]/75">
                  Category 05 · Modular Kitchens · Enquire for Price
                </span>
              </div>
              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EASE_LUXURY }}
                className="type-eyebrow text-[#E6C98B] font-semibold mb-4 drop-shadow-[0_2px_10px_rgba(14,12,10,0.8)]"
              >
                {KITCHEN_HERO.eyebrow}
              </motion.p>

              <h1
                id="kitchen-hero-heading"
                className="type-hero font-semibold text-[#FBF8F3] mb-5 drop-shadow-[0_6px_28px_rgba(14,12,10,0.75)]"
              >
                <motion.span
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.52, delay: 0.08, ease: EASE_LUXURY }}
                  className="block"
                >
                  {KITCHEN_HERO.headlineLine1}
                </motion.span>
                <motion.span
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.16, ease: EASE_LUXURY }}
                  className="block italic font-medium text-[#E6C98B]"
                >
                  {KITCHEN_HERO.headlineLine2}
                </motion.span>
              </h1>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.24, ease: EASE_LUXURY }}
                className="type-body text-[#FBF8F3]/95 mb-8 max-w-[54ch] drop-shadow-[0_2px_14px_rgba(14,12,10,0.8)]"
              >
                {KITCHEN_HERO.description}
              </motion.p>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.32, ease: EASE_LUXURY }}
                className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5"
              >
                <MagneticButton
                  onClick={() => scrollToSection('kitchen-collections')}
                  wrapperClassName="w-full sm:w-auto inline-block"
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 bg-[#B8733B] hover:bg-[#E6C98B] text-[#FBF8F3] hover:text-[#0E0C0A] text-xs uppercase tracking-[0.2em] font-semibold px-6 py-3.5 rounded-[4px] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <LinkRollText text={KITCHEN_HERO.primaryCta} />
                  <ArrowDownRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </MagneticButton>

                <MagneticButton
                  onClick={() => scrollToSection('kitchen-enquiry')}
                  wrapperClassName="w-full sm:w-auto inline-block"
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 border border-[#E6C98B]/65 hover:border-[#E6C98B] bg-[#0F3B33]/90 hover:bg-[#0F3B33] text-[#FBF8F3] text-xs uppercase tracking-[0.18em] font-medium px-6 py-3.5 rounded-[4px] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <LinkRollText text={KITCHEN_HERO.secondaryCta} />
                </MagneticButton>
              </motion.div>
            </div>

            {/* Quiet Architectural Slide Plate & Quick Studio Jump */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.35, ease: EASE_LUXURY }}
              className="lg:col-span-4 flex flex-col justify-end lg:items-end"
            >
              <div className="w-full max-w-sm bg-[#0E0C0A]/78 border border-[#E6C98B]/30 rounded-[4px] p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[#E6C98B] font-semibold">
                    Featured Elevation
                  </span>
                  <span className="text-[11px] text-[#F1E8DA]/75 tabular-nums">
                    0{heroSlideIdx + 1} / 0{KITCHEN_HERO.slides.length}
                  </span>
                </div>

                <p className="font-display text-base text-[#FBF8F3] leading-snug">
                  {activeHeroSlide.collectionTag}
                </p>

                <div className="grid grid-cols-3 gap-2 pt-1" role="tablist" aria-label="Hero showcase scenes">
                  {KITCHEN_HERO.slides.map((slide, idx) => {
                    const isCurrent = idx === heroSlideIdx;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={isCurrent}
                        aria-label={`View hero scene ${slide.label}`}
                        onClick={() => setHeroSlideIdx(idx)}
                        className="group py-2 text-left cursor-pointer"
                      >
                        <span
                          className={`block h-[2px] w-full transition-colors ${
                            isCurrent
                              ? 'bg-[#E6C98B]'
                              : 'bg-[#F1E8DA]/30 group-hover:bg-[#E6C98B]/65'
                          }`}
                        />
                        <span
                          className={`mt-1.5 block text-[10px] uppercase tracking-[0.14em] tabular-nums truncate ${
                            isCurrent ? 'text-[#E6C98B]' : 'text-[#F1E8DA]/65'
                          }`}
                        >
                          {slide.label.split('·')[0].trim()}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="pt-2 border-t border-[#E6C98B]/20 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => scrollToSection('cabinet-doors')}
                    className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] font-semibold text-[#F1E8DA] hover:text-[#E6C98B] transition-colors cursor-pointer"
                  >
                    <span>Browse KKK Shutter Studio</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#E6C98B]" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. SIGNATURE KITCHEN COLLECTIONS (8 STYLES — LUXURY EDITORIAL GRID) */}
      <section
        id="kitchen-collections"
        aria-labelledby="kitchen-collections-heading"
        className="py-16 lg:py-28 bg-[#FBF8F3] text-[#0E0C0A] border-b border-[#B8733B]/20"
      >
        <div className="max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-end mb-10 lg:mb-14">
            <div className="lg:col-span-2">
              <span
                aria-hidden="true"
                className="type-section-num font-semibold text-stroke-teak opacity-75 block"
              >
                01
              </span>
            </div>
            <div className="lg:col-span-10 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div>
                <p className="type-eyebrow text-[#B8733B] font-semibold mb-2">
                  Eight Architectural Kitchen Collections
                </p>
                <h2 id="kitchen-collections-heading" className="type-h2 font-semibold text-[#0E0C0A]">
                  Curated Kitchen{' '}
                  <span className="italic font-normal text-[#B8733B]">Collections</span>
                </h2>
              </div>
              <p className="type-body text-[#0E0C0A]/75 max-w-[46ch]">
                Each collection pairs proportioned cabinetry with tactile finishes tailored to modern Indian residences.
              </p>
            </div>
          </div>

          <div className="h-px w-full bg-[#B8733B]/20 mb-8 lg:mb-12" aria-hidden="true" />

          {/* Asymmetric 3-Column Architectural Grid (Row 1: Featured 2-col + 1-col, Rows 2 & 3: 3-col each; Tablet 2-col balanced) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {KITCHEN_COLLECTIONS.map((col, idx) => {
              const isFlagship = col.featured;
              const isTabletClosingWide = idx === KITCHEN_COLLECTIONS.length - 1;

              if (isFlagship) {
                return (
                  <motion.article
                    key={col.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{ duration: 0.5, ease: EASE_LUXURY }}
                    className="md:col-span-2 lg:col-span-2 group bg-[#0F3B33] text-[#FBF8F3] border border-[#E6C98B]/30 hover:border-[#E6C98B] rounded-[4px] overflow-hidden grid grid-cols-1 lg:grid-cols-12 transition-all duration-300 lg:hover:-translate-y-1"
                  >
                    <div className="relative lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:min-h-[380px] overflow-hidden bg-[#0E0C0A]">
                      <SafeImage
                        src={col.image}
                        alt={col.imageAlt}
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="w-full h-full object-cover editorial-photo transition-transform duration-700 ease-out lg:group-hover:scale-[1.045]"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#0E0C0A]/70 via-transparent to-transparent opacity-60 lg:opacity-40 lg:group-hover:opacity-75 transition-opacity duration-300"
                      />
                      <p className="absolute bottom-3.5 left-4 right-4 text-[11px] uppercase tracking-[0.18em] text-[#E6C98B] opacity-0 lg:group-hover:opacity-100 translate-y-1.5 lg:group-hover:translate-y-0 transition-all duration-300">
                        {col.finishNote}
                      </p>
                    </div>

                    <div className="lg:col-span-5 p-6 lg:p-7 flex flex-col justify-between gap-6">
                      <div>
                        <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.18em] text-[#E6C98B] font-semibold mb-2.5 tabular-nums">
                          <span>Collection {col.numeral}</span>
                          <span>Signature Flagship</span>
                        </div>
                        <h3 className="type-h3 font-semibold text-[#FBF8F3] mb-2">{col.title}</h3>
                        <p className="text-xs font-medium text-[#E6C98B]/90 mb-3">{col.subtitle}</p>
                        <p className="text-sm text-[#F1E8DA]/85 leading-relaxed">
                          {col.description}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-[#E6C98B]/20">
                        <button
                          type="button"
                          onClick={() =>
                            prefillAndScrollToEnquiry({
                              style: col.title,
                              note: `Interested in ${col.title} (${col.finishNote}).`,
                            })
                          }
                          className="w-full min-h-[44px] inline-flex items-center justify-between gap-2 bg-[#B8733B] hover:bg-[#E6C98B] text-[#FBF8F3] hover:text-[#0E0C0A] text-xs uppercase tracking-[0.18em] font-semibold px-4 py-2.5 rounded-[4px] transition-colors cursor-pointer group/btn"
                        >
                          <span>Request Style Estimate</span>
                          <ArrowUpRight
                            className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              }

              return (
                <motion.article
                  key={col.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.45,
                    delay: prefersReducedMotion ? 0 : Math.min((idx % 3) * 0.06, 0.16),
                    ease: EASE_LUXURY,
                  }}
                  className={`${
                    isTabletClosingWide ? 'md:col-span-2 lg:col-span-1' : ''
                  } group bg-[#F1E8DA]/45 border border-[#B8733B]/25 hover:border-[#B8733B] rounded-[4px] overflow-hidden flex flex-col justify-between transition-all duration-300 lg:hover:-translate-y-1`}
                >
                  <div>
                    <div
                      className={`relative ${
                        isTabletClosingWide ? 'md:aspect-[16/9] lg:aspect-[4/3]' : 'aspect-[4/3]'
                      } overflow-hidden bg-[#1C1511]`}
                    >
                      <SafeImage
                        src={col.image}
                        alt={col.imageAlt}
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="w-full h-full object-cover editorial-photo transition-transform duration-700 ease-out lg:group-hover:scale-[1.05]"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#0E0C0A]/75 via-[#0E0C0A]/10 to-transparent opacity-30 lg:group-hover:opacity-75 transition-opacity duration-300"
                      />
                      <p className="absolute bottom-3 left-4 right-4 text-[11px] uppercase tracking-[0.16em] text-[#E6C98B] opacity-0 lg:group-hover:opacity-100 translate-y-1 lg:group-hover:translate-y-0 transition-all duration-300">
                        {col.finishNote}
                      </p>
                    </div>

                    <div className="p-6">
                      <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.18em] text-[#B8733B] font-semibold mb-2 tabular-nums">
                        <span>{col.numeral}</span>
                        <span className="truncate text-right text-[#8A7F73]">{col.finishNote}</span>
                      </div>
                      <h3 className="type-h3 font-semibold text-[#0E0C0A] mb-1.5">{col.title}</h3>
                      <p className="text-xs font-medium text-[#0F3B33] mb-3">{col.subtitle}</p>
                      <p className="text-sm text-[#0E0C0A]/75 leading-relaxed">{col.description}</p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-3 border-t border-[#B8733B]/15">
                    <button
                      type="button"
                      onClick={() =>
                        prefillAndScrollToEnquiry({
                          style: col.title,
                          note: `Interested in ${col.title} (${col.finishNote}).`,
                        })
                      }
                      className="w-full min-h-[44px] inline-flex items-center justify-between gap-2 border border-[#B8733B]/45 hover:bg-[#0F3B33] hover:border-[#0F3B33] hover:text-[#FBF8F3] text-[#0E0C0A] text-xs uppercase tracking-[0.18em] font-semibold px-4 py-2.5 rounded-[4px] transition-colors cursor-pointer group/btn"
                    >
                      <span>Request Style Estimate</span>
                      <ArrowUpRight
                        className="w-4 h-4 text-[#B8733B] group-hover/btn:text-[#E6C98B] transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. LUXURY CABINET SHUTTER SELECTION STUDIO (KKK SERIES) */}
      <section
        id="cabinet-doors"
        aria-labelledby="cabinet-doors-heading"
        className="py-16 lg:py-28 bg-[#1C1511] text-[#FBF8F3] border-b border-[#E6C98B]/20"
      >
        <div className="max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-end mb-8 lg:mb-12">
            <div className="lg:col-span-2">
              <span
                aria-hidden="true"
                className="type-section-num font-semibold text-stroke-gold opacity-80 block"
              >
                02
              </span>
            </div>
            <div className="lg:col-span-10 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div>
                <p className="type-eyebrow text-[#E6C98B] font-semibold mb-2">
                  Material &amp; Profile Selection Studio · KKK Series
                </p>
                <h2 id="cabinet-doors-heading" className="type-h2 font-semibold text-[#FBF8F3]">
                  Kitchen Cabinet Shutter Collections
                </h2>
              </div>
              <p className="type-body text-[#F1E8DA]/80 max-w-[46ch]">
                Compare authentic Contemporary, Craftsman, Traditional, Tudor, French, Rustic, PU Lacquer, and Inset Shaker profiles framed in colour-true studio plates.
              </p>
            </div>
          </div>

          {/* Interactive Category Filter Controls */}
          <div
            role="tablist"
            aria-label="Kitchen Cabinet Shutter Category Filters"
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-7 border-b border-[#E6C98B]/20"
          >
            {CABINET_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              const count =
                category === 'All'
                  ? CABINET_DOOR_MODELS.length
                  : CABINET_DOOR_MODELS.filter((m) => m.category === category).length;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveCategory(category);
                    setDoorLightboxIdx(null);
                  }}
                  className={`min-h-[44px] px-4 py-2 rounded-[4px] text-xs uppercase tracking-[0.15em] font-semibold transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2 ${
                    isSelected
                      ? 'bg-[#E6C98B] text-[#0E0C0A]'
                      : 'bg-[#0E0C0A]/70 text-[#F1E8DA] border border-[#E6C98B]/20 hover:border-[#E6C98B]/65'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`tabular-nums text-[10px] ${
                      isSelected ? 'text-[#0E0C0A]/80' : 'text-[#E6C98B]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* European PU-Pigment Highlight Note */}
          {(activeCategory === 'All' || activeCategory === 'PU Lacquer') && (
            <div className="mb-8 p-4 rounded-[4px] bg-[#0F3B33]/70 border border-[#E6C98B]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#F1E8DA]">
              <span>
                <strong className="text-[#E6C98B]">European PU-Pigment Series:</strong> Available in High Reflective White (<span className="tabular-nums">KKK-101</span>), Pure White (<span className="tabular-nums">KKK-102</span>), and Magnetic Grey (<span className="tabular-nums">KKK-103</span>) alongside raised &amp; beaded shutter profiles below.
              </span>
              <span className="text-[#E6C98B] uppercase tracking-[0.18em] shrink-0 tabular-nums">
                Showing {visibleDoors.length} of {filteredDoors.length}
              </span>
            </div>
          )}

          {/* Shutter Specimen Studio Grid (stable containers, zero flash/jump) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5">
            {visibleDoors.map((door) => {
              const fullIdx = filteredDoors.findIndex((item) => item.id === door.id);
              return (
                <button
                  key={door.id}
                  type="button"
                  onClick={() => setDoorLightboxIdx(fullIdx)}
                  className="group text-left bg-[#0E0C0A] border border-[#E6C98B]/20 hover:border-[#E6C98B] rounded-[4px] p-3.5 flex flex-col justify-between transition-all duration-250 lg:hover:-translate-y-0.5 cursor-pointer"
                >
                  <div className="w-full">
                    {/* Neutral paper specimen backing preserves original colour accuracy without distortion */}
                    <div className="relative aspect-[3/4] w-full rounded-[2px] bg-[#F7F4EC] overflow-hidden mb-3.5 flex items-center justify-center p-2.5">
                      <SafeImage
                        src={door.image}
                        alt={door.imageAlt}
                        loading="eager"
                        sizes="(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 18vw"
                        className="w-full h-full object-contain transition-transform duration-400 ease-out lg:group-hover:scale-[1.04]"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute bottom-2 right-2 w-8 h-8 rounded-[3px] bg-[#0E0C0A]/80 text-[#E6C98B] flex items-center justify-center opacity-0 lg:group-hover:opacity-100 transition-opacity duration-200"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.16em] text-[#E6C98B] font-semibold tabular-nums">
                      <span>{door.code}</span>
                      <span className="text-[#8A7F73] truncate">{door.category}</span>
                    </div>
                    <h3 className="font-display text-sm sm:text-base font-medium text-[#FBF8F3] mt-1.5 leading-snug line-clamp-2">
                      {door.name}
                    </h3>
                  </div>

                  <p className="text-[11px] text-[#F1E8DA]/60 mt-2.5 pt-2 border-t border-[#E6C98B]/10 truncate">
                    {door.finishNote}
                  </p>
                </button>
              );
            })}
          </div>

          {activeCategory === 'All' && filteredDoors.length > 12 && (
            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAllAllTab((prev) => !prev)}
                className="min-h-[48px] px-7 py-3 rounded-[4px] border border-[#E6C98B]/55 hover:bg-[#E6C98B] hover:text-[#0E0C0A] text-[#FBF8F3] text-xs uppercase tracking-[0.2em] font-semibold transition-colors cursor-pointer"
              >
                {showAllAllTab
                  ? 'Show Compact Preview (12)'
                  : `View All ${filteredDoors.length} Catalogue Shutter Models`}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 4. EDITORIAL SECTION — THE ART OF CRAFTSMANSHIP ("Luxury in Every Detail.") */}
      <section
        id="kitchen-craftsmanship"
        aria-labelledby="kitchen-craftsmanship-heading"
        className="py-16 lg:py-28 bg-[#0F3B33] text-[#FBF8F3] border-b border-[#E6C98B]/20 overflow-hidden"
      >
        <div className="max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12">
          {/* Upper Split: Architectural Imagery Left + Editorial Headline & First 2 Pillars Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-14 lg:mb-24">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, ease: EASE_LUXURY }}
              className="lg:col-span-6"
            >
              <div className="relative aspect-[4/3] lg:aspect-[5/4] overflow-hidden rounded-[4px] border border-[#E6C98B]/30 bg-[#0E0C0A]">
                <div className="kitchen-craft-parallax w-full h-[110%] -mt-[5%]">
                  <SafeImage
                    src="/images/kitchens/kitchen-cream-arched-window.webp"
                    alt="Arched window framing luminous ivory inset cabinetry and corner storage joinery"
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="w-full h-full object-cover editorial-photo"
                  />
                </div>
              </div>
              <p className="mt-3 text-[11px] uppercase tracking-[0.18em] text-[#E6C98B]/85">
                Architectural Joinery · Proportioned Inset &amp; Framed Elevations
              </p>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE_LUXURY }}
              className="lg:col-span-6 space-y-6"
            >
              <div>
                <p className="type-eyebrow text-[#E6C98B] font-semibold mb-3">
                  The Art of Craftsmanship
                </p>
                <h2
                  id="kitchen-craftsmanship-heading"
                  className="type-h2 font-semibold text-[#FBF8F3] mb-4"
                >
                  Luxury in Every Detail.
                </h2>
                <p className="type-body text-[#F1E8DA]/88">
                  From quiet inset reveals to carefully balanced tall storage elevations, every element is planned around how you cook, gather, and live.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                {KITCHEN_CRAFTSMANSHIP_PILLARS.slice(0, 2).map((pillar) => (
                  <article key={pillar.number} className="border-t border-[#E6C98B]/35 pt-4">
                    <span className="type-eyebrow text-[#E6C98B] font-semibold tabular-nums block mb-2">
                      {pillar.number}
                    </span>
                    <h3 className="font-display text-xl font-semibold text-[#FBF8F3] mb-2">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#F1E8DA]/80 leading-relaxed">
                      {pillar.description}
                    </p>
                  </article>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Lower Alternating Split: Remaining 3 Pillars Left + Paired Original Photography Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center pt-10 lg:pt-14 border-t border-[#E6C98B]/20">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.52, ease: EASE_LUXURY }}
              className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-6"
            >
              {KITCHEN_CRAFTSMANSHIP_PILLARS.slice(2).map((pillar) => (
                <article
                  key={pillar.number}
                  className="border-t border-[#E6C98B]/30 pt-4 flex flex-col lg:flex-row lg:items-baseline gap-2 lg:gap-6"
                >
                  <span className="type-eyebrow text-[#E6C98B] font-semibold tabular-nums shrink-0">
                    {pillar.number}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#FBF8F3] mb-1.5">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#F1E8DA]/80 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </article>
              ))}
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE_LUXURY }}
              className="lg:col-span-6 grid grid-cols-12 gap-4 items-stretch"
            >
              <div className="col-span-7 aspect-[4/5] rounded-[4px] overflow-hidden border border-[#E6C98B]/25 bg-[#0E0C0A]">
                <SafeImage
                  src="/images/kitchens/kitchen-oak-chevron-glass.webp"
                  alt="Craftsman natural oak glass display cabinet paired with illuminated shelves"
                  sizes="(max-width: 1024px) 58vw, 28vw"
                  className="w-full h-full object-cover editorial-photo"
                />
              </div>
              <div className="col-span-5 flex flex-col gap-4">
                <div className="flex-1 rounded-[4px] overflow-hidden border border-[#E6C98B]/25 bg-[#0E0C0A] min-h-[180px]">
                  <SafeImage
                    src="/images/kitchens/showroom-cabinet-wall.webp"
                    alt="Showroom display wall displaying cabinet shutter styles and coordinated pulls"
                    sizes="(max-width: 1024px) 40vw, 20vw"
                    className="w-full h-full object-cover editorial-photo"
                  />
                </div>
                <div className="bg-[#0E0C0A]/75 border border-[#E6C98B]/30 rounded-[4px] p-4">
                  <p className="type-eyebrow text-[#E6C98B] mb-1">Showroom Guidance</p>
                  <p className="font-display text-lg font-semibold text-[#FBF8F3] leading-snug">
                    Inspect Profiles &amp; Finishes in Mohali
                  </p>
                  <button
                    type="button"
                    onClick={() => scrollToSection('kitchen-enquiry')}
                    className="mt-2.5 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] font-semibold text-[#E6C98B] hover:text-[#FBF8F3] cursor-pointer"
                  >
                    <span>Book Consultation</span>
                    <ArrowDownRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Modular Kitchen Joinery & PU Finishing Video Preview */}
          <div className="mt-14 lg:mt-20 pt-10 lg:pt-14 border-t border-[#E6C98B]/20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-4">
              <p className="type-eyebrow text-[#E6C98B] font-semibold">
                Factory Production · Lazy-Loaded Video Preview
              </p>
              <h3 className="type-h3 font-semibold text-[#FBF8F3]">
                Modular Kitchen Carcass, PU Booth &amp; KKK Shutter Fabrication
              </h3>
              <p className="type-body text-[#F1E8DA]/85">
                Inspect how our Yamuna Nagar factory mills calibrated kitchen carcasses, applies dust-controlled European PU-pigment finishes, and fits soft-close hardware prior to site delivery.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/gallery?tab=manufacturing-videos')}
                className="min-h-[44px] inline-flex items-center gap-2 border border-[#E6C98B]/50 hover:border-[#E6C98B] text-[#E6C98B] hover:text-[#FBF8F3] text-xs uppercase tracking-[0.18em] font-semibold px-5 py-2.5 rounded-[4px] transition-colors cursor-pointer"
              >
                <span>Open Full Factory Video Gallery</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="lg:col-span-7">
              <LazyVideoPlayer
                eyebrow="Modular Kitchen Line · Yamuna Nagar"
                title="Kitchen Joinery, PU Spray Coating & Shutter Assembly"
                description="Preview calibrated carcass assembly, KKK shaker door milling, and multi-coat European PU lacquer finishing."
                durationLabel="Kitchen Production Preview"
                poster="/images/kitchens/showroom-cabinet-wall.webp"
                posterAlt="KKK cabinet shutter specimen display at DoorsWorld Master Gallery"
                highlights={[
                  'Calibrated edge-banded modular carcasses',
                  'Dust-controlled PU & acrylic shutter finishing',
                  'Soft-close drawer & tall pantry hardware',
                ]}
                recommendedPathNote="/videos/modular-kitchen-wardrobe-line.mp4"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. ARCHITECTURAL KITCHEN LAYOUTS */}
      <section
        id="kitchen-layouts"
        aria-labelledby="kitchen-layouts-heading"
        className="py-16 lg:py-28 bg-[#F1E8DA] text-[#0E0C0A] border-b border-[#B8733B]/20"
      >
        <div className="max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-end mb-10 lg:mb-14">
            <div className="lg:col-span-2">
              <span
                aria-hidden="true"
                className="type-section-num font-semibold text-stroke-teak opacity-70 block"
              >
                03
              </span>
            </div>
            <div className="lg:col-span-10 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div>
                <p className="type-eyebrow text-[#B8733B] font-semibold mb-2">
                  Architectural Workzones &amp; Ergonomics
                </p>
                <h2 id="kitchen-layouts-heading" className="type-h2 font-semibold text-[#0E0C0A]">
                  Kitchen Layouts
                </h2>
              </div>
              <p className="type-body text-[#0E0C0A]/75 max-w-[44ch]">
                Every layout balances cooking, preparation, sink zones, and storage depth around your room dimensions.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {KITCHEN_LAYOUTS.map((layout, idx) => (
              <motion.article
                key={layout.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: prefersReducedMotion ? 0 : idx * 0.05,
                  ease: EASE_LUXURY,
                }}
                className="group bg-[#FBF8F3] border border-[#B8733B]/25 hover:border-[#B8733B] rounded-[4px] overflow-hidden grid grid-cols-1 sm:grid-cols-12 items-stretch transition-colors duration-300"
              >
                <div className="sm:col-span-5 aspect-[4/3] sm:aspect-auto min-h-[230px] overflow-hidden bg-[#1C1511]">
                  <SafeImage
                    src={layout.image}
                    alt={layout.imageAlt}
                    sizes="(max-width: 640px) 100vw, 24vw"
                    className="w-full h-full object-cover editorial-photo transition-transform duration-600 ease-out lg:group-hover:scale-[1.045]"
                  />
                </div>
                <div className="sm:col-span-7 p-6 flex flex-col justify-between gap-4">
                  <div>
                    <p className="type-eyebrow text-[#B8733B] font-semibold mb-1.5">
                      {layout.codeLabel}
                    </p>
                    <h3 className="type-h3 font-semibold text-[#0E0C0A] mb-2">{layout.title}</h3>
                    <p className="text-sm text-[#0E0C0A]/80 leading-relaxed mb-3">
                      {layout.summary}
                    </p>
                    <p className="text-xs font-medium text-[#0F3B33]">
                      Best suited for: {layout.bestFor}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      prefillAndScrollToEnquiry({
                        layout: layout.title,
                        note: `Planning a ${layout.title} configuration.`,
                      })
                    }
                    className="self-start min-h-[44px] inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[#B8733B] hover:text-[#0E0C0A] transition-colors cursor-pointer group/btn"
                  >
                    <span>Plan this Layout</span>
                    <ArrowDownRight
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. COLOURS & FINISHES INTERACTIVE MATERIAL STUDIO */}
      <section
        id="kitchen-finishes"
        aria-labelledby="kitchen-finishes-heading"
        className="py-16 lg:py-28 bg-[#FBF8F3] text-[#0E0C0A] border-b border-[#B8733B]/20"
      >
        <div className="max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-end mb-10 lg:mb-14">
            <div className="lg:col-span-2">
              <span
                aria-hidden="true"
                className="type-section-num font-semibold text-stroke-teak opacity-70 block"
              >
                04
              </span>
            </div>
            <div className="lg:col-span-10 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div>
                <p className="type-eyebrow text-[#B8733B] font-semibold mb-2">
                  Interactive Surface &amp; Finish Studio
                </p>
                <h2 id="kitchen-finishes-heading" className="type-h2 font-semibold text-[#0E0C0A]">
                  Colours &amp; Finishes
                </h2>
              </div>
              <p className="type-body text-[#0E0C0A]/75 max-w-[46ch]">
                Compare PU lacquer, acrylic, laminate, and natural wood appearances alongside catalogue shades across ivory, sage green, grey, navy, and warm neutrals.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: 4 Surface Material Systems + Selected Material Specimen */}
            <div className="lg:col-span-5 space-y-5">
              <div className="space-y-3" role="radiogroup" aria-label="Surface Finish Systems">
                {KITCHEN_FINISH_SYSTEMS.map((finish) => {
                  const selected = activeFinishId === finish.id;
                  return (
                    <button
                      key={finish.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setActiveFinishId(finish.id)}
                      className={`w-full text-left p-5 rounded-[4px] border transition-all duration-250 cursor-pointer ${
                        selected
                          ? 'bg-[#0F3B33] text-[#FBF8F3] border-[#0F3B33]'
                          : 'bg-[#F1E8DA]/55 text-[#0E0C0A] border-[#B8733B]/25 hover:border-[#B8733B]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <h3
                          className={`font-display text-xl font-semibold ${
                            selected ? 'text-[#E6C98B]' : 'text-[#0E0C0A]'
                          }`}
                        >
                          {finish.name}
                        </h3>
                        <span
                          className={`text-[10px] uppercase tracking-[0.16em] ${
                            selected ? 'text-[#E6C98B]' : 'text-[#8A7F73]'
                          }`}
                        >
                          {selected ? 'Active Surface' : 'Select'}
                        </span>
                      </div>
                      <p
                        className={`text-xs font-medium mb-2 ${
                          selected ? 'text-[#F1E8DA]' : 'text-[#B8733B]'
                        }`}
                      >
                        {finish.tagline}
                      </p>
                      <p
                        className={`text-sm leading-relaxed ${
                          selected ? 'text-[#F1E8DA]/85' : 'text-[#0E0C0A]/75'
                        }`}
                      >
                        {finish.description}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Active Surface System Original Sample Photo */}
              <div className="rounded-[4px] overflow-hidden border border-[#B8733B]/30 bg-[#F1E8DA]/45">
                <div className="aspect-[16/10] bg-[#1C1511] overflow-hidden">
                  <SafeImage
                    src={activeFinishSystem.sampleImage}
                    alt={activeFinishSystem.sampleAlt}
                    sizes="(max-width: 1024px) 100vw, 38vw"
                    className="w-full h-full object-cover editorial-photo"
                  />
                </div>
                <div className="p-4 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#B8733B] font-semibold">
                      Selected Surface · {activeFinishSystem.name}
                    </p>
                    <p className="text-xs text-[#0E0C0A]/75 mt-0.5">
                      {activeFinishSystem.catalogueRef}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Shade Studio & Authentic Sample Preview */}
            <div className="lg:col-span-7 bg-[#F1E8DA]/55 border border-[#B8733B]/25 rounded-[4px] p-5 sm:p-7 space-y-6">
              {/* Group Tabs */}
              <div
                role="tablist"
                aria-label="Kitchen Colour Groups"
                className="flex flex-wrap items-center gap-2 pb-5 border-b border-[#B8733B]/20"
              >
                {COLOUR_GROUPS.map((grp) => {
                  const active = activeColourGroup === grp;
                  return (
                    <button
                      key={grp}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => handleSelectColourGroup(grp)}
                      className={`min-h-[44px] px-4 py-2 rounded-[4px] text-xs uppercase tracking-[0.14em] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[#0E0C0A] text-[#E6C98B]'
                          : 'bg-[#FBF8F3] text-[#0E0C0A] border border-[#B8733B]/25 hover:border-[#B8733B]'
                      }`}
                    >
                      {grp}
                    </button>
                  );
                })}
              </div>

              {/* Selected Swatch + Matching Authentic Reference Photography */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-stretch bg-[#FBF8F3] border border-[#B8733B]/25 rounded-[4px] overflow-hidden">
                <div className="sm:col-span-7 aspect-[16/10] sm:aspect-auto min-h-[210px] bg-[#1C1511] overflow-hidden">
                  <SafeImage
                    src={selectedShade.referenceImage}
                    alt={selectedShade.referenceAlt}
                    sizes="(max-width: 640px) 100vw, 35vw"
                    className="w-full h-full object-cover editorial-photo"
                  />
                </div>
                <div className="sm:col-span-5 p-5 flex flex-col justify-between gap-4">
                  <div>
                    <div
                      className="h-14 w-full rounded-[3px] border border-black/10 mb-3"
                      style={{ backgroundColor: selectedShade.hex }}
                      aria-hidden="true"
                    />
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#B8733B] font-semibold">
                      {selectedShade.group}
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-[#0E0C0A] mt-1">
                      {selectedShade.name}
                    </h3>
                    <p className="text-xs text-[#0E0C0A]/75 mt-1.5 leading-relaxed">
                      {selectedShade.finishPairing}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      prefillAndScrollToEnquiry({
                        note: `Finish preference: ${activeFinishSystem.name} with ${selectedShade.name} (${selectedShade.group}).`,
                      })
                    }
                    className="self-start inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] font-semibold text-[#0F3B33] hover:text-[#B8733B] cursor-pointer"
                  >
                    <span>Specify This Finish</span>
                    <ArrowDownRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Clickable Architectural Swatches */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                {activeShades.map((shade) => {
                  const isPicked = selectedShade.name === shade.name;
                  return (
                    <button
                      key={shade.name}
                      type="button"
                      onClick={() => setSelectedShadeName(shade.name)}
                      className={`text-left rounded-[4px] p-3 border transition-all duration-200 cursor-pointer ${
                        isPicked
                          ? 'bg-[#0E0C0A] text-[#FBF8F3] border-[#E6C98B]'
                          : 'bg-[#FBF8F3] text-[#0E0C0A] border-[#B8733B]/20 hover:border-[#B8733B]'
                      }`}
                    >
                      <div
                        className="h-14 w-full rounded-[2px] border border-black/10 mb-2.5"
                        style={{ backgroundColor: shade.hex }}
                        aria-hidden="true"
                      />
                      <p
                        className={`font-display text-sm font-semibold ${
                          isPicked ? 'text-[#E6C98B]' : 'text-[#0E0C0A]'
                        }`}
                      >
                        {shade.name}
                      </p>
                      <p
                        className={`text-[10px] uppercase tracking-[0.12em] mt-0.5 ${
                          isPicked ? 'text-[#F1E8DA]/75' : 'text-[#8A7F73]'
                        }`}
                      >
                        {shade.group}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Fluted & Physical Block Note + Honest Colour Accuracy Note */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center bg-[#FBF8F3] border border-[#B8733B]/25 rounded-[4px] p-4">
                <div className="sm:col-span-3 aspect-square max-w-[110px] rounded-[2px] overflow-hidden border border-[#B8733B]/20 bg-white">
                  <SafeImage
                    src="/images/kitchens/finish-fluted-swatches.webp"
                    alt="Physical fluted trim and coated cabinet colour sample blocks"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="sm:col-span-9 flex items-start gap-2.5">
                  <Info className="w-4 h-4 text-[#B8733B] shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-xs text-[#0E0C0A]/80 leading-relaxed">
                    <strong>Physical Sample Verification:</strong> Digital displays vary in brightness and tone, so colour previews are indicative planning references rather than exact physical matches. Inspect real PU lacquer, acrylic, laminate, and timber sample blocks in person at our Master Gallery in Sector 82, JLPL, Mohali.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. KITCHEN HARDWARE & ACCESSORIES (8 CATALOGUE SYSTEMS — FEATURED + BALANCED GRID) */}
      <section
        id="kitchen-hardware"
        aria-labelledby="kitchen-hardware-heading"
        className="py-16 lg:py-28 bg-[#0F3B33] text-[#FBF8F3] border-b border-[#E6C98B]/20"
      >
        <div className="max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-end mb-10 lg:mb-14">
            <div className="lg:col-span-2">
              <span
                aria-hidden="true"
                className="type-section-num font-semibold text-stroke-gold opacity-80 block"
              >
                05
              </span>
            </div>
            <div className="lg:col-span-10 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div>
                <p className="type-eyebrow text-[#E6C98B] font-semibold mb-2">
                  Handles, Internal Mechanics &amp; Lighting
                </p>
                <h2 id="kitchen-hardware-heading" className="type-h2 font-semibold text-[#FBF8F3]">
                  Kitchen Hardware &amp; Accessories
                </h2>
              </div>
              <p className="type-body text-[#F1E8DA]/85 max-w-[46ch]">
                Tactile metallic handles, brushed brass pulls, tall larder fittings, framed glass wall cabinets, and integrated illumination.
              </p>
            </div>
          </div>

          {/* Featured Large Architectural Hardware Row (2-Up Wide) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-7 mb-6 lg:mb-7">
            {featuredHardware.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE_LUXURY }}
                className="group bg-[#1C1511] border border-[#E6C98B]/25 hover:border-[#E6C98B] rounded-[4px] overflow-hidden grid grid-cols-1 sm:grid-cols-12 items-stretch transition-colors duration-300"
              >
                <div className="sm:col-span-6 aspect-[4/3] sm:aspect-auto min-h-[240px] overflow-hidden bg-[#0E0C0A]">
                  <SafeImage
                    src={item.image}
                    alt={item.imageAlt}
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="w-full h-full object-cover editorial-photo transition-transform duration-600 ease-out lg:group-hover:scale-[1.04]"
                  />
                </div>
                <div className="sm:col-span-6 p-6 flex flex-col justify-between gap-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#E6C98B] font-semibold mb-2 tabular-nums">
                      {item.numeral} · {item.catalogueHighlight}
                    </p>
                    <h3 className="type-h3 font-semibold text-[#FBF8F3] mb-2">{item.title}</h3>
                    <p className="text-sm text-[#F1E8DA]/80 leading-relaxed">{item.description}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      prefillAndScrollToEnquiry({
                        note: `Hardware preference: ${item.title} (${item.catalogueHighlight}).`,
                      })
                    }
                    className="self-start inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] font-semibold text-[#E6C98B] hover:text-[#FBF8F3] cursor-pointer"
                  >
                    <span>Specify in Consultation</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Remaining 6 Functional Hardware & Illumination Systems (3 cols desktop, 2 cols tablet — zero orphans) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {secondaryHardware.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.45,
                  delay: prefersReducedMotion ? 0 : (idx % 3) * 0.05,
                  ease: EASE_LUXURY,
                }}
                className="group bg-[#0E0C0A]/70 border border-[#E6C98B]/20 hover:border-[#E6C98B]/80 rounded-[4px] overflow-hidden flex flex-col justify-between transition-all duration-300 lg:hover:-translate-y-0.5"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden bg-[#0E0C0A]">
                    <SafeImage
                      src={item.image}
                      alt={item.imageAlt}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="w-full h-full object-cover editorial-photo transition-transform duration-600 ease-out lg:group-hover:scale-[1.045]"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#E6C98B] font-semibold mb-1.5 tabular-nums">
                      {item.numeral}
                    </p>
                    <h3 className="type-h3 font-semibold text-[#FBF8F3] mb-2">{item.title}</h3>
                    <p className="text-sm text-[#F1E8DA]/80 leading-relaxed">{item.description}</p>
                  </div>
                </div>
                <div className="px-6 py-3.5 border-t border-[#E6C98B]/15 flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.14em] text-[#E6C98B]/90">
                  <span className="truncate">{item.catalogueHighlight}</span>
                  <button
                    type="button"
                    onClick={() =>
                      prefillAndScrollToEnquiry({
                        note: `Hardware preference: ${item.title} (${item.catalogueHighlight}).`,
                      })
                    }
                    className="shrink-0 text-[#FBF8F3] hover:text-[#E6C98B] font-semibold cursor-pointer"
                  >
                    Add →
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. SIGNATURE KITCHEN GALLERY (HORIZONTAL SCROLLING STRIP + EDITORIAL WALL + LIGHTBOX) */}
      <section
        id="kitchen-gallery"
        aria-labelledby="kitchen-gallery-heading"
        className="py-16 lg:py-28 bg-[#1C1511] text-[#FBF8F3] border-b border-[#E6C98B]/20 overflow-hidden"
      >
        <div className="max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-end mb-8 lg:mb-10">
            <div className="lg:col-span-2">
              <span
                aria-hidden="true"
                className="type-section-num font-semibold text-stroke-gold opacity-80 block"
              >
                06
              </span>
            </div>
            <div className="lg:col-span-7">
              <p className="type-eyebrow text-[#E6C98B] font-semibold mb-2">
                Architectural Photography · Catalogue Installations
              </p>
              <h2 id="kitchen-gallery-heading" className="type-h2 font-semibold text-[#FBF8F3]">
                Signature Kitchen Gallery
              </h2>
            </div>

            {/* Arrow Navigation Controls */}
            <div className="lg:col-span-3 flex items-center justify-between lg:justify-end gap-3">
              <span className="text-[11px] uppercase tracking-[0.18em] text-[#8A7F73]">
                Drag, swipe or browse
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepGalleryTrack(-1)}
                  aria-label="Scroll kitchen gallery left"
                  className="w-11 h-11 rounded-[4px] border border-[#E6C98B]/35 hover:border-[#E6C98B] hover:bg-[#0F3B33] text-[#FBF8F3] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => stepGalleryTrack(1)}
                  aria-label="Scroll kitchen gallery right"
                  className="w-11 h-11 rounded-[4px] border border-[#E6C98B]/35 hover:border-[#E6C98B] hover:bg-[#0F3B33] text-[#FBF8F3] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Horizontal Progress Line */}
          <div className="mb-8 h-[1px] w-full bg-[#E6C98B]/20 overflow-hidden">
            <div
              style={{
                transform: `scaleX(${Math.max(0.12, galleryProgress)})`,
                transformOrigin: 'left',
              }}
              className="h-full w-full bg-[#E6C98B] transition-transform duration-150 ease-out"
            />
          </div>
        </div>

        {/* Interactive Horizontal Scrolling Showcase Track (pointer drag + touch snap + arrow controls) */}
        <div
          ref={galleryTrackRef}
          onScroll={handleGalleryScroll}
          onMouseDown={handleGalleryPointerDown}
          onMouseMove={handleGalleryPointerMove}
          onMouseUp={stopGalleryDrag}
          onMouseLeave={stopGalleryDrag}
          className="overflow-x-auto snap-x snap-mandatory no-scrollbar cursor-grab active:cursor-grabbing px-5 md:px-8 lg:px-12 pb-6"
        >
          <div className="flex items-end gap-5 lg:gap-8 w-max">
            {KITCHEN_GALLERY_PHOTOS.map((photo, idx) => {
              const sizeClass =
                photo.frameSize === 'panoramic'
                  ? 'w-[82vw] sm:w-[62vw] lg:w-[44vw] h-[44svh] sm:h-[48svh] lg:h-[52vh]'
                  : photo.frameSize === 'portrait'
                    ? 'w-[74vw] sm:w-[44vw] lg:w-[27vw] h-[48svh] sm:h-[52svh] lg:h-[58vh]'
                    : 'w-[78vw] sm:w-[50vw] lg:w-[34vw] h-[44svh] sm:h-[48svh] lg:h-[48vh]';

              return (
                <figure key={photo.id} className={`snap-start shrink-0 group flex flex-col ${sizeClass}`}>
                  <button
                    type="button"
                    onClick={() => setGalleryLightboxIdx(idx)}
                    aria-label={`Inspect ${photo.title} in fullscreen`}
                    className="relative flex-1 w-full overflow-hidden rounded-[4px] bg-[#0E0C0A] border border-[#E6C98B]/20 hover:border-[#E6C98B] text-left cursor-pointer transition-colors"
                  >
                    <SafeImage
                      src={photo.image}
                      alt={photo.imageAlt}
                      sizes="(max-width: 768px) 82vw, 42vw"
                      className="w-full h-full object-cover editorial-photo transition-transform duration-700 ease-out lg:group-hover:scale-[1.045]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute bottom-3 right-3 w-9 h-9 rounded-[3px] bg-[#0E0C0A]/80 text-[#E6C98B] flex items-center justify-center opacity-0 lg:group-hover:opacity-100 transition-opacity duration-200"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </button>

                  <figcaption className="mt-3 flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[11px] uppercase tracking-[0.16em] text-[#E6C98B] font-semibold truncate">
                        {photo.layout} · {photo.style}
                      </p>
                      <h3 className="font-display text-lg lg:text-xl font-medium text-[#FBF8F3] mt-0.5 truncate">
                        {photo.title}
                      </h3>
                    </div>
                    <span className="text-xs text-[#8A7F73] tabular-nums shrink-0 pt-1">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>

        {/* Editorial Asymmetric Architectural Trio Below Horizontal Strip */}
        <div className="max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12 mt-10 lg:mt-16 pt-10 lg:pt-14 border-t border-[#E6C98B]/15">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* Large Panoramic Plate */}
            {KITCHEN_GALLERY_PHOTOS[4] && (
              <button
                type="button"
                onClick={() => setGalleryLightboxIdx(4)}
                className="lg:col-span-7 group text-left bg-[#0E0C0A] border border-[#E6C98B]/20 hover:border-[#E6C98B] rounded-[4px] overflow-hidden flex flex-col justify-between cursor-pointer transition-colors"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <SafeImage
                    src={KITCHEN_GALLERY_PHOTOS[4].image}
                    alt={KITCHEN_GALLERY_PHOTOS[4].imageAlt}
                    sizes="(max-width: 1024px) 100vw, 56vw"
                    className="w-full h-full object-cover editorial-photo transition-transform duration-700 ease-out lg:group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-5 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#E6C98B] font-semibold">
                      {KITCHEN_GALLERY_PHOTOS[4].layout}
                    </p>
                    <h3 className="font-display text-xl font-semibold text-[#FBF8F3] mt-1">
                      {KITCHEN_GALLERY_PHOTOS[4].title}
                    </h3>
                    <p className="text-xs text-[#F1E8DA]/75 mt-1">
                      {KITCHEN_GALLERY_PHOTOS[4].caption}
                    </p>
                  </div>
                  <Maximize2 className="w-4 h-4 text-[#E6C98B] shrink-0" aria-hidden="true" />
                </div>
              </button>
            )}

            {/* Stacked Editorial Counterpart */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
              {[KITCHEN_GALLERY_PHOTOS[3], KITCHEN_GALLERY_PHOTOS[9]].map((photo, localIdx) => {
                if (!photo) return null;
                const realIdx = localIdx === 0 ? 3 : 9;
                return (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => setGalleryLightboxIdx(realIdx)}
                    className="group text-left bg-[#0E0C0A] border border-[#E6C98B]/20 hover:border-[#E6C98B] rounded-[4px] overflow-hidden grid grid-cols-12 items-stretch cursor-pointer transition-colors"
                  >
                    <div className="col-span-5 aspect-square lg:aspect-auto overflow-hidden">
                      <SafeImage
                        src={photo.image}
                        alt={photo.imageAlt}
                        sizes="(max-width: 1024px) 40vw, 18vw"
                        className="w-full h-full object-cover editorial-photo transition-transform duration-600 ease-out lg:group-hover:scale-[1.05]"
                      />
                    </div>
                    <div className="col-span-7 p-4 sm:p-5 flex flex-col justify-between gap-2">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.16em] text-[#E6C98B] font-semibold">
                          {photo.style}
                        </p>
                        <h3 className="font-display text-base sm:text-lg font-semibold text-[#FBF8F3] mt-1">
                          {photo.title}
                        </h3>
                      </div>
                      <p className="text-xs text-[#F1E8DA]/70 line-clamp-2">{photo.caption}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 9. PREMIUM FINAL CONSULTATION SECTION ("Your Dream Kitchen Starts Here.") */}
      <section
        id="kitchen-enquiry"
        aria-labelledby="kitchen-enquiry-heading"
        className="py-16 lg:py-28 bg-[#F1E8DA] text-[#0E0C0A]"
      >
        <div className="max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Left Architectural Split: Photographic Inspiration + Showroom Desk */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div>
                <span
                  aria-hidden="true"
                  className="type-section-num font-semibold text-stroke-teak opacity-70 block mb-3"
                >
                  07
                </span>
                <p className="type-eyebrow text-[#B8733B] font-semibold mb-2">
                  {KITCHEN_CONSULTATION.eyebrow}
                </p>
                <h2 id="kitchen-enquiry-heading" className="type-h2 font-semibold text-[#0E0C0A] mb-3">
                  {KITCHEN_CONSULTATION.headline}
                </h2>
                <p className="type-body text-[#0E0C0A]/80">
                  {KITCHEN_CONSULTATION.subheading}
                </p>
              </div>

              <div className="rounded-[4px] overflow-hidden border border-[#B8733B]/30 bg-[#1C1511] aspect-[16/10]">
                <SafeImage
                  src={KITCHEN_CONSULTATION.image}
                  alt={KITCHEN_CONSULTATION.imageAlt}
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="w-full h-full object-cover editorial-photo"
                />
              </div>

              <div className="bg-[#FBF8F3] border border-[#B8733B]/25 rounded-[4px] p-5 space-y-4 text-xs text-[#0E0C0A]/85">
                <p className="font-semibold text-[#0E0C0A] uppercase tracking-[0.14em]">
                  Master Gallery, Factory &amp; Direct Desk
                </p>

                <div className="space-y-3">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#B8733B] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="font-semibold text-[#0E0C0A] uppercase tracking-[0.12em] block">
                        {BUSINESS_INFO.masterGallery.label}
                      </span>
                      <p className="mt-0.5">{BUSINESS_INFO.masterGallery.address}</p>
                      <a
                        href={BUSINESS_INFO.masterGallery.mapDirectionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#0F3B33] hover:text-[#B8733B] mt-1 underline decoration-[#B8733B]/45 underline-offset-4"
                      >
                        <Navigation className="w-3 h-3 text-[#B8733B]" aria-hidden="true" />
                        <span>Get Directions</span>
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 pt-2.5 border-t border-[#B8733B]/15">
                    <Factory className="w-4 h-4 text-[#B8733B] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="font-semibold text-[#0E0C0A] uppercase tracking-[0.12em] block">
                        {BUSINESS_INFO.manufacturingFactory.label}
                      </span>
                      <p className="mt-0.5">{BUSINESS_INFO.manufacturingFactory.address}</p>
                      <a
                        href={BUSINESS_INFO.manufacturingFactory.mapDirectionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#0F3B33] hover:text-[#B8733B] mt-1 underline decoration-[#B8733B]/45 underline-offset-4"
                      >
                        <Navigation className="w-3 h-3 text-[#B8733B]" aria-hidden="true" />
                        <span>Get Directions</span>
                      </a>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#B8733B]/15 space-y-1.5">
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-[#B8733B] shrink-0" aria-hidden="true" />
                    <span className="text-[#8A7F73] uppercase tracking-[0.12em] text-[10px]">
                      Landline:
                    </span>
                    <a
                      href={BUSINESS_INFO.landline.href}
                      className="font-semibold text-[#0E0C0A] hover:text-[#B8733B] tabular-nums"
                    >
                      {BUSINESS_INFO.landline.display}
                    </a>
                  </div>
                  <div className="flex items-start gap-2">
                    <Phone className="w-3.5 h-3.5 text-[#B8733B] shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="flex flex-wrap gap-x-3 gap-y-1">
                      {BUSINESS_INFO.mobileNumbers.map((num) => (
                        <a
                          key={num.href}
                          href={num.href}
                          className="font-semibold text-[#0E0C0A] hover:text-[#B8733B] tabular-nums"
                        >
                          {num.display}
                        </a>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-[#B8733B] shrink-0" aria-hidden="true" />
                    <a
                      href={BUSINESS_INFO.emailHref}
                      className="font-semibold text-[#B8733B] hover:text-[#0E0C0A] break-all"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                  </div>
                  <p className="text-[11px] text-[#8A7F73] pt-0.5">{BUSINESS_INFO.hours}</p>
                </div>
              </div>
            </div>

            {/* Right Architectural Consultation Form (Functional Handlers Preserved) */}
            <div className="lg:col-span-7 bg-[#FBF8F3] border border-[#B8733B]/30 rounded-[4px] p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
              {submittedEnquiry ? (
                <div role="status" className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-[4px] bg-[#0F3B33] text-[#E6C98B] flex items-center justify-center shrink-0">
                      <Send className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-[#0E0C0A]">
                        Kitchen Specification Prepared
                      </h3>
                      <p className="text-sm text-[#0E0C0A]/80 mt-1 leading-relaxed">
                        Thank you, <span className="font-semibold">{submittedEnquiry.fullName}</span>. Send this formatted project brief directly to {BUSINESS_INFO.contactPerson} on WhatsApp for consultation scheduling.
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#F1E8DA]/65 border border-[#B8733B]/20 rounded-[4px] p-4 text-xs">
                    <div>
                      <dt className="text-[#8A7F73] uppercase tracking-[0.14em]">City</dt>
                      <dd className="font-semibold text-[#0E0C0A] mt-0.5">{submittedEnquiry.city}</dd>
                    </div>
                    <div>
                      <dt className="text-[#8A7F73] uppercase tracking-[0.14em]">Preferred Style</dt>
                      <dd className="font-semibold text-[#0E0C0A] mt-0.5">{submittedEnquiry.preferredStyle}</dd>
                    </div>
                    <div>
                      <dt className="text-[#8A7F73] uppercase tracking-[0.14em]">Layout</dt>
                      <dd className="font-semibold text-[#0E0C0A] mt-0.5">{submittedEnquiry.kitchenLayout}</dd>
                    </div>
                    <div>
                      <dt className="text-[#8A7F73] uppercase tracking-[0.14em]">Approximate Budget</dt>
                      <dd className="font-semibold text-[#0E0C0A] mt-0.5">{submittedEnquiry.budget}</dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-4">
                    <a
                      href={buildWhatsAppUrl(
                        `Hello ${BUSINESS_INFO.contactPerson}, Kitchen Consultation Enquiry:\nName: ${submittedEnquiry.fullName}\nPhone: ${submittedEnquiry.phone}${submittedEnquiry.email ? `\nEmail: ${submittedEnquiry.email}` : ''}\nCity: ${submittedEnquiry.city}\nStyle: ${submittedEnquiry.preferredStyle}\nLayout: ${submittedEnquiry.kitchenLayout}\nBudget: ${submittedEnquiry.budget}${submittedEnquiry.notes ? `\nNotes: ${submittedEnquiry.notes}` : ''}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[48px] inline-flex items-center gap-2.5 bg-[#0F3B33] hover:bg-[#1B5C4F] text-[#FBF8F3] text-xs uppercase tracking-[0.2em] font-semibold px-6 py-3.5 rounded-[4px] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-[#E6C98B]" aria-hidden="true" />
                      <span>Send via WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setSubmittedEnquiry(null)}
                      className="min-h-[44px] text-xs uppercase tracking-[0.2em] font-semibold text-[#B8733B] hover:text-[#0E0C0A] cursor-pointer px-2"
                    >
                      Submit Another Brief
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleEnquirySubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="kitchen-full-name"
                        className="block text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[#B8733B] mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="kitchen-full-name"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (formErrors.fullName) setFormErrors((p) => ({ ...p, fullName: undefined }));
                        }}
                        placeholder="Enter your full name"
                        aria-invalid={Boolean(formErrors.fullName)}
                        className="w-full min-h-[48px] px-4 rounded-[4px] bg-[#F1E8DA]/45 border border-[#B8733B]/30 text-sm text-[#0E0C0A] focus:outline-none focus:border-[#0F3B33]"
                      />
                      {formErrors.fullName && (
                        <p className="text-xs text-[#9E2A2B] mt-1 font-medium">{formErrors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="kitchen-phone"
                        className="block text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[#B8733B] mb-2"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="kitchen-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (formErrors.phone) setFormErrors((p) => ({ ...p, phone: undefined }));
                        }}
                        placeholder="10-digit mobile / WhatsApp"
                        aria-invalid={Boolean(formErrors.phone)}
                        className="w-full min-h-[48px] px-4 rounded-[4px] bg-[#F1E8DA]/45 border border-[#B8733B]/30 text-sm text-[#0E0C0A] tabular-nums focus:outline-none focus:border-[#0F3B33]"
                      />
                      {formErrors.phone && (
                        <p className="text-xs text-[#9E2A2B] mt-1 font-medium">{formErrors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="kitchen-email"
                        className="block text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[#B8733B] mb-2"
                      >
                        Email Address
                      </label>
                      <input
                        id="kitchen-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (formErrors.email) setFormErrors((p) => ({ ...p, email: undefined }));
                        }}
                        placeholder="you@example.com (optional)"
                        aria-invalid={Boolean(formErrors.email)}
                        className="w-full min-h-[48px] px-4 rounded-[4px] bg-[#F1E8DA]/45 border border-[#B8733B]/30 text-sm text-[#0E0C0A] focus:outline-none focus:border-[#0F3B33]"
                      />
                      {formErrors.email && (
                        <p className="text-xs text-[#9E2A2B] mt-1 font-medium">{formErrors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="kitchen-city"
                        className="block text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[#B8733B] mb-2"
                      >
                        City / Location *
                      </label>
                      <input
                        id="kitchen-city"
                        name="city"
                        type="text"
                        value={city}
                        onChange={(e) => {
                          setCity(e.target.value);
                          if (formErrors.city) setFormErrors((p) => ({ ...p, city: undefined }));
                        }}
                        placeholder="Mohali, Chandigarh, Yamuna Nagar..."
                        aria-invalid={Boolean(formErrors.city)}
                        className="w-full min-h-[48px] px-4 rounded-[4px] bg-[#F1E8DA]/45 border border-[#B8733B]/30 text-sm text-[#0E0C0A] focus:outline-none focus:border-[#0F3B33]"
                      />
                      {formErrors.city && (
                        <p className="text-xs text-[#9E2A2B] mt-1 font-medium">{formErrors.city}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    <div>
                      <label
                        htmlFor="kitchen-style-select"
                        className="block text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[#B8733B] mb-2"
                      >
                        Preferred Kitchen Style
                      </label>
                      <select
                        id="kitchen-style-select"
                        value={preferredStyle}
                        onChange={(e) => setPreferredStyle(e.target.value)}
                        className="w-full min-h-[48px] px-3 rounded-[4px] bg-[#F1E8DA]/45 border border-[#B8733B]/30 text-sm text-[#0E0C0A] focus:outline-none focus:border-[#0F3B33]"
                      >
                        {KITCHEN_STYLE_FORM_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="kitchen-layout-select"
                        className="block text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[#B8733B] mb-2"
                      >
                        Kitchen Layout
                      </label>
                      <select
                        id="kitchen-layout-select"
                        value={kitchenLayout}
                        onChange={(e) => setKitchenLayout(e.target.value)}
                        className="w-full min-h-[48px] px-3 rounded-[4px] bg-[#F1E8DA]/45 border border-[#B8733B]/30 text-sm text-[#0E0C0A] focus:outline-none focus:border-[#0F3B33]"
                      >
                        {KITCHEN_LAYOUT_FORM_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="kitchen-budget-select"
                        className="block text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[#B8733B] mb-2"
                      >
                        Approximate Budget
                      </label>
                      <select
                        id="kitchen-budget-select"
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        className="w-full min-h-[48px] px-3 rounded-[4px] bg-[#F1E8DA]/45 border border-[#B8733B]/30 text-sm text-[#0E0C0A] focus:outline-none focus:border-[#0F3B33]"
                      >
                        {KITCHEN_BUDGET_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="kitchen-notes"
                      className="block text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[#B8733B] mb-2"
                    >
                      Additional Requirements
                    </label>
                    <textarea
                      id="kitchen-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Mention preferred KKK cabinet shutter model, dimensions, finish colour, or hardware..."
                      className="w-full min-h-[104px] p-3.5 rounded-[4px] bg-[#F1E8DA]/45 border border-[#B8733B]/30 text-sm text-[#0E0C0A] focus:outline-none focus:border-[#0F3B33] resize-y"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="min-h-[50px] inline-flex items-center justify-center gap-3 bg-[#B8733B] hover:bg-[#0F3B33] text-[#FBF8F3] text-xs uppercase tracking-[0.2em] font-semibold px-7 py-3.5 rounded-[4px] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Send className="w-4 h-4 text-[#E6C98B]" aria-hidden="true" />
                      <span>Book a Design Consultation</span>
                    </button>

                    <p className="text-[11px] text-[#8A7F73]">
                      Prepares a formatted project summary for direct WhatsApp showroom consultation.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <div id="footer-visibility-sentinel" className="h-px w-full pointer-events-none" />

      {/* CABINET SHUTTER SPECIMEN ENLARGEMENT MODAL */}
      <AnimatePresence>
        {activeDoor && doorLightboxIdx !== null && (
          <motion.div
            key="door-lightbox-overlay"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeDoor.code} ${activeDoor.name}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setDoorLightboxIdx(null)}
            className="fixed inset-0 z-[1200] bg-[#0E0C0A]/94 flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.28, ease: EASE_LUXURY }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full bg-[#1C1511] border border-[#E6C98B]/35 rounded-[4px] overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setDoorLightboxIdx(null)}
                aria-label="Close cabinet shutter lightbox"
                className="absolute top-3 right-3 z-10 w-11 h-11 rounded-[4px] bg-[#0E0C0A]/85 border border-[#E6C98B]/40 text-[#FBF8F3] flex items-center justify-center cursor-pointer hover:bg-[#B8733B] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="bg-[#F7F4EC] p-6 sm:p-8 flex items-center justify-center max-h-[60svh]">
                <SafeImage
                  src={activeDoor.image}
                  alt={activeDoor.imageAlt}
                  loading="eager"
                  className="max-h-[50svh] w-auto object-contain"
                />
              </div>

              <div className="p-5 sm:p-6 border-t border-[#E6C98B]/20 flex flex-col gap-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-[#E6C98B] font-semibold tabular-nums">
                      {activeDoor.code} · {activeDoor.category}
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-[#FBF8F3] mt-1">
                      {activeDoor.name}
                    </h3>
                    <p className="text-sm text-[#F1E8DA]/80 mt-1">{activeDoor.finishNote}</p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      aria-label="Previous cabinet shutter"
                      onClick={() =>
                        setDoorLightboxIdx(
                          (doorLightboxIdx - 1 + filteredDoors.length) % filteredDoors.length
                        )
                      }
                      className="w-11 h-11 rounded-[4px] border border-[#E6C98B]/35 text-[#FBF8F3] hover:bg-[#0F3B33] flex items-center justify-center cursor-pointer transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next cabinet shutter"
                      onClick={() => setDoorLightboxIdx((doorLightboxIdx + 1) % filteredDoors.length)}
                      className="w-11 h-11 rounded-[4px] border border-[#E6C98B]/35 text-[#FBF8F3] hover:bg-[#0F3B33] flex items-center justify-center cursor-pointer transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const modelText = `${activeDoor.code} (${activeDoor.name} · ${activeDoor.category})`;
                      setDoorLightboxIdx(null);
                      prefillAndScrollToEnquiry({
                        note: `Requesting cabinet profile details & pricing for model ${modelText}.`,
                      });
                    }}
                    className="min-h-[44px] bg-[#B8733B] hover:bg-[#E6C98B] text-[#FBF8F3] hover:text-[#0E0C0A] text-xs uppercase tracking-[0.18em] font-semibold px-5 py-2.5 rounded-[4px] transition-colors cursor-pointer"
                  >
                    Enquire About {activeDoor.code}
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello ${BUSINESS_INFO.contactPerson}, I am interested in Kitchen Cabinet Shutter ${activeDoor.code} (${activeDoor.name} — ${activeDoor.category}). Please share options and pricing.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center gap-2 border border-[#E6C98B]/40 hover:border-[#E6C98B] text-[#FBF8F3] text-xs uppercase tracking-[0.16em] font-medium px-4 py-2.5 rounded-[4px] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#E6C98B]" aria-hidden="true" />
                    <span>WhatsApp Quote</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SIGNATURE KITCHEN GALLERY LIGHTBOX MODAL */}
      <AnimatePresence>
        {activeGalleryPhoto && galleryLightboxIdx !== null && (
          <motion.div
            key="gallery-lightbox-overlay"
            role="dialog"
            aria-modal="true"
            aria-label={activeGalleryPhoto.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setGalleryLightboxIdx(null)}
            className="fixed inset-0 z-[1200] bg-[#0E0C0A]/96 flex flex-col justify-between p-4 sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-6xl w-full mx-auto flex items-center justify-between gap-4"
            >
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#E6C98B] font-semibold">
                  {activeGalleryPhoto.layout} · {activeGalleryPhoto.style}
                </p>
                <h3 className="font-display text-xl sm:text-3xl font-medium text-[#FBF8F3] line-clamp-1">
                  {activeGalleryPhoto.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setGalleryLightboxIdx(null)}
                aria-label="Close kitchen gallery lightbox"
                className="w-11 h-11 rounded-[4px] border border-[#E6C98B]/40 text-[#FBF8F3] hover:bg-[#B8733B] flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <motion.div
              drag={prefersReducedMotion ? false : true}
              dragDirectionLock
              dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
              dragElastic={0.2}
              onDragEnd={handleGalleryLightboxDragEnd}
              onClick={(e) => e.stopPropagation()}
              className="relative flex-1 flex items-center justify-center my-4 overflow-hidden cursor-grab active:cursor-grabbing"
            >
              <SafeImage
                src={activeGalleryPhoto.image}
                alt={activeGalleryPhoto.imageAlt}
                loading="eager"
                className="max-h-[68svh] lg:max-h-[72vh] w-auto max-w-[92vw] object-contain rounded-[4px] editorial-photo select-none"
              />

              <button
                type="button"
                aria-label="Previous gallery photo"
                onClick={() =>
                  setGalleryLightboxIdx(
                    (galleryLightboxIdx - 1 + KITCHEN_GALLERY_PHOTOS.length) %
                      KITCHEN_GALLERY_PHOTOS.length
                  )
                }
                className="absolute left-1 sm:left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-[4px] bg-[#0E0C0A]/85 border border-[#E6C98B]/40 text-[#FBF8F3] hover:bg-[#0F3B33] flex items-center justify-center cursor-pointer transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                aria-label="Next gallery photo"
                onClick={() =>
                  setGalleryLightboxIdx((galleryLightboxIdx + 1) % KITCHEN_GALLERY_PHOTOS.length)
                }
                className="absolute right-1 sm:right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-[4px] bg-[#0E0C0A]/85 border border-[#E6C98B]/40 text-[#FBF8F3] hover:bg-[#0F3B33] flex items-center justify-center cursor-pointer transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </motion.div>

            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-6xl w-full mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[#E6C98B]/20 pt-4"
            >
              <p className="text-xs text-[#F1E8DA]/80">{activeGalleryPhoto.caption}</p>
              <button
                type="button"
                onClick={() => {
                  const title = activeGalleryPhoto.title;
                  const style = activeGalleryPhoto.style;
                  setGalleryLightboxIdx(null);
                  prefillAndScrollToEnquiry({
                    note: `Inspired by kitchen gallery scene: ${title} (${style}).`,
                  });
                }}
                className="w-full sm:w-auto min-h-[44px] bg-[#B8733B] hover:bg-[#E6C98B] text-[#FBF8F3] hover:text-[#0E0C0A] text-xs uppercase tracking-[0.2em] font-semibold px-6 py-2.5 rounded-[4px] transition-colors cursor-pointer whitespace-nowrap"
              >
                Plan Similar Kitchen
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
