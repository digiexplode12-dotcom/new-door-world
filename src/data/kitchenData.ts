export interface KitchenCollectionItem {
  id: string;
  numeral: string;
  title: string;
  subtitle: string;
  description: string;
  finishNote: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export type CabinetDoorCategory =
  | 'All'
  | 'Contemporary'
  | 'Craftsman'
  | 'Traditional'
  | 'Tudor'
  | 'French'
  | 'Rustic'
  | 'PU Lacquer'
  | 'Inset & Shaker'
  | 'Popular Series';

export interface CabinetDoorModel {
  id: string;
  code: string;
  name: string;
  category: Exclude<CabinetDoorCategory, 'All'>;
  finishNote: string;
  image: string;
  imageAlt: string;
}

export interface KitchenLayoutItem {
  id: string;
  title: string;
  codeLabel: string;
  summary: string;
  bestFor: string;
  image: string;
  imageAlt: string;
}

export interface KitchenFinishSystem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  catalogueRef: string;
  sampleImage: string;
  sampleAlt: string;
}

export type ColourGroupName =
  | 'Ivory & Whites'
  | 'Sage Green'
  | 'Grey'
  | 'Navy'
  | 'Warm Neutrals'
  | 'Natural Wood';

export interface KitchenColourShade {
  name: string;
  group: ColourGroupName;
  hex: string;
  finishPairing: string;
  referenceImage: string;
  referenceAlt: string;
}

