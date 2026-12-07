import { ArrowUpRight, Building2, Compass, Globe2, Store } from 'lucide-react';
import { PAN_INDIA_SEGMENTS, TENTATIVE_DEALER_LOCATIONS } from '../data/panIndiaData';
import { LinkRollText, MagneticButton } from './MagneticButton';

interface HomePanIndiaBandProps {
  onNavigate: (href: string) => void;
}

const SEGMENT_ICONS = [Building2, Compass, Store] as const;

export function HomePanIndiaBand({ onNavigate }: HomePanIndiaBandProps) {
  return (
    <section
      id="pan-india"
      aria-labelledby="home-pan-india-heading"
      className="py-16 lg:py-28 bg-[#0F3B33] text-[#FBF8F3] border-y border-[#E6C98B]/20"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-10 lg:mb-14">
          <div className="lg:col-span-7 space-y-3">
            <div className="inline-flex items-center gap-2 text-[#E6C98B]">
              <Globe2 className="w-4 h-4" aria-hidden="true" />
              <span className="type-eyebrow font-semibold">PAN India Presence</span>
            </div>
            <h2
              id="home-pan-india-heading"
              className="type-h2 font-semibold text-[#FBF8F3]"
            >
              Showroom Roots.{' '}
              <span className="italic font-normal text-[#E6C98B]">
                Nationwide Reach.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5 space-y-4">
            <p className="type-body text-[#F1E8DA]/85">
              Supplying dealers, architects, interior designers, and homeowners directly from our Mohali Master Gallery and Yamuna Nagar manufacturing unit—including developing dealer regions across Himachal Pradesh, Goa, and Srinagar.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/pan-india-presence')}
              className="inline-flex items-center gap-2 type-eyebrow font-semibold text-[#E6C98B] hover:text-[#FBF8F3] border-b border-[#E6C98B]/50 pb-1 transition-colors cursor-pointer"
            >
              <span>Explore PAN India Network</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {PAN_INDIA_SEGMENTS.map((seg, idx) => {
            const Icon = SEGMENT_ICONS[idx] ?? Building2;
            return (
              <div
                key={seg.id}
                className="bg-[#0E0C0A]/45 border border-[#E6C98B]/25 rounded-[4px] p-6 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="font-display text-xl font-semibold text-[#E6C98B] tabular-nums">
                      0{idx + 1}
                    </span>
                    <Icon className="w-5 h-5 text-[#E6C98B]" aria-hidden="true" />
                  </div>
                  <h3 className="type-h3 font-semibold text-[#FBF8F3] mb-2">
                    {seg.title}
                  </h3>
                  <p className="text-sm text-[#F1E8DA]/80 leading-relaxed">
                    {seg.summary}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('/pan-india-presence')}
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] font-semibold text-[#E6C98B] hover:text-[#FBF8F3] transition-colors cursor-pointer self-start pt-2"
                >
                  <span>{seg.ctaLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>

        <div className="bg-[#0E0C0A]/60 border border-[#E6C98B]/25 rounded-[4px] p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="text-xs text-[#F1E8DA]/85 leading-relaxed">
            <span className="text-[#E6C98B] uppercase tracking-[0.16em] font-semibold mr-2">
              Dealer Network Regions:
            </span>
            {TENTATIVE_DEALER_LOCATIONS.map((loc) => loc.region).join(' · ')}{' '}
            <span className="text-[#8A7F73]">
              (Locations noted by client — subject to final confirmation)
            </span>
          </div>

          <MagneticButton
            onClick={() => onNavigate('/pan-india-presence')}
            wrapperClassName="shrink-0 inline-block"
            className="min-h-[44px] inline-flex items-center justify-center gap-2 bg-[#B8733B] hover:bg-[#E6C98B] text-[#FBF8F3] hover:text-[#0E0C0A] text-xs uppercase tracking-[0.18em] font-semibold px-5 py-2.5 rounded-[4px] transition-colors cursor-pointer whitespace-nowrap"
          >
            <LinkRollText text="Become a Dealer / Architect Desk" />
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
