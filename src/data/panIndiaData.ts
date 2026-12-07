export interface PanIndiaSegment {
  id: 'b2b-dealer' | 'architects' | 'end-users';
  title: string;
  eyebrow: string;
  summary: string;
  offerings: string[];
  ctaLabel: 'Become a Dealer' | 'Architect Enquiry' | 'Visit Our Showroom';
  ctaSubject: string;
}

export interface DealerLocationEntry {
  region: string;
  statusNote: string;
  focus: string;
}

export const PAN_INDIA_SEGMENTS: PanIndiaSegment[] = [
  {
    id: 'b2b-dealer',
    title: 'B2B and Dealer Network',
    eyebrow: 'Segment 01 · Wholesale & Channel Partners',
    summary:
      'Direct factory-to-showroom supply of Main Teakwood Doors, PU Paint Doors, Veneer Doors, Laminate Doors, Modular Kitchens, and Wardrobes with consistent sizing and sample board support.',
    offerings: [
      'Factory-direct wholesale supply from our Yamuna Nagar manufacturing facility',
      'Display sample boards for KKK shutters, fluted profiles, veneers, and hardware',
      'Bulk order dispatch for multi-unit residential towers & regional channel showrooms',
    ],
    ctaLabel: 'Become a Dealer',
    ctaSubject: 'Become a Dealer — B2B Channel Partnership',
  },
  {
    id: 'architects',
    title: 'Architects and Interior Designers Across India',
    eyebrow: 'Segment 02 · Architectural Specification Desk',
    summary:
      'Bespoke millwork execution supporting residential villas, boutique hospitality, and turnkey residences with coordinated interior doors, 50mm teakwood frames, modular kitchens, and wardrobes.',
    offerings: [
      'Custom door heights, 50mm teakwood frame profiles, and sunburst veneer matching',
      'Coordinated PU spray finishes shared between bedroom doors, wardrobes & kitchen fronts',
      'Dedicated material specification consultation and project quotation turnaround',
    ],
    ctaLabel: 'Architect Enquiry',
    ctaSubject: 'Architect & Interior Designer Specification Enquiry',
  },
  {
    id: 'end-users',
    title: 'Showroom and Factory Outlet for End Users',
    eyebrow: 'Segment 03 · Homeowners & Villa Renovators',
    summary:
      'Walk into our Master Gallery in Sector 82, JLPL, Mohali or connect directly with our Yamuna Nagar unit to compare physical wood grains, cabinet shutters, brass locks, and kitchen layouts firsthand.',
    offerings: [
      'Hands-on comparison of timber grades, chaukhats, KKK shutters, and hardware suites',
      'Transparent "Enquire for Price" factory-direct quotations without middlemen markups',
      'Single-home complete packages covering doors, frames, kitchens, and wardrobes',
    ],
    ctaLabel: 'Visit Our Showroom',
    ctaSubject: 'Showroom Visit & Homeowners Project Quote',
  },
];

export const TENTATIVE_DEALER_LOCATIONS: DealerLocationEntry[] = [
  {
    region: 'Himachal Pradesh',
    statusNote: 'Client-mentioned dealer network location (subject to confirmation prior to publication)',
    focus: 'Timber doors, insulated residential frames & custom interiors',
  },
  {
    region: 'Goa',
    statusNote: 'Client-mentioned dealer network location (subject to confirmation prior to publication)',
    focus: 'Coastal villas, PU doors, veneer entrances & modular kitchens',
  },
  {
    region: 'Srinagar',
    statusNote: 'Client-mentioned dealer network location (subject to confirmation prior to publication)',
    focus: 'Solid teakwood entrance doors, classic millwork & fitted wardrobes',
  },
];
