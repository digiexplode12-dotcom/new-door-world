import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Building2,
  Check,
  Compass,
  Factory,
  Globe2,
  MapPin,
  MessageCircle,
  Navigation,
  Store,
} from 'lucide-react';
import { buildWhatsAppUrl, BUSINESS_INFO } from '../data/doorWorldData';
import {
  PAN_INDIA_SEGMENTS,
  TENTATIVE_DEALER_LOCATIONS,
} from '../data/panIndiaData';
import { useMotionCapabilities } from '../hooks/useMotionCapabilities';
import { ContactSection } from '../components/ContactSection';
import { LinkRollText, MagneticButton } from '../components/MagneticButton';

interface PanIndiaPageProps {
  hasAnnouncement: boolean;
  onNavigate: (href: string) => void;
}

const SEGMENT_ICONS = [Building2, Compass, Store] as const;

export function PanIndiaPage({ hasAnnouncement }: PanIndiaPageProps) {
  const { prefersReducedMotion } = useMotionCapabilities();
  const [selectedEnquiryContext, setSelectedEnquiryContext] = useState<string>(
    'Dealer / B2B & Architect Enquiry'
  );

  const handleSegmentEnquiry = (subject: string) => {
    setSelectedEnquiryContext(subject);
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const topPadClass = hasAnnouncement
    ? 'pt-[96px] lg:pt-[152px]'
    : 'pt-[88px] lg:pt-[124px]';

  return (
    <div className="bg-[#0E0C0A] text-[#FBF8F3]">
      {/* 1. PAN INDIA PRESENCE HERO */}
      <section
        aria-labelledby="pan-india-hero-heading"
        className={`relative overflow-hidden bg-[#0E0C0A] text-[#FBF8F3] pb-16 lg:pb-24 border-b border-[#E6C98B]/20 ${topPadClass}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_15%,rgba(15,59,51,0.45)_0%,rgba(14,12,10,0)_55%)]"
        />

        <div className="relative z-10 max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-8"
            >
              <div className="inline-flex items-center gap-2 text-[#E6C98B] mb-3">
                <Globe2 className="w-4 h-4" aria-hidden="true" />
                <span className="type-eyebrow font-semibold">
                  PAN India Supply · B2B · Architects · Homeowners
                </span>
              </div>
              <h1
                id="pan-india-hero-heading"
                className="type-hero font-semibold text-[#FBF8F3] mb-5"
              >
                PAN India{' '}
                <span className="italic font-medium text-[#E6C98B]">Presence</span>
              </h1>
              <p className="type-body text-[#F1E8DA]/90 max-w-[58ch] mb-8">
                Anchored by our Manufacturing Factory in Pansra, Yamuna Nagar and our Master Gallery in Sector 82, JLPL, Mohali, DoorsWorld partners with regional dealers, architects, interior designers, and direct residential buyers across India.
              </p>

              {/* Required Four Action Buttons */}
              <div className="flex flex-wrap gap-3">
                <MagneticButton
                  onClick={() =>
                    handleSegmentEnquiry('Dealer / B2B & Architect Enquiry — Become a Dealer')
                  }
                  wrapperClassName="inline-block"
                  className="min-h-[46px] inline-flex items-center justify-center gap-2 bg-[#B8733B] hover:bg-[#E6C98B] text-[#FBF8F3] hover:text-[#0E0C0A] text-xs uppercase tracking-[0.18em] font-semibold px-5 py-3 rounded-[4px] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <LinkRollText text="Become a Dealer" />
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </MagneticButton>

                <button
                  type="button"
                  onClick={() =>
                    handleSegmentEnquiry('Dealer / B2B & Architect Enquiry — Architect Spec')
                  }
                  className="min-h-[46px] inline-flex items-center justify-center gap-2 border border-[#E6C98B]/55 hover:border-[#E6C98B] bg-[#0F3B33]/75 hover:bg-[#0F3B33] text-[#FBF8F3] text-xs uppercase tracking-[0.18em] font-medium px-5 py-3 rounded-[4px] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Architect Enquiry</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleSegmentEnquiry('Bulk / Builder Wholesale Order — Project Quote')}
                  className="min-h-[46px] inline-flex items-center justify-center gap-2 border border-[#E6C98B]/40 hover:border-[#E6C98B] text-[#E6C98B] text-xs uppercase tracking-[0.18em] font-medium px-5 py-3 rounded-[4px] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Request a Project Quote</span>
                </button>

                <a
                  href={BUSINESS_INFO.masterGallery.mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] inline-flex items-center justify-center gap-2 border border-[#E6C98B]/40 hover:border-[#E6C98B] text-[#F1E8DA] text-xs uppercase tracking-[0.18em] font-medium px-5 py-3 rounded-[4px] transition-colors whitespace-nowrap"
                >
                  <Navigation className="w-3.5 h-3.5 text-[#E6C98B]" aria-hidden="true" />
                  <span>Visit Our Showroom</span>
                </a>
              </div>
            </motion.div>

            <div className="lg:col-span-4 bg-[#0F3B33] border border-[#E6C98B]/25 rounded-[4px] p-6 space-y-4">
              <p className="type-eyebrow text-[#E6C98B] font-semibold">
                Verified Anchor Facilities
              </p>
              <div className="space-y-3 text-xs text-[#F1E8DA]/90">
                <div>
                  <span className="font-semibold text-[#FBF8F3] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#E6C98B]" aria-hidden="true" />
                    Master Gallery · Mohali
                  </span>
                  <p className="mt-1 text-[#F1E8DA]/80">{BUSINESS_INFO.masterGallery.address}</p>
                </div>
                <div className="pt-3 border-t border-[#E6C98B]/20">
                  <span className="font-semibold text-[#FBF8F3] flex items-center gap-1.5">
                    <Factory className="w-3.5 h-3.5 text-[#E6C98B]" aria-hidden="true" />
                    Manufacturing Factory · Yamuna Nagar
                  </span>
                  <p className="mt-1 text-[#F1E8DA]/80">
                    {BUSINESS_INFO.manufacturingFactory.address}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THREE BUSINESS SEGMENTS */}
      <section
        aria-labelledby="segments-heading"
        className="py-16 lg:py-28 bg-[#FBF8F3] text-[#0E0C0A] border-b border-[#B8733B]/20"
      >
        <div className="max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="max-w-3xl mb-12">
            <p className="type-eyebrow text-[#B8733B] font-semibold mb-2">
              Three Partner &amp; Client Divisions
            </p>
            <h2 id="segments-heading" className="type-h2 font-semibold text-[#0E0C0A]">
              How We Serve Projects Across India
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {PAN_INDIA_SEGMENTS.map((segment, idx) => {
              const Icon = SEGMENT_ICONS[idx] ?? Building2;
              return (
                <article
                  key={segment.id}
                  className="bg-[#F1E8DA]/60 border border-[#B8733B]/25 rounded-[4px] p-7 flex flex-col justify-between gap-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="text-[11px] uppercase tracking-[0.18em] text-[#B8733B] font-semibold">
                        {segment.eyebrow}
                      </span>
                      <Icon className="w-5 h-5 text-[#0F3B33]" aria-hidden="true" />
                    </div>

                    <h3 className="type-h3 font-semibold text-[#0E0C0A] mb-3">
                      {segment.title}
                    </h3>

                    <p className="text-sm text-[#0E0C0A]/80 leading-relaxed mb-5">
                      {segment.summary}
                    </p>

                    <ul className="space-y-2.5 border-t border-[#B8733B]/20 pt-4">
                      {segment.offerings.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs text-[#0E0C0A]/85 leading-relaxed"
                        >
                          <Check
                            className="w-4 h-4 text-[#0F3B33] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-[#B8733B]/20 flex flex-wrap gap-2.5">
                    {segment.ctaLabel === 'Visit Our Showroom' ? (
                      <a
                        href={BUSINESS_INFO.masterGallery.mapDirectionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 bg-[#0F3B33] hover:bg-[#B8733B] text-[#FBF8F3] text-xs uppercase tracking-[0.16em] font-semibold px-4 py-2.5 rounded-[4px] transition-colors"
                      >
                        <Navigation className="w-3.5 h-3.5 text-[#E6C98B]" aria-hidden="true" />
                        <span>{segment.ctaLabel}</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleSegmentEnquiry(segment.ctaSubject)}
                        className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 bg-[#B8733B] hover:bg-[#0E0C0A] text-[#FBF8F3] text-xs uppercase tracking-[0.16em] font-semibold px-4 py-2.5 rounded-[4px] transition-colors cursor-pointer"
                      >
                        <span>{segment.ctaLabel}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    )}

                    <a
                      href={buildWhatsAppUrl(
                        `Hello ${BUSINESS_INFO.contactPerson}, I am enquiring regarding ${segment.title} (${segment.ctaLabel}).`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] inline-flex items-center justify-center gap-1.5 border border-[#0F3B33]/40 hover:bg-[#0F3B33] text-[#0E0C0A] hover:text-[#FBF8F3] text-xs uppercase tracking-[0.14em] font-semibold px-4 py-2.5 rounded-[4px] transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. REGIONAL DEALER LOCATIONS (CLIENT-MENTIONED, SUBJECT TO CONFIRMATION) */}
      <section
        aria-labelledby="dealer-regions-heading"
        className="py-16 lg:py-24 bg-[#0F3B33] text-[#FBF8F3] border-b border-[#E6C98B]/20"
      >
        <div className="max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="type-eyebrow text-[#E6C98B] font-semibold mb-2">
                Dealer &amp; Regional Distribution Focus
              </p>
              <h2 id="dealer-regions-heading" className="type-h2 font-semibold text-[#FBF8F3]">
                Regional Network Coverage
              </h2>
            </div>
            <p className="text-xs text-[#F1E8DA]/80 max-w-md border-l border-[#E6C98B]/40 pl-4 leading-relaxed">
              Note: Regional dealer destinations listed below reflect client-mentioned locations and remain subject to official dealer confirmation prior to final publication.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TENTATIVE_DEALER_LOCATIONS.map((entry) => (
              <div
                key={entry.region}
                className="bg-[#0E0C0A]/60 border border-[#E6C98B]/25 rounded-[4px] p-6 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2 text-[#E6C98B] mb-2">
                    <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className="text-[11px] uppercase tracking-[0.16em] font-semibold">
                      Regional Node
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#FBF8F3] mb-2">
                    {entry.region}
                  </h3>
                  <p className="text-sm text-[#F1E8DA]/85 leading-relaxed mb-3">
                    {entry.focus}
                  </p>
                </div>

                <p className="text-[11px] text-[#E6C98B]/85 pt-3 border-t border-[#E6C98B]/15">
                  {entry.statusNote}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 pt-8 border-t border-[#E6C98B]/20 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-[#F1E8DA]/90 max-w-2xl">
              Interested in representing DoorsWorld doors, modular kitchens, or wardrobes in your city, or specifying for a multi-unit residential project?
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => handleSegmentEnquiry('Request a Project Quote')}
                className="min-h-[46px] inline-flex items-center gap-2 bg-[#E6C98B] hover:bg-[#FBF8F3] text-[#0E0C0A] text-xs uppercase tracking-[0.18em] font-semibold px-5 py-3 rounded-[4px] transition-colors cursor-pointer"
              >
                <span>Request a Project Quote</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleSegmentEnquiry('Become a Dealer')}
                className="min-h-[46px] inline-flex items-center gap-2 border border-[#E6C98B]/50 hover:border-[#E6C98B] text-[#FBF8F3] text-xs uppercase tracking-[0.18em] font-semibold px-5 py-3 rounded-[4px] transition-colors cursor-pointer"
              >
                <span>Become a Dealer</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. DIRECT B2B, ARCHITECT & SHOWROOM ENQUIRY */}
      <ContactSection preselectedDoorType={selectedEnquiryContext} />
      <div id="footer-visibility-sentinel" className="h-px w-full pointer-events-none" />
    </div>
  );
}
