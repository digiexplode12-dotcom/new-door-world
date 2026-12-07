import { ArrowUpRight, Check, Factory } from 'lucide-react';
import { SPOTLIGHT_WOOD_IMAGE } from '../data/doorWorldData';
import { LazyVideoPlayer } from './LazyVideoPlayer';
import { LinkRollText, MagneticButton } from './MagneticButton';
import { SafeImage } from './SafeImage';

interface HomeManufacturingSectionProps {
  onNavigate: (href: string) => void;
  onEnquireProduct: (productName: string) => void;
}

const FEATURED_LUXURY_ITEMS = [
  {
    id: 'feat-veneer-50mm',
    categoryLabel: 'Veneer Doors · Confirmed Spec',
    title: 'Teakwood Frame with Veneer (50mm)',
    description:
      'Heavy 50mm solid teakwood frame enclosing a sculpted architectural timber veneer leaf for strength and flush alignment.',
    image: '/images/doors/teakwood-frame-with-veneer-50mm.jpeg',
    imageAlt: 'Teakwood Frame with Veneer (50mm) sculpted architectural entrance door',
    href: '/categories/veneer-doors',
  },
  {
    id: 'feat-veneer-sunburst',
    categoryLabel: 'Veneer Doors · Signature Pattern',
    title: 'Sunburst Teakwood & Veneer',
    description:
      'Precision radial sunburst teakwood and veneer composition crafted for statement entrances and luxury foyers.',
    image: '/images/doors/sunburst-teakwood-veneer.jpeg',
    imageAlt: 'Sunburst Teakwood & Veneer entrance door with radial timber pattern',
    href: '/categories/veneer-doors',
  },
  {
    id: 'feat-kitchen-island',
    categoryLabel: 'Modular Kitchens · European Series',
    title: 'European Sage Island & KKK Shutters',
    description:
      'Custom Straight, L-Shaped, U-Shaped, and Island kitchens featuring PU-pigment, acrylic, and wood-grain profiles.',
    image: '/images/kitchens/hero-sage-island.webp',
    imageAlt: 'European sage green modular kitchen island with marble worktop',
    href: '/categories/modular-kitchens',
  },
  {
    id: 'feat-wardrobes-tall',
    categoryLabel: 'Wardrobes · Hinged, Sliding & Walk-In',
    title: 'Full-Height Architectural Wardrobes',
    description:
      'Floor-to-ceiling wardrobe joinery in fluted PU lacquer, matte neutrals, and oak-and-glass walk-in layouts.',
    image: '/images/kitchens/kitchen-tall-units-pantry.webp',
    imageAlt: 'Full-height modular wardrobe storage system with internal drawers',
    href: '/categories/wardrobes',
  },
] as const;

