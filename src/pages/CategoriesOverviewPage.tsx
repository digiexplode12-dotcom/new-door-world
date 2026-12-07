import { ArrowUpRight, Check, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { CATEGORIES_OVERVIEW_LIST } from '../data/categoriesData';
import { buildWhatsAppUrl, BUSINESS_INFO } from '../data/doorWorldData';
import { useMotionCapabilities } from '../hooks/useMotionCapabilities';
import { ContactSection } from '../components/ContactSection';
import { DoorConfigurator } from '../components/DoorConfigurator';
import { LinkRollText, MagneticButton } from '../components/MagneticButton';
import { SafeImage } from '../components/SafeImage';

interface CategoriesOverviewPageProps {
  onNavigate: (href: string) => void;
  hasAnnouncement: boolean;
}

export function CategoriesOverviewPage({
  onNavigate,
  hasAnnouncement,
}: CategoriesOverviewPageProps) {
  const { prefersReducedMotion } = useMotionCapabilities();

  const topPadClass = hasAnnouncement
    ? 'pt-[96px] lg:pt-[152px]'
    : 'pt-[88px] lg:pt-[124px]';

  return (
    <div className="bg-[#0E0C0A] text-[#FBF8F3]">
      {/* 1. CATEGORIES OVERVIEW HERO */}
      <section
        aria-labelledby="categories-hero-heading"
        className={`relative overflow-hidden bg-[#0E0C0A] text-[#FBF8F3] pb-16 lg:pb-24 border-b border-[#E6C98B]/20 ${topPadClass}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_12%,rgba(15,59,51,0.42)_0%,rgba(14,12,10,0)_55%)]"
        />

        <div className="relative z-10 max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-8"
            >
              <p className="type-eyebrow text-[#E6C98B] font-semibold mb-3">
                Six Architectural Divisions · Doors, Kitchens &amp; Wardrobes
              </p>
              <h1
                id="categories-hero-heading"
                className="type-hero font-semibold text-[#FBF8F3] mb-5"
              >
                Product{' '}
                <span className="italic font-medium text-[#E6C98B]">Categories</span>
              </h1>
              <p className="type-body text-[#F1E8DA]/88 max-w-[56ch]">
                DoorsWorld manufactures and supplies six core architectural categories from our Yamuna Nagar factory and Mohali Master Gallery—covering Main Teakwood Doors, PU Paint Doors, Veneer Doors, Laminate Doors, Modular Kitchens, and Wardrobes.
              </p>
            </motion.div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3">
              <MagneticButton
                onClick={() => onNavigate('/contact-us')}
                wrapperClassName="inline-block"
                className="min-h-[48px] inline-flex items-center justify-center gap-2.5 bg-[#B8733B] hover:bg-[#E6C98B] text-[#FBF8F3] hover:text-[#0E0C0A] text-xs uppercase tracking-[0.2em] font-semibold px-6 py-3.5 rounded-[4px] transition-colors cursor-pointer whitespace-nowrap"
              >
                <LinkRollText text="Request Factory Quote" />
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </MagneticButton>
              <a
                href={buildWhatsAppUrl(
                  `Hello ${BUSINESS_INFO.contactPerson}, I am exploring DoorsWorld's six product categories and would like guidance on options and direct pricing.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] inline-flex items-center justify-center gap-2 border border-[#E6C98B]/50 hover:border-[#E6C98B] bg-[#0F3B33]/75 text-[#FBF8F3] text-xs uppercase tracking-[0.18em] font-medium px-6 py-3.5 rounded-[4px] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#E6C98B]" aria-hidden="true" />
                <span>WhatsApp Catalogue Help</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ALL 6 CATEGORIES DIRECTORY GRID */}
      <section
        aria-labelledby="categories-grid-heading"
        className="py-16 lg:py-28 bg-[#FBF8F3] text-[#0E0C0A] border-b border-[#B8733B]/20"
      >
        <div className="max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10 lg:mb-14">
            <div>
              <p className="type-eyebrow text-[#B8733B] font-semibold mb-2">
                Select Any Division to View Filters &amp; Specifications
              </p>
              <h2 id="categories-grid-heading" className="type-h2 font-semibold text-[#0E0C0A]">
                Explore Six Collections
              </h2>
            </div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#0F3B33] font-semibold">
              All Pricing: Enquire for Price · Retail &amp; B2B Wholesale
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
            {CATEGORIES_OVERVIEW_LIST.map((cat) => (
              <article
                key={cat.slug}
                className="group bg-[#F1E8DA]/55 border border-[#B8733B]/25 hover:border-[#B8733B] rounded-[4px] overflow-hidden flex flex-col justify-between transition-all duration-300"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onNavigate(cat.route)}
                    className="block w-full aspect-[4/5] overflow-hidden bg-[#1C1511] relative cursor-pointer"
                  >
                    <SafeImage
                      src={cat.image}
                      alt={cat.imageAlt}
                      loading="lazy"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="w-full h-full object-cover editorial-photo transition-transform duration-700 lg:group-hover:scale-[1.04]"
                    />
                    <span className="absolute top-3 left-3 bg-[#0E0C0A]/85 border border-[#E6C98B]/40 text-[#E6C98B] text-[11px] uppercase tracking-[0.2em] font-semibold px-3 py-1 rounded-[3px] tabular-nums">
                      Category {cat.numeral}
                    </span>
                  </button>

                  <div className="p-6">
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#B8733B] font-semibold mb-1.5">
                      {cat.subtitle}
                    </p>
                    <h3 className="type-h3 font-semibold text-[#0E0C0A] mb-2.5">
                      {cat.title}
                    </h3>
                    <p className="text-sm text-[#0E0C0A]/80 leading-relaxed mb-4">
                      {cat.description}
                    </p>
                    <ul className="space-y-1.5 border-t border-[#B8733B]/20 pt-3">
                      {cat.highlights.map((hl) => (
                        <li key={hl} className="flex items-center gap-2 text-xs text-[#0E0C0A]/85">
                          <Check className="w-3.5 h-3.5 text-[#0F3B33] shrink-0" aria-hidden="true" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-[#B8733B]/15 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate(cat.route)}
                    className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 bg-[#0E0C0A] hover:bg-[#B8733B] text-[#E6C98B] hover:text-[#FBF8F3] text-xs uppercase tracking-[0.18em] font-semibold px-4 py-2.5 rounded-[4px] transition-colors cursor-pointer"
                  >
                    <span>Explore {cat.title}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PRESERVED INTERACTIVE DOOR STUDIO */}
      <DoorConfigurator />

      {/* 4. DIRECT ENQUIRY */}
      <ContactSection preselectedDoorType="Main Teakwood Doors" />
      <div id="footer-visibility-sentinel" className="h-px w-full pointer-events-none" />
    </div>
  );
}
