import { useCallback, useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowDownRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  MessageCircle,
  X,
} from 'lucide-react';
import {
  ARCHITECTURAL_DOOR_ITEMS,
  ArchitecturalDoorProduct,
  buildWhatsAppUrl,
  BUSINESS_INFO,
  DOOR_CATALOGUE_CATEGORIES,
  DoorCatalogueCategory,
} from '../data/doorWorldData';
import { useMotionCapabilities } from '../hooks/useMotionCapabilities';
import { ContactSection } from '../components/ContactSection';
import { DoorConfigurator } from '../components/DoorConfigurator';
import { DoorPanelCollections } from '../components/DoorPanelCollections';
import { HorizontalGallery } from '../components/HorizontalGallery';
import { LinkRollText, MagneticButton } from '../components/MagneticButton';
import { SafeImage } from '../components/SafeImage';

interface DoorsPageProps {
  hasAnnouncement: boolean;
}

export function DoorsPage({ hasAnnouncement }: DoorsPageProps) {
  const { prefersReducedMotion } = useMotionCapabilities();
  const [activeCategory, setActiveCategory] = useState<DoorCatalogueCategory>('All');
  const [selectedDoorType, setSelectedDoorType] = useState<string>('');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filteredDoors = useMemo(() => {
    if (activeCategory === 'All') return ARCHITECTURAL_DOOR_ITEMS;
    return ARCHITECTURAL_DOOR_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const activeDoor: ArchitecturalDoorProduct | null =
    lightboxIdx !== null ? filteredDoors[lightboxIdx] ?? null : null;

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIdx(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % filteredDoors.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredDoors.length) % filteredDoors.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx, filteredDoors.length]);

  const scrollToElement = useCallback((selector: string) => {
    const target = document.querySelector(selector);
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleEnquireDoor = useCallback(
    (categoryOrLabel: string) => {
      setSelectedDoorType(categoryOrLabel);
      scrollToElement('#contact');
    },
    [scrollToElement]
  );

  const topPadClass = hasAnnouncement
    ? 'pt-[96px] lg:pt-[148px]'
    : 'pt-[88px] lg:pt-[120px]';

  return (
    <div className="bg-[#0E0C0A] text-[#FBF8F3]">
      {/* 1. DOORS HERO */}
      <section
        aria-labelledby="doors-hero-heading"
        className={`relative overflow-hidden bg-[#0E0C0A] text-[#FBF8F3] pb-16 lg:pb-24 border-b border-[#E6C98B]/15 ${topPadClass}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(15,59,51,0.42)_0%,rgba(14,12,10,0)_55%)]"
        />

        <div className="relative z-10 max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 flex flex-col justify-between py-2"
            >
              <div>
                <p className="type-eyebrow text-[#E6C98B] font-semibold mb-4">
                  DoorsWorld Doors · Architectural Doors &amp; Chaukhats · Mohali &amp; Yamuna Nagar
                </p>
                <h1
                  id="doors-hero-heading"
                  className="type-hero font-semibold text-[#FBF8F3] mb-6"
                >
                  Architectural Doors.{' '}
                  <span className="italic font-medium text-[#E6C98B] block sm:inline">
                    Built to Last.
                  </span>
                </h1>
                <p className="type-body text-[#F1E8DA]/90 mb-8 max-w-[54ch]">
                  Explore solid wood panel doors, designer metallic-accent doors, main entrances, laminated flush doors, acoustic upholstered doors, seasoned chaukhats, and solid brass hardware—supplied direct at wholesale rates.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5 pt-2">
                <MagneticButton
                  onClick={() => scrollToElement('#doors-catalogue')}
                  wrapperClassName="w-full sm:w-auto inline-block"
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 bg-[#B8733B] hover:bg-[#E6C98B] text-[#FBF8F3] hover:text-[#0E0C0A] text-xs uppercase tracking-[0.2em] font-semibold px-6 py-3.5 rounded-[4px] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <LinkRollText text="Explore Door Catalogue" />
                  <ArrowDownRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </MagneticButton>

                <MagneticButton
                  onClick={() => scrollToElement('#contact')}
                  wrapperClassName="w-full sm:w-auto inline-block"
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 border border-[#E6C98B]/55 hover:border-[#E6C98B] bg-[#0F3B33]/70 hover:bg-[#0F3B33] text-[#FBF8F3] text-xs uppercase tracking-[0.2em] font-medium px-6 py-3.5 rounded-[4px] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <LinkRollText text="Request Door Estimate" />
                </MagneticButton>
              </div>
            </motion.div>

            {/* Right Asymmetric Original Doors Preview Split */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 grid grid-cols-12 gap-4 items-stretch"
            >
              <div className="col-span-7 rounded-[4px] overflow-hidden border border-[#E6C98B]/20 min-h-[260px] lg:min-h-[420px]">
                <SafeImage
                  src="/images/doors/14-wood-grid-entrance-door.webp"
                  alt="DoorsWorld signature solid wood grid main entrance door"
                  loading="eager"
                  fetchPriority="high"
                  className="w-full h-full object-cover editorial-photo"
                />
              </div>
              <div className="col-span-5 flex flex-col gap-4">
                <div className="flex-1 rounded-[4px] overflow-hidden border border-[#E6C98B]/20 min-h-[160px]">
                  <SafeImage
                    src="/images/doors/13-bronze-grid-door.webp"
                    alt="DoorsWorld designer bronze grid interior door"
                    loading="eager"
                    className="w-full h-full object-cover editorial-photo"
                  />
                </div>
                <div className="bg-[#0F3B33] border border-[#E6C98B]/25 rounded-[4px] p-4">
                  <p className="type-eyebrow text-[#E6C98B] mb-1">Showroom Stock</p>
                  <p className="font-display text-lg font-semibold text-[#FBF8F3] leading-snug">
                    9 Door &amp; Hardware Categories
                  </p>
                  <p className="text-xs text-[#F1E8DA]/80 mt-1 tabular-nums">
                    Wholesale &amp; Retail · {BUSINESS_INFO.phoneDisplay}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. PRESERVED SIX TIMBER COLLECTIONS ANIMATED SHOWCASE */}
      <DoorPanelCollections onEnquireCategory={handleEnquireDoor} />

      {/* 3. FILTERABLE ARCHITECTURAL DOOR CATALOGUE (9 CATEGORIES) */}
      <section
        id="doors-catalogue"
        aria-labelledby="doors-catalogue-heading"
        className="py-16 lg:py-28 bg-[#1C1511] text-[#FBF8F3] border-t border-b border-[#E6C98B]/20"
      >
        <div className="max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-end mb-8 lg:mb-10">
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
                  Architectural Doors, Frames &amp; Brass Hardware
                </p>
                <h2 id="doors-catalogue-heading" className="type-h2 font-semibold text-[#FBF8F3]">
                  Door Product Catalogue
                </h2>
              </div>
              <p className="type-body text-[#F1E8DA]/80 max-w-[46ch]">
                Filter across panel, designer, main entrance, modern interior, laminated, decorative, upholstered doors, frames, and brass accessories.
              </p>
            </div>
          </div>

          {/* Interactive Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Door Category Filters"
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-8 border-b border-[#E6C98B]/15"
          >
            {DOOR_CATALOGUE_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              const count =
                category === 'All'
                  ? ARCHITECTURAL_DOOR_ITEMS.length
                  : ARCHITECTURAL_DOOR_ITEMS.filter((d) => d.category === category).length;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveCategory(category);
                    setLightboxIdx(null);
                  }}
                  className={`min-h-[44px] px-4 py-2 rounded-[4px] text-xs uppercase tracking-[0.15em] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2 ${
                    isSelected
                      ? 'bg-[#E6C98B] text-[#0E0C0A]'
                      : 'bg-[#0E0C0A]/65 text-[#F1E8DA] border border-[#E6C98B]/20 hover:border-[#E6C98B]/60'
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

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredDoors.map((item, idx) => (
              <article
                key={item.id}
                className="group bg-[#0E0C0A] border border-[#E6C98B]/20 hover:border-[#E6C98B]/65 rounded-[4px] overflow-hidden flex flex-col justify-between transition-colors"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    aria-label={`Inspect ${item.title}`}
                    className="relative w-full aspect-[3/4] overflow-hidden bg-[#1C1511] block cursor-pointer"
                  >
                    <SafeImage
                      src={item.image}
                      alt={item.imageAlt}
                      className="w-full h-full object-cover editorial-photo transition-transform duration-500 lg:group-hover:scale-[1.04]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute bottom-3 right-3 w-8 h-8 rounded-[3px] bg-[#0E0C0A]/80 text-[#E6C98B] flex items-center justify-center opacity-0 lg:group-hover:opacity-100 transition-opacity"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </button>

                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.16em] text-[#E6C98B] font-semibold mb-1.5">
                      <span className="truncate">{item.category}</span>
                      <span className="tabular-nums text-[#8A7F73] shrink-0">{item.code}</span>
                    </div>
                    <h3 className="type-h3 font-semibold text-[#FBF8F3] mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-xs font-medium text-[#B8733B] mb-2.5">{item.finishNote}</p>
                    <p className="text-sm text-[#F1E8DA]/80 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleEnquireDoor(item.category)}
                    className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 bg-[#B8733B] hover:bg-[#E6C98B] text-[#FBF8F3] hover:text-[#0E0C0A] text-xs uppercase tracking-[0.18em] font-semibold px-4 py-2.5 rounded-[4px] transition-colors cursor-pointer"
                  >
                    <span>Enquire</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    className="min-h-[44px] px-3.5 border border-[#E6C98B]/30 hover:border-[#E6C98B] text-[#E6C98B] text-xs uppercase tracking-[0.16em] font-medium rounded-[4px] transition-colors cursor-pointer"
                  >
                    Zoom
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. DOOR FINISH & STYLE STUDIO */}
      <DoorConfigurator />

      {/* 5. HORIZONTAL ARCHITECTURAL DOOR GALLERY */}
      <HorizontalGallery onEnquireDesign={handleEnquireDoor} />

      {/* 6. WHOLESALE & SHOWROOM ENQUIRY FORM */}
      <ContactSection preselectedDoorType={selectedDoorType} />

      <div id="footer-visibility-sentinel" className="h-px w-full pointer-events-none" />

      {/* FULLSCREEN DOOR IMAGE LIGHTBOX */}
      {activeDoor && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeDoor.title}
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-[1200] bg-[#0E0C0A]/94 flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl w-full bg-[#1C1511] border border-[#E6C98B]/35 rounded-[4px] overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close door preview"
              className="absolute top-3 right-3 z-10 w-11 h-11 rounded-[4px] bg-[#0E0C0A]/85 border border-[#E6C98B]/40 text-[#FBF8F3] flex items-center justify-center cursor-pointer hover:bg-[#B8733B] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="bg-[#0E0C0A] max-h-[65svh] flex items-center justify-center p-4">
              <SafeImage
                src={activeDoor.image}
                alt={activeDoor.imageAlt}
                className="max-h-[58svh] w-auto object-contain"
              />
            </div>

            <div className="p-5 sm:p-6 border-t border-[#E6C98B]/20 flex flex-col gap-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#E6C98B] font-semibold tabular-nums">
                    {activeDoor.code} · {activeDoor.category}
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-[#FBF8F3] mt-1">
                    {activeDoor.title}
                  </h3>
                  <p className="text-sm text-[#F1E8DA]/80 mt-1">{activeDoor.finishNote}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    aria-label="Previous door"
                    onClick={() =>
                      setLightboxIdx((lightboxIdx - 1 + filteredDoors.length) % filteredDoors.length)
                    }
                    className="w-11 h-11 rounded-[4px] border border-[#E6C98B]/35 text-[#FBF8F3] hover:bg-[#0F3B33] flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next door"
                    onClick={() => setLightboxIdx((lightboxIdx + 1) % filteredDoors.length)}
                    className="w-11 h-11 rounded-[4px] border border-[#E6C98B]/35 text-[#FBF8F3] hover:bg-[#0F3B33] flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const cat = activeDoor.category;
                    setLightboxIdx(null);
                    handleEnquireDoor(cat);
                  }}
                  className="min-h-[44px] bg-[#B8733B] hover:bg-[#E6C98B] text-[#FBF8F3] hover:text-[#0E0C0A] text-xs uppercase tracking-[0.18em] font-semibold px-5 py-2.5 rounded-[4px] transition-colors cursor-pointer"
                >
                  Enquire About {activeDoor.code}
                </button>
                <a
                  href={buildWhatsAppUrl(
                    `Hello ${BUSINESS_INFO.contactPerson}, I am interested in ${activeDoor.title} (${activeDoor.code} — ${activeDoor.category}) on Door World. Please share sizes and rates.`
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
          </div>
        </div>
      )}
    </div>
  );
}