export function HomeManufacturingSection({
  onNavigate,
  onEnquireProduct,
}: HomeManufacturingSectionProps) {
  return (
    <section
      id="manufacturing-preview"
      aria-labelledby="home-manufacturing-heading"
      className="py-16 lg:py-32 bg-[#0E0C0A] text-[#FBF8F3] border-t border-[#E6C98B]/15"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12 space-y-16 lg:space-y-24">
        {/* PART A: FEATURED LUXURY PRODUCTS ACROSS DOORS, KITCHENS & WARDROBES */}
        <div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="type-eyebrow text-[#E6C98B] font-semibold mb-2.5">
                Featured Architectural Signatures
              </p>
              <h2 className="type-h2 font-semibold text-[#FBF8F3]">
                Doors, Kitchens &amp;{' '}
                <span className="italic font-normal text-[#E6C98B]">Wardrobes</span>
              </h2>
            </div>
            <p className="type-body text-[#F1E8DA]/80 max-w-[46ch]">
              Coordinated woodwork engineered for luxury residences—from 50mm teakwood veneer doors to European modular kitchens and custom wardrobes.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURED_LUXURY_ITEMS.map((item) => (
              <article
                key={item.id}
                className="group bg-[#1C1511] border border-[#E6C98B]/20 hover:border-[#E6C98B]/60 rounded-[4px] overflow-hidden flex flex-col justify-between transition-colors"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.href)}
                    className="block w-full aspect-[4/5] overflow-hidden bg-[#0E0C0A] cursor-pointer"
                  >
                    <SafeImage
                      src={item.image}
                      alt={item.imageAlt}
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="w-full h-full object-cover editorial-photo transition-transform duration-700 lg:group-hover:scale-[1.04]"
                    />
                  </button>

                  <div className="p-5">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#E6C98B] font-semibold mb-1.5">
                      {item.categoryLabel}
                    </p>
                    <h3 className="font-display text-lg font-semibold text-[#FBF8F3] leading-snug mb-2">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#F1E8DA]/75 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-[#E6C98B]/15 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onNavigate(item.href)}
                    className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] font-semibold text-[#E6C98B] hover:text-[#FBF8F3] transition-colors cursor-pointer"
                  >
                    <span>View Range</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onEnquireProduct(item.title)}
                    className="text-[11px] uppercase tracking-[0.14em] text-[#F1E8DA]/80 hover:text-[#E6C98B] transition-colors cursor-pointer"
                  >
                    Enquire for Price
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* PART B: MANUFACTURING & CRAFTSMANSHIP VIDEO PREVIEW */}
        <div className="pt-12 border-t border-[#E6C98B]/20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 text-[#E6C98B]">
              <Factory className="w-4 h-4" aria-hidden="true" />
              <span className="type-eyebrow font-semibold">
                Yamuna Nagar Factory · Mohali Master Gallery
              </span>
            </div>

            <h2
              id="home-manufacturing-heading"
              className="type-h2 font-semibold text-[#FBF8F3]"
            >
              From Raw Timber to{' '}
              <span className="italic font-normal text-[#E6C98B]">
                Refined Craftsmanship.
              </span>
            </h2>

            <p className="type-body text-[#F1E8DA]/85">
              Every architectural shutter begins with seasoned timber inspection at our Yamuna Nagar manufacturing facility, followed by CNC relief routing, 50mm hardwood framing, dust-controlled PU spray coating, and modular joinery quality checks.
            </p>

            <ul className="space-y-2.5 text-sm text-[#F1E8DA]/85 pt-1">
              {[
                'Kiln-seasoned Sagwan, Teak & Sal hardwood cores',
                'Precision CNC wood carving & sunburst veneer matching',
                'Dust-controlled PU lacquer booths & modular carcass lines',
              ].map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#E6C98B] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            <div className="pt-3 flex flex-wrap gap-3.5">
              <MagneticButton
                onClick={() => onNavigate('/gallery?tab=manufacturing-videos')}
                wrapperClassName="inline-block"
                className="min-h-[48px] inline-flex items-center gap-2.5 bg-[#B8733B] hover:bg-[#E6C98B] text-[#FBF8F3] hover:text-[#0E0C0A] text-xs uppercase tracking-[0.2em] font-semibold px-6 py-3.5 rounded-[4px] transition-colors cursor-pointer whitespace-nowrap"
              >
                <LinkRollText text="Full Factory Tour & Gallery" />
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </MagneticButton>
            </div>
          </div>

          <div className="lg:col-span-7">
            <LazyVideoPlayer
              eyebrow="Short Factory Video Preview"
              title="Inside Our Yamuna Nagar Manufacturing Line"
              description="Preview raw timber seasoning, CNC routing, veneer pressing, and final architectural door assembly before exploring the complete company tour inside our Gallery."
              durationLabel="Short Factory Preview"
              poster={SPOTLIGHT_WOOD_IMAGE.src}
              posterAlt={SPOTLIGHT_WOOD_IMAGE.alt}
              highlights={[
                'Raw Timber Selection & Kiln Seasoning',
                'CNC Carving & 50mm Frame Joinery',
                'PU Paint Booth & Final Inspection',
              ]}
              recommendedPathNote="/videos/factory-preview.mp4"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