export interface KitchenHardwareItem {
  id: string;
  numeral: string;
  title: string;
  description: string;
  catalogueHighlight: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export interface KitchenGalleryPhoto {
  id: string;
  title: string;
  style: string;
  layout: string;
  caption: string;
  frameSize: 'panoramic' | 'portrait' | 'landscape';
  image: string;
  imageAlt: string;
}

export interface KitchenCraftsmanshipPillar {
  number: string;
  title: string;
  description: string;
}

export interface KitchenHeroSlide {
  id: string;
  label: string;
  collectionTag: string;
  image: string;
  imageAlt: string;
}

export const KITCHEN_HERO = {
  eyebrow: 'DOORSWORLD KITCHENS · MOHALI & YAMUNA NAGAR',
  headlineLine1: 'Exceptional Kitchens.',
  headlineLine2: 'Extraordinary Living.',
  description:
    'European-inspired design, refined craftsmanship and personalised spaces created around your lifestyle.',
  primaryCta: 'Explore Kitchen Collections',
  secondaryCta: 'Book a Design Consultation',
  slides: [
    {
      id: 'hero-sage',
      label: '01 · European Sage Island',
      collectionTag: 'European Style Kitchens · Brushed Brass & Matte Lacquer',
      image: '/images/kitchens/hero-sage-island.webp',
      imageAlt:
        'European-style sage green island kitchen with warm timber flooring, marble waterfall island, and brass hardware',
    },
    {
      id: 'hero-modern',
      label: '02 · Modern Pure White',
      collectionTag: 'Modern Contemporary · Glass Uppers & Oak Shelving',
      image: '/images/kitchens/hero-modern-white-island.webp',
      imageAlt:
        'Contemporary white handle-pull modular kitchen with glass display uppers, oak shelving, and tall appliance tower',
    },
    {
      id: 'hero-classic',
      label: '03 · Classic Heritage Suite',
      collectionTag: 'Classic Kitchens · Glazed Uppers & Raised Panel Doors',
      image: '/images/kitchens/kitchen-classic-white-island.webp',
      imageAlt:
        'Classic white kitchen featuring glazed overhead cabinetry, turned island joinery, and brass pendant lighting',
    },
  ] as KitchenHeroSlide[],
} as const;

export const KITCHEN_COLLECTIONS: KitchenCollectionItem[] = [
  {
    id: 'european-style',
    numeral: '01',
    title: 'European Style Kitchens',
    subtitle: 'Proportioned Joinery & Quiet Symmetry',
    description:
      'Refined frameless and inset kitchen elevations pairing architectural mouldings, tall pantry towers, and effortless daily ergonomics.',
    finishNote: 'PU Lacquer · Matte Satin',
    image: '/images/kitchens/hero-sage-island.webp',
    imageAlt:
      'European-style sage kitchen with central marble-topped island and wide base drawers',
    featured: true,
  },
  {
    id: 'classic-kitchens',
    numeral: '02',
    title: 'Classic Kitchens',
    subtitle: 'Heritage Stile & Rail Silhouettes',
    description:
      'Bevelled raised-panel shutters, ornamental cornice crowns, and glazed crockery uppers designed for enduring warmth.',
    finishNote: 'Raised Panel · Brushed Brass',
    image: '/images/kitchens/kitchen-classic-white-island.webp',
    imageAlt:
      'Classic white kitchen featuring glazed overhead cabinetry and multi-seater central island',
  },
  {
    id: 'modern-contemporary',
    numeral: '03',
    title: 'Modern Contemporary Kitchens',
    subtitle: 'Clean Lines & Contrast Finishes',
    description:
      'Streamlined drawer banks, geometric splashbacks, integrated appliance housings, and balanced open-and-closed shelving.',
    finishNote: 'Smooth Shaker & Slab Fronts',
    image: '/images/kitchens/hero-modern-white-island.webp',
    imageAlt:
      'Contemporary white and timber kitchen with integrated double oven and black pulls',
  },
  {
    id: 'modular-island',
    numeral: '04',
    title: 'Modular Island Kitchens',
    subtitle: 'Social Central Workspaces',
    description:
      'Generous island counters combining deep pot drawers, prep surfaces, and bar seating tailored for open-plan residences.',
    finishNote: 'Dual-Tone Island Configurations',
    image: '/images/kitchens/kitchen-navy-brass-island.webp',
    imageAlt:
      'Deep navy modular island kitchen paired with brass pendant lanterns and timber floors',
  },
  {
    id: 'pu-acrylic',
    numeral: '05',
    title: 'PU Lacquer and Acrylic Kitchens',
    subtitle: 'Seamless Depth & High-Definition Sheen',
    description:
      'Uniform spray-applied PU-pigment coatings and crisp reflective or velvety matte acrylic faces engineered for daily durability.',
    finishNote: 'PU-Pigment & Acrylic Surfaces',
    image: '/images/kitchens/kitchen-two-tone-taupe-tall.webp',
    imageAlt:
      'Two-tone taupe and ivory tall-unit kitchen finished with seamless matte lacquer shutters',
  },
  {
    id: 'laminate-kitchens',
    numeral: '06',
    title: 'Laminate Kitchens',
    subtitle: 'Tactile Timber Grains & Resilient Prep',
    description:
      'Practical scratch-resistant architectural laminates pairing warm oak open shelves with calm matte cabinet tones.',
    finishNote: 'High-Pressure Textured Laminates',
    image: '/images/kitchens/kitchen-white-oak-shelves.webp',
    imageAlt:
      'Compact kitchen combining warm timber floating shelves and crisp laminated cabinetry',
  },
  {
    id: 'customised-designer',
    numeral: '07',
    title: 'Customised Designer Kitchens',
    subtitle: 'Tailored Profiles & Statement Millwork',
    description:
      'Floor-to-ceiling cabinetry built around exact room dimensions, custom medallion islands, and architectural range hoods.',
    finishNote: 'Made-to-Measure Cabinetry',
    image: '/images/kitchens/kitchen-glass-grey-island.webp',
    imageAlt:
      'Customised muted green-grey designer kitchen with lit vitrine cabinetry and custom canopy hood',
  },
  {
    id: 'glass-illuminated',
    numeral: '08',
    title: 'Glass and Illuminated Cabinets',
    subtitle: 'Climber Wall Units & Linear Lighting',
    description:
      'Alu-framed tempered glass display cabinets, cross-mullion vitrines, and integrated warm LED strips that brighten prep counters.',
    finishNote: 'Direct & Indirect LED Channels',
    image: '/images/kitchens/kitchen-climber-led-glass.webp',
    imageAlt:
      'Illuminated upper glass wall units with warm vertical LED framing over marble counter',
  },
];

export const CABINET_CATEGORIES: CabinetDoorCategory[] = [
  'All',
  'Contemporary',
  'Craftsman',
  'Traditional',
  'Tudor',
  'French',
  'Rustic',
  'PU Lacquer',
  'Inset & Shaker',
  'Popular Series',
];

export const CABINET_DOOR_MODELS: CabinetDoorModel[] = [
  // Contemporary (KKK-104..106)
  {
    id: 'kkk-104',
    code: 'KKK-104',
    name: 'Contemporary Clean Shaker',
    category: 'Contemporary',
    finishNote: 'Flush-recessed center panel with clean timber framing',
    image: '/images/kitchens/doors/kkk-104.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-104 Contemporary Clean Shaker in warm wood finish',
  },
  {
    id: 'kkk-105',
    code: 'KKK-105',
    name: 'Contemporary Slim Stile',
    category: 'Contemporary',
    finishNote: 'Proportioned wide-stile profile for base & tall cabinets',
    image: '/images/kitchens/doors/kkk-105.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-105 Contemporary Slim Stile',
  },
  {
    id: 'kkk-106',
    code: 'KKK-106',
    name: 'Contemporary Twin Rail',
    category: 'Contemporary',
    finishNote: 'Double vertical stiles suited to tall pantry shutters',
    image: '/images/kitchens/doors/kkk-106.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-106 Contemporary Twin Rail',
  },

  // Craftsman (KKK-107..109)
  {
    id: 'kkk-107',
    code: 'KKK-107',
    name: 'Craftsman Mullion Frame',
    category: 'Craftsman',
    finishNote: 'Open-lite preparation frame for frosted or clear glass',
    image: '/images/kitchens/doors/kkk-107.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-107 Craftsman Mullion Frame',
  },
  {
    id: 'kkk-108',
    code: 'KKK-108',
    name: 'Craftsman Vertical Plank',
    category: 'Craftsman',
    finishNote: 'Beaded vertical tongue-and-groove center detail',
    image: '/images/kitchens/doors/kkk-108.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-108 Craftsman Vertical Plank',
  },
  {
    id: 'kkk-109',
    code: 'KKK-109',
    name: 'Craftsman Divided Lite',
    category: 'Craftsman',
    finishNote: 'Ten-lite architectural grid glass frame',
    image: '/images/kitchens/doors/kkk-109.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-109 Craftsman Divided Lite',
  },

  // Traditional (KKK-110..112)
  {
    id: 'kkk-110',
    code: 'KKK-110',
    name: 'Traditional Step Panel',
    category: 'Traditional',
    finishNote: 'Classic stepped inner moulding around solid timber field',
    image: '/images/kitchens/doors/kkk-110.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-110 Traditional Step Panel',
  },
  {
    id: 'kkk-111',
    code: 'KKK-111',
    name: 'Traditional Arch Rail',
    category: 'Traditional',
    finishNote: 'Gentle top arch profile for balanced classic kitchens',
    image: '/images/kitchens/doors/kkk-111.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-111 Traditional Arch Rail',
  },
  {
    id: 'kkk-112',
    code: 'KKK-112',
    name: 'Traditional Double Miter',
    category: 'Traditional',
    finishNote: 'Richly layered frame and drawer front bevel',
    image: '/images/kitchens/doors/kkk-112.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-112 Traditional Double Miter',
  },

  // Tudor (KKK-113..115)
  {
    id: 'kkk-113',
    code: 'KKK-113',
    name: 'Tudor Deep Heritage',
    category: 'Tudor',
    finishNote: 'Deep mahogany tone with chamfered raised center panel',
    image: '/images/kitchens/doors/kkk-113.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-113 Tudor Deep Heritage',
  },
  {
    id: 'kkk-114',
    code: 'KKK-114',
    name: 'Tudor Dark Glaze Trim',
    category: 'Tudor',
    finishNote: 'Warm chestnut panel highlighted with dark perimeter shadow',
    image: '/images/kitchens/doors/kkk-114.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-114 Tudor Dark Glaze Trim',
  },
  {
    id: 'kkk-115',
    code: 'KKK-115',
    name: 'Tudor Espresso Crown',
    category: 'Tudor',
    finishNote: 'Bold recessed framing in deep walnut stain',
    image: '/images/kitchens/doors/kkk-115.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-115 Tudor Espresso Crown',
  },

  // French (KKK-116..118)
  {
    id: 'kkk-116',
    code: 'KKK-116',
    name: 'French Ivory Moulding',
    category: 'French',
    finishNote: 'Crisp painted perimeter beading in luminous off-white',
    image: '/images/kitchens/doors/kkk-116.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-116 French Ivory Moulding',
  },
  {
    id: 'kkk-117',
    code: 'KKK-117',
    name: 'French Charcoal Relief',
    category: 'French',
    finishNote: 'Sculpted inner step profile in deep smoked wood',
    image: '/images/kitchens/doors/kkk-117.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-117 French Charcoal Relief',
  },
  {
    id: 'kkk-118',
    code: 'KKK-118',
    name: 'French Provincial Blue',
    category: 'French',
    finishNote: 'Classic multi-tier French country profile in mineral blue',
    image: '/images/kitchens/doors/kkk-118.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-118 French Provincial Blue',
  },

  // Rustic (KKK-119..121)
  {
    id: 'kkk-119',
    code: 'KKK-119',
    name: 'Rustic Carved Cathedral',
    category: 'Rustic',
    finishNote: 'Double-scroll raised relief panel in aged walnut finish',
    image: '/images/kitchens/doors/kkk-119.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-119 Rustic Carved Cathedral',
  },
  {
    id: 'kkk-120',
    code: 'KKK-120',
    name: 'Rustic Orchard Olive',
    category: 'Rustic',
    finishNote: 'Distinctive organic hue with square stepped stiles',
    image: '/images/kitchens/doors/kkk-120.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-120 Rustic Orchard Olive',
  },
  {
    id: 'kkk-121',
    code: 'KKK-121',
    name: 'Rustic Antiqued Cream',
    category: 'Rustic',
    finishNote: 'Gentle distressed patina over curved top arch',
    image: '/images/kitchens/doors/kkk-121.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-121 Rustic Antiqued Cream',
  },

  // Inset & Shaker Named Series (KKK-122..129 + KKK-136..144)
  {
    id: 'kkk-122',
    code: 'KKK-122',
    name: 'Holland',
    category: 'Inset & Shaker',
    finishNote: 'Crisp minimalist white shaker door with slab-look reveal',
    image: '/images/kitchens/doors/kkk-122.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-122 Holland in crisp white',
  },
  {
    id: 'kkk-123',
    code: 'KKK-123',
    name: 'Craftsman Panel',
    category: 'Inset & Shaker',
    finishNote: 'Soft eucalyptus green flat-panel door and drawer front',
    image: '/images/kitchens/doors/kkk-123.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-123 Craftsman Panel',
  },
  {
    id: 'kkk-124',
    code: 'KKK-124',
    name: 'Homestead Panel - Inset',
    category: 'Inset & Shaker',
    finishNote: 'Flush-fit inset face frame construction with exposed barrel hinges',
    image: '/images/kitchens/doors/kkk-124.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-124 Homestead Panel - Inset',
  },
  {
    id: 'kkk-125',
    code: 'KKK-125',
    name: 'Sierra',
    category: 'Inset & Shaker',
    finishNote: 'Subtle stepped edge trim paired with clean slab drawer header',
    image: '/images/kitchens/doors/kkk-125.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-125 Sierra',
  },
  {
    id: 'kkk-126',
    code: 'KKK-126',
    name: 'Silverton',
    category: 'Inset & Shaker',
    finishNote: 'Warm parchment finish with crisp 90-degree inner reveal',
    image: '/images/kitchens/doors/kkk-126.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-126 Silverton',
  },
  {
    id: 'kkk-127',
    code: 'KKK-127',
    name: 'Bella - Inset',
    category: 'Inset & Shaker',
    finishNote: 'True inset frame paired with bevelled central diamond-panel rise',
    image: '/images/kitchens/doors/kkk-127.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-127 Bella - Inset',
  },
  {
    id: 'kkk-128',
    code: 'KKK-128',
    name: 'Hudson',
    category: 'Inset & Shaker',
    finishNote: 'Ultra-slim shaker border maximizing panel proportion',
    image: '/images/kitchens/doors/kkk-128.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-128 Hudson',
  },
  {
    id: 'kkk-129',
    code: 'KKK-129',
    name: 'Craftsman Beaded Panel',
    category: 'Inset & Shaker',
    finishNote: 'Vertical plank groove inset inside classic shaker rails',
    image: '/images/kitchens/doors/kkk-129.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-129 Craftsman Beaded Panel',
  },
  {
    id: 'kkk-136',
    code: 'KKK-136',
    name: 'Driftwood Timber Shaker',
    category: 'Inset & Shaker',
    finishNote: 'Weathered oak grain in mitered shaker proportion',
    image: '/images/kitchens/doors/kkk-136.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-136 Driftwood Timber Shaker',
  },
  {
    id: 'kkk-137',
    code: 'KKK-137',
    name: 'Charcoal Drift Shaker',
    category: 'Inset & Shaker',
    finishNote: 'Smoked ash grain for dark modern kitchens',
    image: '/images/kitchens/doors/kkk-137.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-137 Charcoal Drift Shaker',
  },
  {
    id: 'kkk-138',
    code: 'KKK-138',
    name: 'Eucalyptus Timber Shaker',
    category: 'Inset & Shaker',
    finishNote: 'Brushed sage wood veneer look with recessed center panel',
    image: '/images/kitchens/doors/kkk-138.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-138 Eucalyptus Timber Shaker',
  },
  {
    id: 'kkk-139',
    code: 'KKK-139',
    name: 'Mist Pale Shaker',
    category: 'Inset & Shaker',
    finishNote: 'Soft pastel celadon wash over smooth grained frame',
    image: '/images/kitchens/doors/kkk-139.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-139 Mist Pale Shaker',
  },
  {
    id: 'kkk-140',
    code: 'KKK-140',
    name: 'Arctic Solid White Shaker',
    category: 'Inset & Shaker',
    finishNote: 'Pure bright matte white flat center shutter',
    image: '/images/kitchens/doors/kkk-140.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-140 Arctic Solid White Shaker',
  },
  {
    id: 'kkk-141',
    code: 'KKK-141',
    name: 'Alabaster Satin Shaker',
    category: 'Inset & Shaker',
    finishNote: 'Warm off-white matte shutter suited to sunlit kitchens',
    image: '/images/kitchens/doors/kkk-141.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-141 Alabaster Satin Shaker',
  },
  {
    id: 'kkk-142',
    code: 'KKK-142',
    name: 'Greige Matte Shaker',
    category: 'Inset & Shaker',
    finishNote: 'Balanced stone-grey matte finish for understated joinery',
    image: '/images/kitchens/doors/kkk-142.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-142 Greige Matte Shaker',
  },
  {
    id: 'kkk-143',
    code: 'KKK-143',
    name: 'Slate Matte Shaker',
    category: 'Inset & Shaker',
    finishNote: 'Architectural grey-green matte finish for islands & base units',
    image: '/images/kitchens/doors/kkk-143.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-143 Slate Matte Shaker',
  },
  {
    id: 'kkk-144',
    code: 'KKK-144',
    name: 'Obsidian Grain Shaker',
    category: 'Inset & Shaker',
    finishNote: 'Charred dark wood texture with fine grain striations',
    image: '/images/kitchens/doors/kkk-144.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-144 Obsidian Grain Shaker',
  },

  // PU Lacquer Series
  {
    id: 'pu-01',
    code: 'PU-01',
    name: 'PU Raised Panel · Antique Pearl',
    category: 'PU Lacquer',
    finishNote: 'Catalogue PU-Pigment raised panel with glazed shadow line',
    image: '/images/kitchens/doors/pu-01.webp',
    imageAlt: 'PU-Pigment raised panel cabinet shutter in Antique Pearl',
  },
  {
    id: 'pu-02',
    code: 'PU-02',
    name: 'PU Raised Panel · Satin Dove',
    category: 'PU Lacquer',
    finishNote: 'Uniform PU lacquer build with clean stepped outer moulding',
    image: '/images/kitchens/doors/pu-02.webp',
    imageAlt: 'PU-Pigment raised panel cabinet shutter in Satin Dove',
  },
  {
    id: 'pu-05',
    code: 'PU-05',
    name: 'PU Beaded Panel · Pure White',
    category: 'PU Lacquer',
    finishNote: 'Vertical plank-grooved PU shutter matching KKK-101 to KKK-103 palette tones',
    image: '/images/kitchens/doors/pu-05.webp',
    imageAlt: 'PU-Pigment beaded panel cabinet shutter in Pure White',
  },
  {
    id: 'pu-08',
    code: 'PU-08',
    name: 'PU Beaded Panel · Pewter Grey',
    category: 'PU Lacquer',
    finishNote: 'Muted pewter matte PU coating with grooved inner slats',
    image: '/images/kitchens/doors/pu-08.webp',
    imageAlt: 'PU-Pigment beaded panel cabinet shutter in Pewter Grey',
  },
  {
    id: 'kkk-130',
    code: 'KKK-130',
    name: 'Mineral Grey Raised Glaze',
    category: 'PU Lacquer',
    finishNote: 'Fine brushed perimeter line over mineral grey raised centre',
    image: '/images/kitchens/doors/kkk-130.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-130 Mineral Grey Raised Glaze',
  },
  {
    id: 'kkk-131',
    code: 'KKK-131',
    name: 'Espresso Recessed Stile',
    category: 'PU Lacquer',
    finishNote: 'Deep dark cocoa stain with recessed flat inner square',
    image: '/images/kitchens/doors/kkk-131.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-131 Espresso Recessed Stile',
  },
  {
    id: 'kkk-132',
    code: 'KKK-132',
    name: 'Chantilly Accent Frame',
    category: 'PU Lacquer',
    finishNote: 'Soft bone paint with contrasting dark hairline groove',
    image: '/images/kitchens/doors/kkk-132.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-132 Chantilly Accent Frame',
  },
  {
    id: 'kkk-133',
    code: 'KKK-133',
    name: 'Taupe Glazed Shaker',
    category: 'PU Lacquer',
    finishNote: 'Brushed bronze-taupe glaze with fine highlighted bevel',
    image: '/images/kitchens/doors/kkk-133.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-133 Taupe Glazed Shaker',
  },
  {
    id: 'kkk-134',
    code: 'KKK-134',
    name: 'Linen Clean Shaker',
    category: 'PU Lacquer',
    finishNote: 'Soft off-white clean square stile and recessed drawer face',
    image: '/images/kitchens/doors/kkk-134.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-134 Linen Clean Shaker',
  },
  {
    id: 'kkk-135',
    code: 'KKK-135',
    name: 'Sage Contrast Border',
    category: 'PU Lacquer',
    finishNote: 'Subtle eucalyptus door framed with crisp black perimeter line',
    image: '/images/kitchens/doors/kkk-135.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-135 Sage Contrast Border',
  },
  {
    id: 'kkk-145',
    code: 'KKK-145',
    name: 'Antique Glazed Ivory',
    category: 'PU Lacquer',
    finishNote: 'Artisanal glaze along raised multi-tier trim',
    image: '/images/kitchens/doors/kkk-145.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-145 Antique Glazed Ivory',
  },
  {
    id: 'kkk-147',
    code: 'KKK-147',
    name: 'Olive Matte Mitered',
    category: 'PU Lacquer',
    finishNote: 'Botanical olive matte shutter with clean slab drawer header',
    image: '/images/kitchens/doors/kkk-147.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-147 Olive Matte Mitered',
  },
  {
    id: 'kkk-150',
    code: 'KKK-150',
    name: 'Pure Snow Raised Panel',
    category: 'PU Lacquer',
    finishNote: 'High-clarity white stepped raised panel profile',
    image: '/images/kitchens/doors/kkk-150.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-150 Pure Snow Raised Panel',
  },
  {
    id: 'kkk-151',
    code: 'KKK-151',
    name: 'Jet Matte Step Panel',
    category: 'PU Lacquer',
    finishNote: 'Smooth matte black raised cabinet front',
    image: '/images/kitchens/doors/kkk-151.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-151 Jet Matte Step Panel',
  },
  {
    id: 'kkk-155',
    code: 'KKK-155',
    name: 'Ebony Heritage Distressed',
    category: 'PU Lacquer',
    finishNote: 'Deep onyx satin frame with rubbed antique highlights',
    image: '/images/kitchens/doors/kkk-155.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-155 Ebony Heritage Distressed',
  },

  // Popular Wood / Cabinet Shutter Styles (KKK-157..175)
  {
    id: 'kkk-157',
    code: 'KKK-157',
    name: 'Arched Lattice Mullion',
    category: 'Popular Series',
    finishNote: 'Diamond-lattice ventilated upper display door in cherry tone',
    image: '/images/kitchens/doors/kkk-157.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-157 Arched Lattice Mullion',
  },
  {
    id: 'kkk-158',
    code: 'KKK-158',
    name: 'Square Lattice Vitrine',
    category: 'Popular Series',
    finishNote: 'Rectangular diagonal lattice frame for showcase cabinetry',
    image: '/images/kitchens/doors/kkk-158.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-158 Square Lattice Vitrine',
  },
  {
    id: 'kkk-160',
    code: 'KKK-160',
    name: 'Ventilated Horizontal Louver',
    category: 'Popular Series',
    finishNote: 'Slatted timber louver door ideal for pantry & appliance zones',
    image: '/images/kitchens/doors/kkk-160.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-160 Ventilated Horizontal Louver',
  },
  {
    id: 'kkk-162',
    code: 'KKK-162',
    name: 'Warm Chestnut Arch',
    category: 'Popular Series',
    finishNote: 'Curved cathedral upper panel in satin reddish walnut stain',
    image: '/images/kitchens/doors/kkk-162.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-162 Warm Chestnut Arch',
  },
  {
    id: 'kkk-164',
    code: 'KKK-164',
    name: 'Botanical Relief Carver',
    category: 'Popular Series',
    finishNote: 'Subtle carved centerpiece motif on solid olive-ash frame',
    image: '/images/kitchens/doors/kkk-164.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-164 Botanical Relief Carver',
  },
  {
    id: 'kkk-166',
    code: 'KKK-166',
    name: 'Golden Ash Cathedral',
    category: 'Popular Series',
    finishNote: 'Pronounced ash timber grain with raised cathedral curve',
    image: '/images/kitchens/doors/kkk-166.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-166 Golden Ash Cathedral',
  },
  {
    id: 'kkk-167',
    code: 'KKK-167',
    name: 'Dark Espresso Bevel',
    category: 'Popular Series',
    finishNote: 'Deep dark walnut stain with deep square bevelled center',
    image: '/images/kitchens/doors/kkk-167.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-167 Dark Espresso Bevel',
  },
  {
    id: 'kkk-170',
    code: 'KKK-170',
    name: 'Natural Oak Soft Curve',
    category: 'Popular Series',
    finishNote: 'Balanced medium-oak tone with recessed arch moulding',
    image: '/images/kitchens/doors/kkk-170.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-170 Natural Oak Soft Curve',
  },
  {
    id: 'kkk-173',
    code: 'KKK-173',
    name: 'Whitewashed Ash Heritage',
    category: 'Popular Series',
    finishNote: 'Chalky Nordic-ash grain accentuating textured wood relief',
    image: '/images/kitchens/doors/kkk-173.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-173 Whitewashed Ash Heritage',
  },
  {
    id: 'kkk-175',
    code: 'KKK-175',
    name: 'Honest Timber Shaker',
    category: 'Popular Series',
    finishNote: 'Clean square stiles in warm satin golden teak-oak tone',
    image: '/images/kitchens/doors/kkk-175.webp',
    imageAlt: 'Kitchen cabinet shutter model KKK-175 Honest Timber Shaker',
  },
];

export const KITCHEN_CRAFTSMANSHIP_PILLARS: KitchenCraftsmanshipPillar[] = [
  {
    number: '01',
    title: 'Personalised Kitchen Planning',
    description:
      'Floorplans mapped around your daily cooking sequence, wet-dry counter separation, and built-in appliance dimensions.',
  },
  {
    number: '02',
    title: 'Refined Cabinet Profiles',
    description:
      'Consistent stile proportions across Contemporary Shaker, Inset, Raised Heritage, French, and PU-Pigment shutter series.',
  },
  {
    number: '03',
    title: 'Carefully Selected Finishes',
    description:
      'Balanced combinations of PU lacquer, high-clarity acrylic, tactile laminates, and natural wood appearances selected in person.',
  },
  {
    number: '04',
    title: 'Functional Storage Solutions',
    description:
      'Deep full-extension drawers, highboard pantry units, blind-corner organizers, and tailored tall appliance housings.',
  },
  {
    number: '05',
    title: 'Attention to Detail',
    description:
      'Coordinated metallic pulls, crisp cornice alignment, concealed worktop illumination, and clean perimeter reveal lines.',
  },
];

export const KITCHEN_LAYOUTS: KitchenLayoutItem[] = [
  {
    id: 'straight',
    title: 'Straight Kitchens',
    codeLabel: 'Single-Wall Efficiency',
    summary:
      'Linear base, wall, and full-height appliance cabinets aligned along one uninterrupted architectural wall for apartments and compact floorplans.',
    bestFor: 'Studio Layouts · Galley Extensions · Narrow Floorplans',
    image: '/images/kitchens/kitchen-two-tone-taupe-tall.webp',
    imageAlt:
      'Straight single-wall modular kitchen with tall oven tower, overhead storage, and integrated LED strip',
  },
  {
    id: 'l-shaped',
    title: 'L-Shaped Kitchens',
    codeLabel: 'Dual-Wall Triangle',
    summary:
      'Two perpendicular cabinet runs meeting cleanly at an accessible corner zone, leaving open circulation for family dining tables.',
    bestFor: 'Open Apartments · Corner Windows · Casual Dining',
    image: '/images/kitchens/kitchen-powder-blue-oven.webp',
    imageAlt:
      'L-shaped modular kitchen in powder mist finish with tall built-in microwave and oven tower',
  },
  {
    id: 'u-shaped',
    title: 'U-Shaped Kitchens',
    codeLabel: 'Three-Wall Wraparound',
    summary:
      'Three contiguous preparation counters wrapping the cook with high-capacity corner drawers, upper glass vitrines, and ample worktop space.',
    bestFor: 'Large Family Homes · Heavy Daily Cooking · High Storage',
    image: '/images/kitchens/kitchen-u-shape-cross-glass.webp',
    imageAlt:
      'U-shaped grey traditional kitchen with timber worktops and illuminated cross-mullion glass cabinets',
  },
  {
    id: 'island',
    title: 'Island Kitchens',
    codeLabel: 'Architectural Centerpiece',
    summary:
      'Perimeter tall-unit and wet walls paired with a sculptural central island hosting prep sinks, deep pot drawers, and integrated bar seating.',
    bestFor: 'Villas · Open Living Plans · Entertaining Spaces',
    image: '/images/kitchens/kitchen-charcoal-marble-island.webp',
    imageAlt:
      'Charcoal grey modular island kitchen topped with marble counter and black bar stools',
  },
];

export const KITCHEN_FINISH_SYSTEMS: KitchenFinishSystem[] = [
  {
    id: 'pu-lacquer',
    name: 'PU Lacquer',
    tagline: 'Multi-Coat Smooth Architectural Coating',
    description:
      'Precision spray-finished PU-pigment panels offering tight edge wrapping, bevelled relief definition, and silky matte or glossy clarity across KKK-101 to KKK-103 and raised profiles.',
    catalogueRef: 'European PU Series · KKK-101 to KKK-103 & Raised Profiles',
    sampleImage: '/images/kitchens/kitchen-classic-white-island.webp',
    sampleAlt: 'Classic white PU lacquered cabinetry with smooth stepped bevelled panel details',
  },
  {
    id: 'acrylic',
    name: 'Acrylic',
    tagline: 'Luminous Glass-Like Clarity & Depth',
    description:
      'Sleek acrylic-bonded shutters delivering modern reflectance for brighter architectural kitchens and smooth wipe-clean vertical surfaces.',
    catalogueRef: 'Contemporary Flat & Two-Tone Configurations',
    sampleImage: '/images/kitchens/hero-modern-white-island.webp',
    sampleAlt: 'Modern acrylic-finished bright white modular cabinetry paired with oak wall shelves',
  },
  {
    id: 'laminate',
    name: 'Laminate',
    tagline: 'Tactile Grains & Resilient Daily Prep',
    description:
      'Durable decorative laminate faces combining warm timber textures and muted solid tones built for everyday residential cooking.',
    catalogueRef: 'Craftsman, Shaker & Everyday Utility Finishes',
    sampleImage: '/images/kitchens/kitchen-white-oak-shelves.webp',
    sampleAlt: 'Textured woodgrain laminate shelving paired with clean ivory cabinetry',
  },
  {
    id: 'natural-wood',
    name: 'Natural Wood Appearance',
    tagline: 'Warm Timber Veneer & Stained Grain Character',
    description:
      'Oak, ash, chestnut, and warm walnut grain aesthetics tailored to Craftsman mullions, tall pantry frames, and open floating shelves.',
    catalogueRef: 'Popular Wood Series · KKK-157 to KKK-175',
    sampleImage: '/images/kitchens/kitchen-oak-chevron-glass.webp',
    sampleAlt: 'Natural oak timber cabinetry featuring tall mullion vitrine door and crisp counters',
  },
];

export const COLOUR_GROUPS: ColourGroupName[] = [
  'Ivory & Whites',
  'Sage Green',
  'Grey',
  'Navy',
  'Warm Neutrals',
  'Natural Wood',
];

export const KITCHEN_COLOUR_PALETTE: KitchenColourShade[] = [
  // Ivory & Whites
  {
    name: 'Bone Ivory',
    group: 'Ivory & Whites',
    hex: '#F3EFE4',
    finishPairing: 'PU Matte · Heritage Raised Panel',
    referenceImage: '/images/kitchens/kitchen-cream-arched-window.webp',
    referenceAlt: 'Warm ivory and cream kitchen joinery illuminated by arched architectural window',
  },
  {
    name: 'Chantilly Lace',
    group: 'Ivory & Whites',
    hex: '#F4F5EE',
    finishPairing: 'PU Lacquer · High Reflective White',
    referenceImage: '/images/kitchens/hero-modern-white-island.webp',
    referenceAlt: 'Chantilly white modern kitchen with dark hardware accents',
  },
  {
    name: 'White Dove',
    group: 'Ivory & Whites',
    hex: '#EDEFE5',
    finishPairing: 'Soft Satin Shaker · Inset Profiles',
    referenceImage: '/images/kitchens/kitchen-classic-white-island.webp',
    referenceAlt: 'White Dove classic kitchen island and glazed overhead cabinets',
  },
  {
    name: 'Simply White',
    group: 'Ivory & Whites',
    hex: '#F6F7EE',
    finishPairing: 'Acrylic · Pure Crisp Gloss or Matte',
    referenceImage: '/images/kitchens/kitchen-straight-window-white.webp',
    referenceAlt: 'Bright straight-wall white modular kitchen around sunlit window',
  },
  // Sage Green
  {
    name: 'London Sage',
    group: 'Sage Green',
    hex: '#6A837B',
    finishPairing: 'European PU Matte · Brass Hardware',
    referenceImage: '/images/kitchens/hero-sage-island.webp',
    referenceAlt: 'Sage green European island kitchen paired with brushed brass bar handles',
  },
  {
    name: 'Irish Garden',
    group: 'Sage Green',
    hex: '#638087',
    finishPairing: 'Craftsman Shaker · Dual-Tone Uppers',
    referenceImage: '/images/kitchens/kitchen-u-shape-sage-white.webp',
    referenceAlt: 'U-shaped sage green and white kitchen cabinetry',
  },
  {
    name: 'Botanical Eucalyptus',
    group: 'Sage Green',
    hex: '#8FA395',
    finishPairing: 'Muted Satin · Fluted & Glass Framing',
    referenceImage: '/images/kitchens/kitchen-glass-grey-island.webp',
    referenceAlt: 'Soft botanical green-grey island kitchen with lit vitrine cabinetry',
  },
  {
    name: 'Mist Celadon',
    group: 'Sage Green',
    hex: '#BCC7C0',
    finishPairing: 'Pale Timber Wash · Tall Towers',
    referenceImage: '/images/kitchens/kitchen-powder-blue-oven.webp',
    referenceAlt: 'Soft mist-toned modular L-shaped kitchen with tall appliance unit',
  },
  // Grey
  {
    name: 'Classic Gray',
    group: 'Grey',
    hex: '#E1E3DC',
    finishPairing: 'Matte Lacquer · Crisp Worktop Contrast',
    referenceImage: '/images/kitchens/kitchen-greige-compact-island.webp',
    referenceAlt: 'Light grey compact island kitchen with tall drawer bank',
  },
  {
    name: 'Revere Pewter',
    group: 'Grey',
    hex: '#BFC1B7',
    finishPairing: 'Traditional Bevel · Timber Worktops',
    referenceImage: '/images/kitchens/kitchen-u-shape-cross-glass.webp',
    referenceAlt: 'Pewter grey traditional kitchen with timber worktops and glass uppers',
  },
  {
    name: 'Stonehenge',
    group: 'Grey',
    hex: '#646A68',
    finishPairing: 'Charcoal Satin · Built-In Oven Stack',
    referenceImage: '/images/kitchens/kitchen-two-tone-grey-oven.webp',
    referenceAlt: 'Architectural charcoal grey cabinetry paired with warm timber framing',
  },
  {
    name: 'Iron Gate',
    group: 'Grey',
    hex: '#252B30',
    finishPairing: 'Matte Obsidian · Marble Waterfall',
    referenceImage: '/images/kitchens/kitchen-charcoal-marble-island.webp',
    referenceAlt: 'Dark charcoal island kitchen crowned with veined marble stone',
  },
  // Navy
  {
    name: 'Polo Navy',
    group: 'Navy',
    hex: '#162749',
    finishPairing: 'Island Base · Brushed Brass Lanterns',
    referenceImage: '/images/kitchens/kitchen-navy-brass-island.webp',
    referenceAlt: 'Deep navy modular island kitchen accented with brushed brass pendants',
  },
  {
    name: 'Cathedral Blue',
    group: 'Navy',
    hex: '#374254',
    finishPairing: 'Two-Tone Base · Crisp White Uppers',
    referenceImage: '/images/kitchens/kitchen-navy-l-shape.webp',
    referenceAlt: 'Deep indigo base cabinets paired with glazed white wall units',
  },
  {
    name: 'Mediterranean Teal',
    group: 'Navy',
    hex: '#144B57',
    finishPairing: 'Rustic French Island · Turned Posts',
    referenceImage: '/images/kitchens/kitchen-rustic-french-teal.webp',
    referenceAlt: 'Deep Mediterranean teal rustic island beneath timber ceiling beams',
  },
  {
    name: 'Cobblestone Slate',
    group: 'Navy',
    hex: '#6E828C',
    finishPairing: 'Fluted Detail Trim · Sample Swatch',
    referenceImage: '/images/kitchens/finish-fluted-swatches.webp',
    referenceAlt: 'Physical fluted trim and coated cabinet colour swatches',
  },
  // Warm Neutrals
  {
    name: 'Warm Linen',
    group: 'Warm Neutrals',
    hex: '#E3E0D4',
    finishPairing: 'Classic Moulded Front · Brass Pulls',
    referenceImage: '/images/kitchens/kitchen-cream-traditional.webp',
    referenceAlt: 'Warm linen traditional cabinetry with warm wood dining contrast',
  },
  {
    name: 'Accessible Beige',
    group: 'Warm Neutrals',
    hex: '#DCD5CA',
    finishPairing: 'Two-Tone Taupe & Ivory Highboards',
    referenceImage: '/images/kitchens/kitchen-two-tone-taupe-tall.webp',
    referenceAlt: 'Two-tone taupe and ivory tall cabinetry with seamless matte shutters',
  },
  {
    name: 'Cappuccino Greige',
    group: 'Warm Neutrals',
    hex: '#B4B3A9',
    finishPairing: 'Coffered Champagne Island',
    referenceImage: '/images/kitchens/kitchen-led-island-gold.webp',
    referenceAlt: 'Champagne neutral island kitchen with warm linear under-cabinet LEDs',
  },
  {
    name: 'Espresso Truffle',
    group: 'Warm Neutrals',
    hex: '#2C2218',
    finishPairing: 'Deep Walnut Monolith · White Contrast',
    referenceImage: '/images/kitchens/kitchen-espresso-island-led.webp',
    referenceAlt: 'Dark espresso island and canopy hood juxtaposed with crisp white cabinets',
  },
  // Natural Wood
  {
    name: 'Warm Burma Teak',
    group: 'Natural Wood',
    hex: '#B8733B',
    finishPairing: 'Craftsman Mullion & Tall Pantry',
    referenceImage: '/images/kitchens/kitchen-oak-black-pantry.webp',
    referenceAlt: 'Warm teak-toned tall pantry joinery framed with matte black display housing',
  },
  {
    name: 'Natural Ash',
    group: 'Natural Wood',
    hex: '#CDB89B',
    finishPairing: 'Open Floating Ledges · White Cabinets',
    referenceImage: '/images/kitchens/kitchen-white-oak-shelves.webp',
    referenceAlt: 'Natural oak open shelves seamlessly paired with bright modular uppers',
  },
  {
    name: 'Driftwood Oak',
    group: 'Natural Wood',
    hex: '#9E9077',
    finishPairing: 'Diamond Glass Vitrine · Oak Framing',
    referenceImage: '/images/kitchens/kitchen-oak-chevron-glass.webp',
    referenceAlt: 'Driftwood oak tall display vitrine beside crisp white perimeter counters',
  },
  {
    name: 'Aged Chestnut',
    group: 'Natural Wood',
    hex: '#6E351B',
    finishPairing: 'Farmhouse & Heritage Ceiling Contrast',
    referenceImage: '/images/kitchens/kitchen-cream-farmhouse.webp',
    referenceAlt: 'Warm chestnut island base complementing classic cream farmhouse cabinetry',
  },
];

export const KITCHEN_HARDWARE_ITEMS: KitchenHardwareItem[] = [
  {
    id: 'handles-knobs',
    numeral: '01',
    title: 'Handles and Knobs',
    description:
      'Architectural bar pulls, edge profiles, and turned knobs across matte black, champagne bronze, and brushed nickel finishes.',
    catalogueHighlight: 'Modern M32 / S08 / K17 Pull Profiles',
    image: '/images/kitchens/hardware-black-handles.webp',
    imageAlt: 'Selection of matte black architectural bar handles, recessed pulls, and knobs',
    featured: true,
  },
  {
    id: 'brushed-brass',
    numeral: '02',
    title: 'Brushed Brass Hardware',
    description:
      'Warm metallic shell cup pulls, arched handles, and faceted knobs curated for Classic, European, and Sage cabinetry.',
    catalogueHighlight: 'Heritage Brass & Champagne Nickel Boards',
    image: '/images/kitchens/hardware-brass-suite.webp',
    imageAlt: 'Curated brushed brass handles, knobs, and shell pulls mounted for kitchen cabinetry',
    featured: true,
  },
  {
    id: 'glass-wall-units',
    numeral: '03',
    title: 'Glass Wall Units',
    description:
      'Slatted Climber glass shutters and slim aluminium-framed clear and fluted vitrines with smooth opening kinematics.',
    catalogueHighlight: 'Climber Slatted & Framed Glass Uppers',
    image: '/images/kitchens/kitchen-climber-led-glass.webp',
    imageAlt: 'Overhead framed glass wall cabinets with warm internal vertical lighting',
  },
  {
    id: 'internal-pull-outs',
    numeral: '04',
    title: 'Internal Pull-Outs',
    description:
      'Full-extension inner drawers, slim spice and bottle racks, and concealed larder trays maximizing capacity behind clean fronts.',
    catalogueHighlight: 'Full-Access Pantry & Highboard Trays',
    image: '/images/kitchens/kitchen-tall-units-pantry.webp',
    imageAlt: 'Highboard cabinetry fitted with concealed internal pull-out drawers and tall pantry doors',
  },
  {
    id: 'smart-storage',
    numeral: '05',
    title: 'Smart Storage',
    description:
      'Deep pan drawer dividers, corner swing trays, and space-conscious plinth proportions optimizing under-counter utility.',
    catalogueHighlight: 'Space-Optimized Base & Corner Organization',
    image: '/images/kitchens/kitchen-greige-compact-island.webp',
    imageAlt: 'Compact kitchen configuration optimized with deep pan drawers and smart plinth layout',
  },
  {
    id: 'tall-units',
    numeral: '06',
    title: 'Tall Units',
    description:
      'Floor-to-ceiling pantry towers housing built-in ovens, microwaves, and aligned dry storage elevations.',
    catalogueHighlight: 'Highboards & Built-In Appliance Towers',
    image: '/images/kitchens/kitchen-oak-black-pantry.webp',
    imageAlt: 'Tall oak pantry cabinetry paired with matte black framed display housing',
  },
  {
    id: 'shelving-solutions',
    numeral: '07',
    title: 'Shelving Solutions',
    description:
      'Warm open timber ledges and integrated plate niches softening uninterrupted upper cabinet walls.',
    catalogueHighlight: 'Open Timber Ledges & Corner Alcoves',
    image: '/images/kitchens/kitchen-white-oak-shelves.webp',
    imageAlt: 'Warm oak open shelves integrated seamlessly beside white inset wall cabinets',
  },
  {
    id: 'integrated-led',
    numeral: '08',
    title: 'Integrated LED Lighting',
    description:
      'Warm linear task strips recessed beneath wall units alongside soft interior cabinet illumination at dusk.',
    catalogueHighlight: 'Worktop & Interior Showcase Lighting',
    image: '/images/kitchens/kitchen-led-two-tone-black.webp',
    imageAlt: 'Modern two-tone kitchen featuring bright integrated under-cabinet LED task lighting',
  },
];

export const KITCHEN_GALLERY_PHOTOS: KitchenGalleryPhoto[] = [
  {
    id: 'kgal-01',
    title: 'Mint Sage European Island Residence',
    style: 'European Style · PU Lacquer',
    layout: 'Island + Perimeter L',
    caption: 'Brushed brass bar hardware against calm botanical matte doors and veined stone.',
    frameSize: 'panoramic',
    image: '/images/kitchens/hero-sage-island.webp',
    imageAlt: 'Mint sage European kitchen with marble waterfall island and brass bar pulls',
  },
  {
    id: 'kgal-02',
    title: 'Timber Chevron Glass & Natural Oak',
    style: 'Craftsman Wood Finish',
    layout: 'Split Tall Glass Pantry',
    caption: 'Diamond-mullion glass showcase flanked by bright perimeter prep counters.',
    frameSize: 'portrait',
    image: '/images/kitchens/kitchen-oak-chevron-glass.webp',
    imageAlt: 'Natural oak kitchen featuring tall diamond-mullion glass cabinet and crisp white side counters',
  },
  {
    id: 'kgal-03',
    title: 'Espresso Monolith High-Contrast Island',
    style: 'Modern / Contemporary',
    layout: 'Island + Dual Tall Towers',
    caption: 'Bold espresso island elevation balanced by crisp white tall storage runs.',
    frameSize: 'landscape',
    image: '/images/kitchens/kitchen-espresso-island-led.webp',
    imageAlt: 'High-contrast espresso black island and canopy range hood with crisp white uppers',
  },
  {
    id: 'kgal-04',
    title: 'Deep Indigo Base & Crisp White Uppers',
    style: 'Customised Two-Tone',
    layout: 'L-Shaped Courtyard Window',
    caption: 'Glazed upper display doors brightening classic navy base joinery.',
    frameSize: 'portrait',
    image: '/images/kitchens/kitchen-navy-l-shape.webp',
    imageAlt: 'Navy blue base cabinetry paired with glass-front white uppers around apron farmhouse sink',
  },
  {
    id: 'kgal-05',
    title: 'Linear LED Champagne Island',
    style: 'PU Lacquer & Glass',
    layout: 'Grand Dual-Counter Island',
    caption: 'Warm neutral stepped cabinetry lit gently beneath architectural coffers.',
    frameSize: 'panoramic',
    image: '/images/kitchens/kitchen-led-island-gold.webp',
    imageAlt: 'Traditional cream and taupe island kitchen crowned with coffered ceiling and brass hardware',
  },
  {
    id: 'kgal-06',
    title: 'Hexagon Backsplash Contemporary White',
    style: 'Modern / Contemporary',
    layout: 'Straight + Tall Appliance Tower',
    caption: 'Handle-pull clean fronts paired with open oak shelves and stacked oven wall.',
    frameSize: 'landscape',
    image: '/images/kitchens/hero-modern-white-island.webp',
    imageAlt: 'White modular straight kitchen with oak open shelving and built-in black oven stack',
  },
  {
    id: 'kgal-07',
    title: 'Warm Timber Ceiling Rustic Island',
    style: 'Rustic French Edition',
    layout: 'Double Island & Plinth Joinery',
    caption: 'Turned island posts, warm beamwork, and classic mineral teal painted shutters.',
    frameSize: 'landscape',
    image: '/images/kitchens/kitchen-rustic-french-teal.webp',
    imageAlt: 'Rustic teal kitchen island with turned posts, glass vitrine centre, and timber ceiling beams',
  },
  {
    id: 'kgal-08',
    title: 'Cream Arched Window Heritage Suite',
    style: 'Classic European',
    layout: 'L-Shaped Heritage Moulding',
    caption: 'Luminous off-white inset cabinetry framed beneath a classical arch window.',
    frameSize: 'portrait',
    image: '/images/kitchens/kitchen-cream-arched-window.webp',
    imageAlt: 'Cream classic moulded kitchen with corner tall cupboard and curved architectural window',
  },
  {
    id: 'kgal-09',
    title: 'Sculpted Globe Pendant Atelier',
    style: 'Customised Designer Kitchens',
    layout: 'Architectural Island Suite',
    caption: 'Bespoke island proportions anchored by suspended brass and frosted globe fixtures.',
    frameSize: 'landscape',
    image: '/images/kitchens/kitchen-globe-pendant-island.webp',
    imageAlt: 'Designer modular kitchen island lit by warm brass and frosted glass pendant globes',
  },
  {
    id: 'kgal-10',
    title: 'U-Shaped Sage & White Joinery',
    style: 'European Style Kitchens',
    layout: 'U-Shaped Family Kitchen',
    caption: 'Dual-tone botanical lower cabinets balancing airy white perimeter uppers.',
    frameSize: 'landscape',
    image: '/images/kitchens/kitchen-u-shape-sage-white.webp',
    imageAlt: 'U-shaped sage green and white kitchen offering expansive uninterrupted prep worktops',
  },
];

export const KITCHEN_CONSULTATION = {
  eyebrow: 'Bespoke Consultation · Master Gallery, Mohali',
  headline: 'Your Dream Kitchen Starts Here.',
  subheading:
    'Discover a kitchen designed around your space, lifestyle and personal preferences.',
  image: '/images/kitchens/kitchen-globe-pendant-island.webp',
  imageAlt:
    'Architectural DoorsWorld modular kitchen island beneath sculpted brass and opal glass globe pendants',
} as const;

export const KITCHEN_STYLE_FORM_OPTIONS = [
  'European Style Kitchens',
  'Classic Kitchens',
  'Modern Contemporary Kitchens',
  'Modular Island Kitchens',
  'PU Lacquer and Acrylic Kitchens',
  'Laminate Kitchens',
  'Customised Designer Kitchens',
  'Glass and Illuminated Cabinets',
] as const;

export const KITCHEN_LAYOUT_FORM_OPTIONS = [
  'Straight Kitchen',
  'L-Shaped Kitchen',
  'U-Shaped Kitchen',
  'Island Kitchen',
  'Unsure — Need Site Guidance',
] as const;

export const KITCHEN_BUDGET_OPTIONS = [
  'Under ₹3 Lakhs',
  '₹3 – ₹6 Lakhs',
  '₹6 – ₹10 Lakhs',
  '₹10 Lakhs & Above',
  'Bulk / Builder Project Quote',
] as const;
