import { motion } from 'motion/react';
import {
  Clock,
  Factory,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import { buildWhatsAppUrl, BUSINESS_INFO } from '../data/doorWorldData';
import { useMotionCapabilities } from '../hooks/useMotionCapabilities';
import { ContactSection } from '../components/ContactSection';

interface ContactPageProps {
  hasAnnouncement: boolean;
  preselectedDoorType?: string;
}

export function ContactPage({
  hasAnnouncement,
  preselectedDoorType = '',
}: ContactPageProps) {
  const { prefersReducedMotion } = useMotionCapabilities();

  const topPadClass = hasAnnouncement
    ? 'pt-[96px] lg:pt-[152px]'
    : 'pt-[88px] lg:pt-[124px]';

  return (
    <div className="bg-[#0E0C0A] text-[#FBF8F3]">
      {/* 1. DEDICATED CONTACT US HERO & VERIFIED FACILITIES SUMMARY */}
      <section
        aria-labelledby="contact-page-hero-heading"
        className={`relative overflow-hidden bg-[#0E0C0A] text-[#FBF8F3] pb-16 lg:pb-20 border-b border-[#E6C98B]/20 ${topPadClass}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_15%,rgba(15,59,51,0.42)_0%,rgba(14,12,10,0)_55%)]"
        />

        <div className="relative z-10 max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-10">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-8"
            >
              <p className="type-eyebrow text-[#E6C98B] font-semibold mb-3">
                Showroom, Factory &amp; Direct Telephone Desk
              </p>
              <h1
                id="contact-page-hero-heading"
                className="type-hero font-semibold text-[#FBF8F3] mb-5"
              >
                Contact{' '}
                <span className="italic font-medium text-[#E6C98B]">DoorsWorld</span>
              </h1>
              <p className="type-body text-[#F1E8DA]/90 max-w-[56ch]">
                Visit our Mohali Master Gallery to inspect solid teakwood doors, PU finishes, veneers, KKK kitchen shutters, and wardrobes firsthand, or reach our sales and factory coordination desk directly.
              </p>
            </motion.div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3">
              <a
                href={buildWhatsAppUrl(
                  `Hello ${BUSINESS_INFO.contactPerson}, I would like to connect with the DoorsWorld team regarding doors, modular kitchens, or wardrobes.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] inline-flex items-center justify-center gap-2.5 bg-[#B8733B] hover:bg-[#E6C98B] text-[#FBF8F3] hover:text-[#0E0C0A] text-xs uppercase tracking-[0.18em] font-semibold px-6 py-3.5 rounded-[4px] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp Instant Desk</span>
              </a>
              <a
                href={BUSINESS_INFO.masterGallery.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] inline-flex items-center justify-center gap-2 border border-[#E6C98B]/50 hover:border-[#E6C98B] bg-[#0F3B33]/80 text-[#FBF8F3] text-xs uppercase tracking-[0.18em] font-medium px-6 py-3.5 rounded-[4px] transition-colors whitespace-nowrap"
              >
                <Navigation className="w-4 h-4 text-[#E6C98B]" aria-hidden="true" />
                <span>Mohali Master Gallery Map</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Showroom Pin Card */}
            <div className="bg-[#1C1511] border border-[#E6C98B]/25 rounded-[4px] p-6 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-[#E6C98B] mb-2">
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
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] font-semibold text-[#E6C98B] hover:text-[#FBF8F3] underline decoration-[#E6C98B]/40 underline-offset-4"
              >
                <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Open Verified Google Maps Pin</span>
              </a>
            </div>

            {/* Factory Card */}
            <div className="bg-[#1C1511] border border-[#E6C98B]/25 rounded-[4px] p-6 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-[#E6C98B] mb-2">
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
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] font-semibold text-[#E6C98B] hover:text-[#FBF8F3] underline decoration-[#E6C98B]/40 underline-offset-4"
              >
                <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Factory Directions</span>
              </a>
            </div>

            {/* Phones, Email & Hours Card */}
            <div className="bg-[#1C1511] border border-[#E6C98B]/25 rounded-[4px] p-6 space-y-2.5 text-sm">
              <p className="type-eyebrow text-[#E6C98B] font-semibold">Direct Contact</p>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#E6C98B]" aria-hidden="true" />
                <a
                  href={BUSINESS_INFO.landline.href}
                  className="font-semibold text-[#FBF8F3] hover:text-[#E6C98B] tabular-nums"
                >
                  {BUSINESS_INFO.landline.display}
                </a>
                <span className="text-[11px] text-[#8A7F73]">(Landline)</span>
              </div>
              <div className="flex flex-wrap gap-x-3 gap-y-1 pl-5">
                {BUSINESS_INFO.mobileNumbers.map((num) => (
                  <a
                    key={num.href}
                    href={num.href}
                    className="font-semibold text-[#F1E8DA] hover:text-[#E6C98B] tabular-nums"
                  >
                    {num.display}
                  </a>
                ))}
              </div>
              <div className="flex items-center gap-2 pt-1">
                <Mail className="w-3.5 h-3.5 text-[#E6C98B] shrink-0" aria-hidden="true" />
                <a
                  href={BUSINESS_INFO.emailHref}
                  className="text-xs font-semibold text-[#E6C98B] hover:text-[#FBF8F3] break-all"
                >
                  {BUSINESS_INFO.email}
                </a>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#8A7F73]">
                <Clock className="w-3.5 h-3.5 text-[#E6C98B]" aria-hidden="true" />
                <span>{BUSINESS_INFO.hours}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. EMBEDDED MAP & ENQUIRY FORM */}
      <ContactSection preselectedDoorType={preselectedDoorType} />
      <div id="footer-visibility-sentinel" className="h-px w-full pointer-events-none" />
    </div>
  );
}
