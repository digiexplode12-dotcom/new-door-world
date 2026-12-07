import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { CategoryPageConfig } from '../data/categoriesData';
import { buildWhatsAppUrl, BUSINESS_INFO } from '../data/doorWorldData';
import { useMotionCapabilities } from '../hooks/useMotionCapabilities';
import { ContactSection } from './ContactSection';
import { DoorConfigurator } from './DoorConfigurator';
import { LazyVideoPlayer } from './LazyVideoPlayer';
import { LinkRollText, MagneticButton } from './MagneticButton';
import { SafeImage } from './SafeImage';

interface CategoryDetailPageProps {
  config: CategoryPageConfig;
  hasAnnouncement: boolean;
  onNavigate: (href: string) => void;
}

export function CategoryDetailPage({
  config,
  hasAnnouncement,
  onNavigate,
}: CategoryDetailPageProps) {
  const { prefersReducedMotion } = useMotionCapabilities();
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [enquiryLabel, setEnquiryLabel] = useState<string>(config.title);

  // Reset filter and preselected enquiry label when navigating between category routes
  useEffect(() => {
    setSelectedFilter('All');
    setLightboxIdx(null);
    setEnquiryLabel(config.title);
  }, [config.slug, config.title]);

  const filteredProducts = useMemo(() => {
    if (selectedFilter === 'All') return config.products;
    return config.products.filter((p) => p.subcategory === selectedFilter);
  }, [config.products, selectedFilter]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIdx(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % filteredProducts.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredProducts.length) % filteredProducts.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx, filteredProducts.length]);

  const handleEnquireProduct = (productLabel: string) => {
    setEnquiryLabel(productLabel);
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const topPadClass = hasAnnouncement
    ? 'pt-[96px] lg:pt-[152px]'
    : 'pt-[88px] lg:pt-[124px]';

  const activeLightboxProduct =
    lightboxIdx !== null ? filteredProducts[lightboxIdx] ?? null : null;

  const isDoorCategory = config.slug !== 'wardrobes' && config.slug !== 'modular-kitchens';

  return (
    <div className="bg-[#0E0C0A] text-[#FBF8F3]">
      {/* 1. CATEGORY INTRODUCTION HERO */}
      <section
        aria-labelledby="category-hero-heading"
        className={`relative overflow-hidden bg-[#0E0C0A] text-[#FBF8F3] pb-16 lg:pb-24 border-b border-[#E6C98B]/20 ${topPadClass}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_15%,rgba(15,59,51,0.42)_0%,rgba(14,12,10,0)_55%)]"
        />

        <div className="relative z-10 max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12">
          {/* Breadcrumb back to Categories Overview */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => onNavigate('/categories')}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#E6C98B] hover:text-[#FBF8F3] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>All 6 Product Categories</span>
            </button>

            <span className="text-[11px] uppercase tracking-[0.2em] text-[#8A7F73] tabular-nums">
              Category {config.numeral} / 06
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 flex flex-col justify-between gap-6"
            >
              <div>
                <p className="type-eyebrow text-[#E6C98B] font-semibold mb-3">
                  Category {config.numeral} · {config.tagline}
                </p>
                <h1
                  id="category-hero-heading"
                  className="type-hero font-semibold text-[#FBF8F3] mb-5"
                >
                  {config.title}
                </h1>
                <p className="type-body text-[#F1E8DA]/90 max-w-[56ch] mb-6">
                  {config.intro}
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-7">
                  {config.overviewHighlights.map((hl) => (
                    <li
                      key={hl}
                      className="flex items-start gap-2 bg-[#1C1511] border border-[#E6C98B]/20 rounded-[4px] p-3 text-xs text-[#F1E8DA]"
                    >
                      <Check className="w-4 h-4 text-[#E6C98B] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5">
                <MagneticButton
                  onClick={() => handleEnquireProduct(config.title)}
                  wrapperClassName="w-full sm:w-auto inline-block"
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 bg-[#B8733B] hover:bg-[#E6C98B] text-[#FBF8F3] hover:text-[#0E0C0A] text-xs uppercase tracking-[0.2em] font-semibold px-6 py-3.5 rounded-[4px] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <LinkRollText text="Enquire for Price" />
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </MagneticButton>

                <a
                  href={buildWhatsAppUrl(
                    `Hello ${BUSINESS_INFO.contactPerson}, I am interested in ${config.title} from DoorsWorld. Please share catalogue options and direct pricing.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 border border-[#E6C98B]/55 hover:border-[#E6C98B] bg-[#0F3B33]/75 hover:bg-[#0F3B33] text-[#FBF8F3] text-xs uppercase tracking-[0.2em] font-medium px-6 py-3.5 rounded-[4px] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#E6C98B]" aria-hidden="true" />
                  <span>WhatsApp Category Desk</span>
                </a>
              </div>
            </motion.div>

            {/* Paired Category Photography */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 grid grid-cols-12 gap-4 items-stretch"
            >
              <div className="col-span-7 rounded-[4px] overflow-hidden border border-[#E6C98B]/25 min-h-[260px] lg:min-h-[400px] bg-[#1C1511]">
                <SafeImage
                  src={config.heroImage}
                  alt={config.heroImageAlt}
                  loading="eager"
                  fetchPriority="high"
                  className="w-full h-full object-cover editorial-photo"
                />
              </div>
              <div className="col-span-5 flex flex-col gap-4">
                <div className="flex-1 rounded-[4px] overflow-hidden border border-[#E6C98B]/25 min-h-[160px] bg-[#1C1511]">
                  <SafeImage
                    src={config.secondaryImage}
                    alt={config.secondaryImageAlt}
                    loading="eager"
                    className="w-full h-full object-cover editorial-photo"
                  />
                </div>
                <div className="bg-[#0F3B33] border border-[#E6C98B]/25 rounded-[4px] p-4">
                  <p className="type-eyebrow text-[#E6C98B] mb-1">Pricing &amp; Supply</p>
                  <p className="font-display text-base font-semibold text-[#FBF8F3]">
                    Enquire for Price
                  </p>
                  <p className="text-[11px] text-[#F1E8DA]/80 mt-1">
                    Factory-direct retail &amp; bulk quotations on request.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. CATEGORY-SPECIFIC FILTERS & PRODUCT SHOWCASE */}
      <section
        aria-labelledby="category-catalogue-heading"
        className="py-16 lg:py-28 bg-[#FBF8F3] text-[#0E0C0A] border-b border-[#B8733B]/20"
      >
        <div className="max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 lg:mb-12">
            <div>
              <p className="type-eyebrow text-[#B8733B] font-semibold mb-2">
                {config.numeral} · Product Showcase &amp; Specifications
              </p>
              <h2
                id="category-catalogue-heading"
                className="type-h2 font-semibold text-[#0E0C0A]"
              >
                {config.title} Lineup
              </h2>
            </div>
            <p className="type-body text-[#8A7F73] max-w-[46ch]">
              Click any design to zoom and inspect architectural proportions, confirmed specifications, and WhatsApp pricing requests.
            </p>
          </div>

          {/* Interactive Category Filters */}
          <div
            role="tablist"
            aria-label={`${config.title} subcategory filters`}
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4 mb-10 border-b border-[#B8733B]/20"
          >
            {config.filters.map((filterName) => {
              const isSelected = selectedFilter === filterName;
              const count =
                filterName === 'All'
                  ? config.products.length
                  : config.products.filter((p) => p.subcategory === filterName).length;
              return (
                <button
                  key={filterName}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setSelectedFilter(filterName);
                    setLightboxIdx(null);
                  }}
                  className={`min-h-[44px] px-4 py-2 rounded-[4px] text-xs uppercase tracking-[0.14em] font-semibold whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2 transition-colors ${
                    isSelected
                      ? 'bg-[#0E0C0A] text-[#E6C98B]'
                      : 'bg-[#F1E8DA] text-[#0E0C0A] border border-[#B8733B]/25 hover:border-[#B8733B]'
                  }`}
                >
                  <span>{filterName}</span>
                  <span
                    className={`tabular-nums text-[10px] ${
                      isSelected ? 'text-[#E6C98B]' : 'text-[#B8733B]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
            {filteredProducts.map((product, idx) => (
              <article
                key={product.id}
                className="group bg-[#F1E8DA]/55 border border-[#B8733B]/25 hover:border-[#B8733B] rounded-[4px] overflow-hidden flex flex-col justify-between transition-all duration-300"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    aria-label={`Zoom image of ${product.title}`}
                    className="relative aspect-[4/5] w-full overflow-hidden bg-[#1C1511] block cursor-pointer"
                  >
                    <SafeImage
                      src={product.image}
                      alt={product.imageAlt}
                      loading="lazy"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="w-full h-full object-cover editorial-photo transition-transform duration-700 lg:group-hover:scale-[1.04]"
                    />
                    <span className="absolute top-3 left-3 bg-[#0E0C0A]/85 border border-[#E6C98B]/40 text-[#E6C98B] text-[10px] uppercase tracking-[0.18em] font-semibold px-2.5 py-1 rounded-[3px] tabular-nums">
                      {product.code}
                    </span>
                    <span className="absolute bottom-3 right-3 w-10 h-10 rounded-[4px] bg-[#0E0C0A]/85 border border-[#E6C98B]/40 text-[#E6C98B] flex items-center justify-center opacity-90 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </button>

                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[11px] uppercase tracking-[0.16em] text-[#B8733B] font-semibold truncate">
                        {product.subcategory}
                      </span>
                      <span className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[#0F3B33] shrink-0">
                        {product.priceLabel}
                      </span>
                    </div>

                    <h3 className="type-h3 font-semibold text-[#0E0C0A] mb-1.5">
                      {product.title}
                    </h3>
                    <p className="text-xs font-medium text-[#8A7F73] mb-3">
                      {product.finishNote}
                    </p>
                    <p className="text-sm text-[#0E0C0A]/80 leading-relaxed mb-4">
                      {product.description}
                    </p>

                    {/* Confirmed Product Specifications */}
                    <dl className="border-t border-[#B8733B]/20 pt-3 space-y-1.5 text-xs">
                      {product.specs.map((spec) => (
                        <div key={spec.label} className="flex justify-between gap-3">
                          <dt className="text-[#8A7F73]">{spec.label}</dt>
                          <dd className="text-[#0E0C0A] font-medium text-right">{spec.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>

                {/* Product Enquiry + WhatsApp Integration */}
                <div className="px-6 pb-6 pt-3 border-t border-[#B8733B]/15 grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleEnquireProduct(`${config.title} — ${product.title}`)}
                    className="min-h-[44px] bg-[#B8733B] hover:bg-[#0E0C0A] text-[#FBF8F3] text-[11px] uppercase tracking-[0.16em] font-semibold px-3 py-2.5 rounded-[4px] transition-colors cursor-pointer"
                  >
                    Enquire Now
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello ${BUSINESS_INFO.contactPerson}, I would like pricing and specs for ${product.code} — ${product.title} (${config.title}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center justify-center gap-1.5 bg-[#0F3B33] hover:bg-[#1B5C4F] text-[#FBF8F3] text-[11px] uppercase tracking-[0.16em] font-semibold px-3 py-2.5 rounded-[4px] transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#E6C98B]" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. MANUFACTURING & PRODUCT DEMONSTRATION VIDEO (LAZY LOADED) */}
      <section
        aria-labelledby="category-video-heading"
        className="py-16 lg:py-24 bg-[#1C1511] text-[#FBF8F3] border-b border-[#E6C98B]/20"
      >
        <div className="max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-4">
              <p className="type-eyebrow text-[#E6C98B] font-semibold">
                Manufacturing Craft · Video Preview
              </p>
              <h2
                id="category-video-heading"
                className="type-h2 font-semibold text-[#FBF8F3]"
              >
                {config.video.title}
              </h2>
              <p className="type-body text-[#F1E8DA]/85">
                {config.video.description}
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('/gallery?tab=manufacturing-videos')}
                  className="min-h-[44px] inline-flex items-center gap-2 border border-[#E6C98B]/50 hover:border-[#E6C98B] text-[#E6C98B] hover:text-[#FBF8F3] text-xs uppercase tracking-[0.18em] font-semibold px-5 py-2.5 rounded-[4px] transition-colors cursor-pointer"
                >
                  <span>Full Factory Tour in Gallery</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <LazyVideoPlayer
                title={config.video.title}
                eyebrow={config.video.eyebrow}
                description={config.video.description}
                durationLabel={config.video.durationLabel}
                poster={config.video.poster}
                posterAlt={config.video.posterAlt}
                videoSrc={config.video.videoSrc}
                highlights={config.video.highlights}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. OPTIONAL INTERACTIVE DOOR STUDIO FOR DOOR CATEGORIES */}
      {isDoorCategory && <DoorConfigurator />}

      {/* 5. INLINE ENQUIRY SECTION */}
      <ContactSection preselectedDoorType={enquiryLabel} />
      <div id="footer-visibility-sentinel" className="h-px w-full pointer-events-none" />

      {/* PRODUCT IMAGE ZOOM LIGHTBOX MODAL */}
      {activeLightboxProduct && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxProduct.title}
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-[1200] bg-[#0E0C0A]/94 flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-[#1C1511] border border-[#E6C98B]/35 rounded-[4px] overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close product zoom"
              className="absolute top-3 right-3 z-20 w-11 h-11 rounded-[4px] bg-[#0E0C0A]/85 border border-[#E6C98B]/40 text-[#FBF8F3] flex items-center justify-center cursor-pointer hover:bg-[#B8733B] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative bg-[#0E0C0A] flex items-center justify-center max-h-[64svh]">
              <SafeImage
                src={activeLightboxProduct.image}
                alt={activeLightboxProduct.imageAlt}
                loading="eager"
                className="max-h-[64svh] w-auto object-contain mx-auto"
              />

              {filteredProducts.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous product"
                    onClick={() =>
                      setLightboxIdx(
                        (lightboxIdx - 1 + filteredProducts.length) % filteredProducts.length
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-[4px] bg-[#0E0C0A]/85 border border-[#E6C98B]/40 text-[#FBF8F3] hover:bg-[#0F3B33] flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next product"
                    onClick={() =>
                      setLightboxIdx((lightboxIdx + 1) % filteredProducts.length)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-[4px] bg-[#0E0C0A]/85 border border-[#E6C98B]/40 text-[#FBF8F3] hover:bg-[#0F3B33] flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 sm:p-6 border-t border-[#E6C98B]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-[#E6C98B] font-semibold tabular-nums">
                  {activeLightboxProduct.code} · {activeLightboxProduct.subcategory} ·{' '}
                  {activeLightboxProduct.priceLabel}
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#FBF8F3] mt-1">
                  {activeLightboxProduct.title}
                </h3>
                <p className="text-xs text-[#F1E8DA]/80 mt-1">
                  {activeLightboxProduct.finishNote}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="min-h-[44px] inline-flex items-center gap-2 border border-[#E6C98B]/45 text-[#FBF8F3] text-xs uppercase tracking-[0.16em] font-medium px-4 py-2.5 rounded-[4px]"
                >
                  <Phone className="w-3.5 h-3.5 text-[#E6C98B]" aria-hidden="true" />
                  <span>Call Desk</span>
                </a>
                <a
                  href={buildWhatsAppUrl(
                    `Hello ${BUSINESS_INFO.contactPerson}, please share pricing & sizing details for ${activeLightboxProduct.code} — ${activeLightboxProduct.title}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-2 bg-[#B8733B] hover:bg-[#E6C98B] text-[#FBF8F3] hover:text-[#0E0C0A] text-xs uppercase tracking-[0.16em] font-semibold px-4 py-2.5 rounded-[4px] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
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
