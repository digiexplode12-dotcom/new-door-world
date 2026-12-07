import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Compass,
  Factory,
  Layers,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';
import { buildWhatsAppUrl, BUSINESS_INFO } from '../data/doorWorldData';
import { useMotionCapabilities } from '../hooks/useMotionCapabilities';
import { LinkRollText, MagneticButton } from '../components/MagneticButton';
import { SafeImage } from '../components/SafeImage';

interface AboutUsPageProps {
  onNavigate: (href: string) => void;
  hasAnnouncement: boolean;
}

const WHY_CHOOSE_ITEMS = [
  {
    numeral: '01',
    title: 'Craftsmanship & Quality',
    description:
      'Every teakwood door shutter, 50mm frame, modular kitchen front, and wardrobe elevation is checked for timber seasoning, structural stability, and lasting daily performance.',
    Icon: Check,
  },
  {
    numeral: '02',
    title: 'Manufacturing Capabilities',
    description:
      'Our Yamuna Nagar factory combines kiln-seasoned timber milling, CNC relief carving, veneer & hot-press laminating, dust-free PU paint booths, and modular cabinetry lines.',
    Icon: Factory,
  },
  {
    numeral: '03',
    title: 'Showroom Experience',
    description:
      'Visit our Sector 82, JLPL, Mohali Master Gallery to compare physical KKK shutters, sunburst veneer samples, fluted panels, and architectural brass hardware firsthand.',
    Icon: Sparkles,
  },
  {
    numeral: '04',
    title: 'B2B & Retail Services',
    description:
      'Tailored guidance and reliable supply schedules serving individual homeowners, interior designers, architects, contractors, and PAN India channel dealers.',
    Icon: Compass,
  },
  {
    numeral: '05',
    title: 'Factory-Direct Solutions',
    description:
      'From Yamuna Nagar production straight to residences and builder sites—delivering custom sizing, coordinated interior finishes, and transparent factory-direct quotes.',
    Icon: Layers,
  },
] as const;

const SHOWROOM_GALLERY = [
  {
    id: 'showroom-wall',
    title: 'Cabinet Door Sample Wall',
    caption: 'Raised, shaker, and beaded cabinet fronts displayed across stained hardwood and painted finishes.',
    src: '/images/kitchens/showroom-cabinet-wall.webp',
    alt: 'Wall of timber and painted kitchen cabinet door samples illuminated by track lighting',
  },
  {
    id: 'hardware-board',
    title: 'Architectural Pulls & Knobs Desk',
    caption: 'Coordinated bar pulls, recessed profiles, and knobs in matte black, brushed satin, and bronze tones.',
    src: '/images/kitchens/hardware-modern-board.webp',
    alt: 'Architectural kitchen cabinet handle and knob specimen board showing clean numbered profiles',
  },
  {
    id: 'teak-entrances',
    title: 'Full-Height Wooden Doors',
    caption: 'Solid wooden entrance shutters, geometric fluted panels, and metallic-inlay room doors.',
    src: '/images/doors/40-wood-grid-modern-door.webp',
    alt: 'Modern solid wooden door installation in architectural corridor',
  },
  {
    id: 'timber-frames',
    title: 'Seasoned Door Frames (Chaukhats)',
    caption: 'Precision-planed teak and hardwood frames stocked ready to pair with custom shutter sizes.',
    src: '/src/assets/images/door_frames_chaukhat_1795423050222.jpg',
    alt: 'Seasoned hardwood door frames arranged cleanly inside the DoorsWorld showroom',
  },
] as const;

export function AboutUsPage({ onNavigate, hasAnnouncement }: AboutUsPageProps) {
  const { prefersReducedMotion } = useMotionCapabilities();
  const [lightboxImage, setLightboxImage] = useState<(typeof SHOWROOM_GALLERY)[number] | null>(null);

  useEffect(() => {
    if (!lightboxImage) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxImage(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxImage]);

  const topPadClass = hasAnnouncement
    ? 'pt-[96px] lg:pt-[156px]'
    : 'pt-[88px] lg:pt-[128px]';

  const whatsappAboutUrl = buildWhatsAppUrl(
    `Hello ${BUSINESS_INFO.contactPerson}, I explored DoorsWorld's About Us page and would like to schedule a visit to the Master Gallery in Mohali for wooden doors and kitchen designs.`
  );

  return (
    <div className="bg-[#0E0C0A] text-[#FBF8F3]">
      {/* 1. ABOUT HERO */}
      <section
        aria-labelledby="about-hero-heading"
        className={`relative overflow-hidden bg-[#0E0C0A] text-[#FBF8F3] pb-16 lg:pb-24 border-b border-[#E6C98B]/15 ${topPadClass}`}
      >
        {/* Subtle emerald & gold ambient gradient — non-intrusive, crisp contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_15%,rgba(15,59,51,0.45)_0%,rgba(14,12,10,0)_55%)]"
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
                  About DoorsWorld · Mohali &amp; Yamuna Nagar
                </p>
                <h1
                  id="about-hero-heading"
                  className="type-hero font-semibold text-[#FBF8F3] mb-6"
                >
                  Crafting Spaces.{' '}
                  <span className="italic font-medium text-[#E6C98B] block sm:inline">
                    Defining Elegance.
                  </span>
                </h1>
                <p className="type-body text-[#F1E8DA]/90 mb-8 max-w-[54ch]">
                  DoorsWorld is an integrated manufacturer of architectural wooden doors, modular kitchens, and custom wardrobes—pairing in-house production at our Yamuna Nagar factory with hands-on consultation at our Mohali Master Gallery for homeowners, architects, and B2B partners.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5 pt-2">
                <MagneticButton
                  onClick={() => onNavigate('/categories')}
                  wrapperClassName="w-full sm:w-auto inline-block"
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 bg-[#B8733B] hover:bg-[#E6C98B] text-[#FBF8F3] hover:text-[#0E0C0A] text-xs uppercase tracking-[0.2em] font-semibold px-6 py-3.5 rounded-[4px] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <LinkRollText text="Explore All 6 Categories" />
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </MagneticButton>

                <MagneticButton
                  onClick={() => onNavigate('/gallery')}
                  wrapperClassName="w-full sm:w-auto inline-block"
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 border border-[#E6C98B]/55 hover:border-[#E6C98B] bg-[#0F3B33]/60 hover:bg-[#0F3B33] text-[#FBF8F3] text-xs uppercase tracking-[0.2em] font-medium px-6 py-3.5 rounded-[4px] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <LinkRollText text="Factory & Showroom Gallery" />
                </MagneticButton>
              </div>
            </motion.div>

            {/* Right Asymmetric Split Visual */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 grid grid-cols-12 gap-4 items-stretch"
            >
              <div className="col-span-7 rounded-[4px] overflow-hidden border border-[#E6C98B]/20 min-h-[260px] lg:min-h-[420px]">
                <SafeImage
                  src="/images/doors/14-wood-grid-entrance-door.webp"
                  alt="DoorsWorld solid timber architectural main door in modern residence"
                  loading="eager"
                  fetchPriority="high"
                  className="w-full h-full object-cover editorial-photo"
                />
              </div>
              <div className="col-span-5 flex flex-col gap-4">
                <div className="flex-1 rounded-[4px] overflow-hidden border border-[#E6C98B]/20 min-h-[160px]">
                  <SafeImage
                    src="/images/kitchens/hero-sage-island.webp"
                    alt="European-style sage kitchen island with brass hardware"
                    loading="eager"
                    className="w-full h-full object-cover editorial-photo"
                  />
                </div>
                <div className="bg-[#0F3B33] border border-[#E6C98B]/25 rounded-[4px] p-4">
                  <p className="type-eyebrow text-[#E6C98B] mb-1">Showroom Desk</p>
                  <p className="font-display text-lg font-semibold text-[#FBF8F3] leading-snug">
                    Doors, Frames &amp; Modular Kitchens
                  </p>
                  <p className="text-xs text-[#F1E8DA]/80 mt-1 tabular-nums">
                    {BUSINESS_INFO.shortLocation}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. OUR STORY */}
      <section
        aria-labelledby="our-story-heading"
        className="py-16 lg:py-28 bg-[#FBF8F3] text-[#0E0C0A] border-b border-[#B8733B]/20"
      >
        <div className="max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
            <div className="lg:col-span-4">
              <p className="type-eyebrow text-[#B8733B] font-semibold mb-3">
                01 · Company Profile
              </p>
              <h2 id="our-story-heading" className="type-h2 font-semibold text-[#0E0C0A]">
                Manufacturing Craft &amp; Showroom Precision
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-6">
              <p className="type-statement font-medium text-[#0E0C0A]">
                From raw seasoned timber to refined cabinetry—DoorsWorld unifies architectural doors, modular kitchens, and custom wardrobes under direct factory accountability.
              </p>

              <div className="h-px w-full bg-[#B8733B]/25" aria-hidden="true" />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-[#0E0C0A]/85">
                <p className="type-body">
                  Operating our Master Gallery at {BUSINESS_INFO.masterGallery.address} alongside our dedicated Manufacturing Factory at {BUSINESS_INFO.manufacturingFactory.address}, we bring factory-direct solutions to homeowners, interior architects, residential builders, and channel dealers.
                </p>
                <p className="type-body">
                  Whether crafting a 50mm teakwood-framed sunburst veneer entrance, multi-coat PU fluted interior doors, European modular kitchens, or floor-to-ceiling wardrobes, clients experience full-size materials firsthand at our showroom before production begins.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR EXPERTISE (DOORS & KITCHENS) */}
      <section
        aria-labelledby="our-expertise-heading"
        className="py-16 lg:py-28 bg-[#0F3B33] text-[#FBF8F3] border-b border-[#E6C98B]/20"
      >
        <div className="max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 lg:mb-14">
            <div className="lg:col-span-10 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div>
                <p className="type-eyebrow text-[#E6C98B] font-semibold mb-3">
                  02 · Manufacturing Capabilities
                </p>
                <h2 id="our-expertise-heading" className="type-h2 font-semibold text-[#FBF8F3]">
                  Doors, Kitchens &amp; Wardrobes
                </h2>
              </div>
              <p className="type-body text-[#F1E8DA]/85 max-w-[46ch]">
                Integrated factory production delivering cohesive timber tones and finishes across every entrance, kitchen, and wardrobe.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
            {/* Expertise Pillar 1: Architectural Doors */}
            <article className="bg-[#0E0C0A]/45 border border-[#E6C98B]/25 rounded-[4px] overflow-hidden flex flex-col">
              <div className="aspect-[16/10] overflow-hidden">
                <SafeImage
                  src="/images/doors/08-charcoal-wood-panel-door.webp"
                  alt="DoorsWorld solid wood panel door and frame installation"
                  className="w-full h-full object-cover editorial-photo"
                />
              </div>
              <div className="p-6 lg:p-8 flex-1 flex flex-col justify-between gap-6">
                <div>
                  <p className="type-eyebrow text-[#E6C98B] mb-2">
                    Main Teakwood · PU · Veneer · Laminate
                  </p>
                  <h3 className="type-h3 font-semibold text-[#FBF8F3] mb-3">
                    Architectural Doors &amp; Frames
                  </h3>
                  <p className="type-body text-[#F1E8DA]/85">
                    Four dedicated door divisions: Main Teakwood Doors, PU Paint Doors, Veneer Doors (including 50mm teakwood frames and sunburst designer veneers), and Laminate Doors, supported by custom chaukhats and solid brass hardware.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('/categories')}
                    className="min-h-[44px] inline-flex items-center gap-2 bg-[#B8733B] hover:bg-[#E6C98B] text-[#FBF8F3] hover:text-[#0E0C0A] text-xs uppercase tracking-[0.18em] font-semibold px-5 py-2.5 rounded-[4px] transition-colors cursor-pointer"
                  >
                    <span>Browse Door Categories</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/#configurator')}
                    className="min-h-[44px] inline-flex items-center gap-2 border border-[#E6C98B]/40 hover:border-[#E6C98B] text-[#FBF8F3] text-xs uppercase tracking-[0.18em] font-medium px-5 py-2.5 rounded-[4px] transition-colors cursor-pointer"
                  >
                    <span>Open Door Studio</span>
                  </button>
                </div>
              </div>
            </article>

            {/* Expertise Pillar 2: Kitchens & Wardrobes */}
            <article className="bg-[#0E0C0A]/45 border border-[#E6C98B]/25 rounded-[4px] overflow-hidden flex flex-col">
              <div className="aspect-[16/10] overflow-hidden">
                <SafeImage
                  src="/images/kitchens/kitchen-classic-white-island.webp"
                  alt="Modular European kitchen with glazed uppers and marble worktop island"
                  className="w-full h-full object-cover editorial-photo"
                />
              </div>
              <div className="p-6 lg:p-8 flex-1 flex flex-col justify-between gap-6">
                <div>
                  <p className="type-eyebrow text-[#E6C98B] mb-2">
                    Modular Kitchens &amp; Custom Wardrobes
                  </p>
                  <h3 className="type-h3 font-semibold text-[#FBF8F3] mb-3">
                    Kitchens, Shutters &amp; Fitted Wardrobes
                  </h3>
                  <p className="type-body text-[#F1E8DA]/85">
                    Custom Straight, L-Shaped, U-Shaped, and Island kitchens featuring KKK-series door profiles, alongside hinged, sliding, and walk-in wardrobes sharing matching PU lacquer, acrylic, fluted, and wood-grain finishes.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('/categories/modular-kitchens')}
                    className="min-h-[44px] inline-flex items-center gap-2 bg-[#E6C98B] hover:bg-[#B8733B] text-[#0E0C0A] hover:text-[#FBF8F3] text-xs uppercase tracking-[0.18em] font-semibold px-5 py-2.5 rounded-[4px] transition-colors cursor-pointer"
                  >
                    <span>Modular Kitchens</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/categories/wardrobes')}
                    className="min-h-[44px] inline-flex items-center gap-2 border border-[#E6C98B]/40 hover:border-[#E6C98B] text-[#FBF8F3] text-xs uppercase tracking-[0.18em] font-medium px-5 py-2.5 rounded-[4px] transition-colors cursor-pointer"
                  >
                    <span>Wardrobes</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US (5 ARCHITECTURAL CARDS) */}
      <section
        aria-labelledby="why-choose-heading"
        className="py-16 lg:py-28 bg-[#F1E8DA] text-[#0E0C0A] border-b border-[#B8733B]/20"
      >
        <div className="max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-10 lg:mb-14">
            <div className="lg:col-span-2">
              <span
                aria-hidden="true"
                className="type-section-num font-semibold text-stroke-teak opacity-70 block"
              >
                03
              </span>
            </div>
            <div className="lg:col-span-10">
              <p className="type-eyebrow text-[#B8733B] font-semibold mb-2.5">
                Showroom Standards
              </p>
              <h2 id="why-choose-heading" className="type-h2 font-semibold text-[#0E0C0A]">
                Why Homeowners &amp; Builders Choose Us
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const Icon = item.Icon;
              return (
                <div
                  key={item.numeral}
                  className="bg-[#FBF8F3] border border-[#B8733B]/25 rounded-[4px] p-6 lg:p-7 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="font-display text-2xl font-semibold text-[#B8733B] tabular-nums">
                        {item.numeral}
                      </span>
                      <Icon className="w-5 h-5 text-[#0F3B33]" strokeWidth={1.7} aria-hidden="true" />
                    </div>
                    <h3 className="type-h3 font-semibold text-[#0E0C0A] mb-2.5">
                      {item.title}
                    </h3>
                    <p className="type-body text-[#0E0C0A]/75">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}

            {/* Master Gallery & Factory Quick Summary Card fills the 6th grid cell evenly */}
            <div className="bg-[#1C1511] text-[#FBF8F3] border border-[#E6C98B]/25 rounded-[4px] p-6 lg:p-7 flex flex-col justify-between gap-5">
              <div>
                <p className="type-eyebrow text-[#E6C98B] mb-2">Mohali Master Gallery</p>
                <h3 className="type-h3 font-semibold text-[#FBF8F3] mb-3">
                  Inspect Materials Firsthand
                </h3>
                <p className="type-body text-[#F1E8DA]/80">
                  Compare seasoned timber grains, cabinet shutter profiles, and hardware weight side-by-side in our Master Gallery.
                </p>
              </div>
              <div className="pt-3 border-t border-[#E6C98B]/20 text-xs text-[#F1E8DA]/85 space-y-2">
                <p className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#E6C98B] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{BUSINESS_INFO.masterGallery.address}</span>
                </p>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[#E6C98B] font-medium tabular-nums">
                  <a href={BUSINESS_INFO.landline.href} className="hover:text-[#FBF8F3] transition-colors">
                    {BUSINESS_INFO.landline.display}
                  </a>
                  <span>·</span>
                  <a href={BUSINESS_INFO.phoneHref} className="hover:text-[#FBF8F3] transition-colors">
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. MANUFACTURING & SHOWROOM CRAFT GALLERY */}
      <section
        aria-labelledby="showroom-gallery-heading"
        className="py-16 lg:py-28 bg-[#1C1511] text-[#FBF8F3]"
      >
        <div className="max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 lg:mb-14">
            <div>
              <p className="type-eyebrow text-[#E6C98B] font-semibold mb-3">
                04 · Material &amp; Display Gallery
              </p>
              <h2 id="showroom-gallery-heading" className="type-h2 font-semibold text-[#FBF8F3]">
                Samples, Hardware &amp; Timber
              </h2>
            </div>
            <p className="type-body text-[#F1E8DA]/80 max-w-[44ch]">
              Real door profiles, cabinet front specimens, hardware boards, and timber frames ready for consultation.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SHOWROOM_GALLERY.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxImage(item)}
                className="group text-left bg-[#0E0C0A] border border-[#E6C98B]/20 hover:border-[#E6C98B]/60 rounded-[4px] overflow-hidden transition-colors cursor-pointer flex flex-col"
              >
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <SafeImage
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover editorial-photo transition-transform duration-500 lg:group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[#FBF8F3] group-hover:text-[#E6C98B] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#F1E8DA]/75 mt-1 leading-relaxed">
                      {item.caption}
                    </p>
                  </div>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#E6C98B] pt-1">
                    Inspect Photo
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CONTACT CTA BAND & LOCATIONS */}
      <section
        id="about-cta"
        aria-labelledby="about-cta-heading"
        className="py-16 lg:py-24 bg-[#0F3B33] text-[#FBF8F3] border-t border-[#E6C98B]/20"
      >
        <div className="max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="type-eyebrow text-[#E6C98B] font-semibold mb-3">
                05 · Visit or Speak With Us
              </p>
              <h2 id="about-cta-heading" className="type-h2 font-semibold text-[#FBF8F3] mb-4">
                Let&apos;s Bring Your Vision to Life.
              </h2>
              <p className="type-body text-[#F1E8DA]/90">
                Bring your room measurements or house floorplan to our Master Gallery in Sector 82, JLPL, Mohali, connect with our Yamuna Nagar manufacturing unit, or request an initial doors &amp; kitchens estimate directly online.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3.5 shrink-0">
              <a
                href={whatsappAboutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] inline-flex items-center justify-center gap-2.5 bg-[#B8733B] hover:bg-[#E6C98B] text-[#FBF8F3] hover:text-[#0E0C0A] text-xs uppercase tracking-[0.2em] font-semibold px-6 py-3.5 rounded-[4px] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp Desk</span>
              </a>

              <a
                href={BUSINESS_INFO.phoneHref}
                className="min-h-[48px] inline-flex items-center justify-center gap-2.5 bg-[#0E0C0A]/80 hover:bg-[#0E0C0A] border border-[#E6C98B]/50 text-[#FBF8F3] text-xs uppercase tracking-[0.2em] font-medium px-6 py-3.5 rounded-[4px] transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-[#E6C98B] shrink-0" aria-hidden="true" />
                <span>Call {BUSINESS_INFO.phoneDisplay}</span>
              </a>

              <button
                type="button"
                onClick={() => onNavigate('/contact-us')}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 border border-[#E6C98B]/40 hover:border-[#E6C98B] text-[#E6C98B] text-xs uppercase tracking-[0.2em] font-semibold px-5 py-3.5 rounded-[4px] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Open Contact Page</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* 3-Column Official Locations, Directions, Telephones & Email */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-[#E6C98B]/20">
            {/* Master Gallery */}
            <div className="bg-[#0E0C0A]/55 border border-[#E6C98B]/25 rounded-[4px] p-6 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[#E6C98B]">
                  <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <p className="type-eyebrow font-semibold">
                    {BUSINESS_INFO.masterGallery.label}
                  </p>
                </div>
                <p className="text-sm text-[#F1E8DA]/90 leading-relaxed">
                  {BUSINESS_INFO.masterGallery.address}
                </p>
              </div>
              <a
                href={BUSINESS_INFO.masterGallery.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 bg-[#B8733B] hover:bg-[#E6C98B] text-[#FBF8F3] hover:text-[#0E0C0A] text-xs uppercase tracking-[0.18em] font-semibold px-4 py-2.5 rounded-[4px] transition-colors self-start"
              >
                <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </div>

            {/* Manufacturing Factory */}
            <div className="bg-[#0E0C0A]/55 border border-[#E6C98B]/25 rounded-[4px] p-6 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[#E6C98B]">
                  <Factory className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <p className="type-eyebrow font-semibold">
                    {BUSINESS_INFO.manufacturingFactory.label}
                  </p>
                </div>
                <p className="text-sm text-[#F1E8DA]/90 leading-relaxed">
                  {BUSINESS_INFO.manufacturingFactory.address}
                </p>
              </div>
              <a
                href={BUSINESS_INFO.manufacturingFactory.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 border border-[#E6C98B]/55 hover:bg-[#E6C98B] text-[#FBF8F3] hover:text-[#0E0C0A] text-xs uppercase tracking-[0.18em] font-semibold px-4 py-2.5 rounded-[4px] transition-colors self-start"
              >
                <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </div>

            {/* Landline, Mobile Numbers & Email */}
            <div className="bg-[#0E0C0A]/55 border border-[#E6C98B]/25 rounded-[4px] p-6 space-y-3 text-sm">
              <p className="type-eyebrow text-[#E6C98B] font-semibold">
                Direct Telephone &amp; Email
              </p>
              <div className="space-y-1.5 text-xs">
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#E6C98B] shrink-0" aria-hidden="true" />
                  <span className="uppercase tracking-[0.14em] text-[#8A7F73]">Landline:</span>
                  <a
                    href={BUSINESS_INFO.landline.href}
                    className="text-sm font-semibold text-[#FBF8F3] hover:text-[#E6C98B] transition-colors tabular-nums"
                  >
                    {BUSINESS_INFO.landline.display}
                  </a>
                </div>
                <div className="flex items-start gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#E6C98B] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <span className="uppercase tracking-[0.14em] text-[#8A7F73] block mb-0.5">
                      Mobile
                    </span>
                    <div className="flex flex-col gap-0.5">
                      {BUSINESS_INFO.mobileNumbers.map((num) => (
                        <a
                          key={num.href}
                          href={num.href}
                          className="text-sm font-semibold text-[#FBF8F3] hover:text-[#E6C98B] transition-colors tabular-nums"
                        >
                          {num.display}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 pt-1.5 border-t border-[#E6C98B]/15">
                  <Mail className="w-3.5 h-3.5 text-[#E6C98B] shrink-0" aria-hidden="true" />
                  <a
                    href={BUSINESS_INFO.emailHref}
                    className="text-sm font-semibold text-[#E6C98B] hover:text-[#FBF8F3] transition-colors break-all"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div id="footer-visibility-sentinel" className="h-px w-full pointer-events-none" />

      {/* Lightbox Modal for Showroom Specimen Photos */}
      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImage.title}
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-[1200] bg-[#0E0C0A]/92 flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-[#1C1511] border border-[#E6C98B]/30 rounded-[4px] overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              aria-label="Close photo preview"
              className="absolute top-3 right-3 z-10 w-11 h-11 rounded-[4px] bg-[#0E0C0A]/85 border border-[#E6C98B]/40 text-[#FBF8F3] flex items-center justify-center cursor-pointer hover:bg-[#B8733B] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="max-h-[72svh] overflow-hidden bg-[#0E0C0A]">
              <SafeImage
                src={lightboxImage.src}
                alt={lightboxImage.alt}
                className="w-full max-h-[72svh] object-contain mx-auto"
              />
            </div>
            <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[#E6C98B]/20">
              <div>
                <h3 className="font-display text-xl font-semibold text-[#FBF8F3]">
                  {lightboxImage.title}
                </h3>
                <p className="text-xs text-[#F1E8DA]/80 mt-1">{lightboxImage.caption}</p>
              </div>
              <a
                href={BUSINESS_INFO.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 bg-[#B8733B] text-[#FBF8F3] text-xs uppercase tracking-[0.18em] font-semibold px-4 py-2.5 rounded-[4px] whitespace-nowrap"
              >
                <span>Showroom Directions</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
