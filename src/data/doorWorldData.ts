export type AppRoute =
  | '/'
  | '/about-us'
  | '/categories'
  | '/categories/main-teakwood-doors'
  | '/categories/pu-paint-doors'
  | '/categories/veneer-doors'
  | '/categories/laminate-doors'
  | '/categories/modular-kitchens'
  | '/categories/wardrobes'
  | '/gallery'
  | '/pan-india-presence'
  | '/contact-us'
  | '/admin/media';

export interface NavDropdownItem {
  label: string;
  href: string;
  subtitle?: string;
}

export interface NavLinkItem {
  label: string;
  href: string;
  sectionId: string;
  numeral: string;
  dropdown?: NavDropdownItem[];
}

export interface CollectionCategory {
  id: string;
  numeral: string;
  title: string;
  woodSpec: string;
  description: string;
  image: string;
  imageAlt: string;
  href: AppRoute;
}

export interface WoodFinishOption {
  id: string;
  name: 'Teak' | 'Walnut' | 'Oak' | 'Wenge' | 'Ash';
  swatchHex: string;
  gradeNote: string;
  filterCss: string;
  tintOverlay: string;
}

export interface DoorStyleOption {
  id: string;
  name: 'Panel' | 'Flush' | 'Carved' | 'Fluted';
  tagline: string;
  image: string;
  imageAlt: string;
}

export interface DoorSizeOption {
  id: 'standard' | 'custom';
  name: 'Standard' | 'Custom';
  dimensions: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Entrance' | 'Interior' | 'Carved & Veneer' | 'Frames & Hardware';
  finish: string;
  sizeClass: 'tall' | 'wide' | 'portrait';
  parallaxSpeed: number;
  image: string;
  imageAlt: string;
}

export interface BenefitItem {
  number: string;
  title: string;
  description: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  location: string;
  projectType: string;
  rating: number;
  comment: string;
}

export const THEME_CONFIG = {
  colors: {
    ink: '#0E0C0A',
    espresso: '#1C1511',
    teak: '#B8733B',
    gold: '#E6C98B',
    ivory: '#FBF8F3',
    sand: '#F1E8DA',
    emeraldDeep: '#0F3B33',
    emeraldLight: '#1B5C4F',
    muted: '#8A7F73',
  },
} as const;

export const BUSINESS_INFO = {
  name: 'Door World',
  category: 'Wholesaler of all kinds of wooden doors and accessories',
  contactPerson: 'DoorsWorld Desk',
  phoneDisplay: '+91 98120 05418',
  phoneIntl: '+91 98120 05418',
  phoneHref: 'tel:+919812005418',
  whatsappNumber: '919812005418',
  whatsappBaseUrl: 'https://wa.me/919812005418',
  email: 'info@kumarkitchenking.com',
  emailHref: 'mailto:info@kumarkitchenking.com',
  landline: {
    label: 'Landline',
    display: '+91 172 2912765',
    href: 'tel:+911722912765',
  },
  mobileNumbers: [
    { display: '+91 98120 05418', href: 'tel:+919812005418' },
    { display: '+91 93159 15000', href: 'tel:+919315915000' },
    { display: '+91 90560 02657', href: 'tel:+919056002657' },
  ] as const,
  masterGallery: {
    label: 'Master Gallery',
    address: 'Plot No. 657, Sector 82, JLPL Industrial Area, Mohali, Punjab – 140306, India.',
    shortAddress: 'Plot No. 657, Sector 82, JLPL Industrial Area, Mohali, Punjab – 140306',
    landmark: 'Sector 82, JLPL Industrial Area, Mohali, Punjab',
    mapDirectionsUrl: 'https://maps.app.goo.gl/BvNJ1npUDz4PkCFb7?g_st=iw',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=Plot+No.+657,+Kumar+Kitchen+King,+Sector+82,+JLPL+Industrial+Area,+Sahibzada+Ajit+Singh+Nagar,+Punjab+140306&t=&z=16&ie=UTF8&iwloc=&output=embed',
  },
  manufacturingFactory: {
    label: 'Manufacturing Factory',
    address:
      'Opposite Thermal Power Plant, Pansra, Yamuna Nagar, Haryana – 135001, India.',
    shortAddress:
      'Opposite Thermal Power Plant, Pansra, Yamuna Nagar, Haryana – 135001',
    landmark: 'Pansra, Yamuna Nagar, Haryana',
    mapDirectionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Opposite+Thermal+Power+Plant,+Pansra,+Yamuna+Nagar,+Haryana+135001,+India',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=Opposite%20Thermal%20Power%20Plant%2C%20Pansra%2C%20Yamuna%20Nagar%2C%20Haryana%20135001%2C%20India&t=&z=14&ie=UTF8&iwloc=&output=embed',
  },
  address: 'Plot No. 657, Sector 82, JLPL Industrial Area, Mohali, Punjab – 140306, India.',
  shortLocation: 'Sector 82, JLPL, Mohali, Punjab',
  landmark: 'Sector 82, JLPL, Mohali',
  hours: 'Open daily · Closes 7 PM',
  googleRating: 4.6,
  reviewCount: 55,
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Plot+No.+657,+Kumar+Kitchen+King,+Sector+82,+JLPL+Industrial+Area,+Sahibzada+Ajit+Singh+Nagar,+Punjab+140306&t=&z=16&ie=UTF8&iwloc=&output=embed',
  mapDirectionsUrl: 'https://maps.app.goo.gl/BvNJ1npUDz4PkCFb7?g_st=iw',
} as const;

export const CATEGORY_DROPDOWN_LINKS: NavDropdownItem[] = [
  {
    label: 'All Product Categories',
    href: '/categories',
    subtitle: 'Overview of all 6 architectural divisions',
  },
  {
    label: 'Main Teakwood Doors',
    href: '/categories/main-teakwood-doors',
    subtitle: 'Solid teak entrances, chaukhats & brass hardware',
  },
  {
    label: 'PU Paint Doors',
    href: '/categories/pu-paint-doors',
    subtitle: 'Fluted, tufted & multi-coat PU lacquer shutters',
  },
  {
    label: 'Veneer Doors',
    href: '/categories/veneer-doors',
    subtitle: '50mm teakwood frame, sunburst & designer veneers',
  },
  {
    label: 'Laminate Doors',
    href: '/categories/laminate-doors',
    subtitle: 'Wood-grain & metallic inlay flush doors',
  },
  {
    label: 'Modular Kitchens',
    href: '/categories/modular-kitchens',
    subtitle: 'European, classic, modern & island kitchens',
  },
  {
    label: 'Wardrobes',
    href: '/categories/wardrobes',
    subtitle: 'Sliding, hinged & walk-in wardrobe systems',
  },
];

export const GALLERY_DROPDOWN_LINKS: NavDropdownItem[] = [
  {
    label: 'Gallery Overview',
    href: '/gallery',
    subtitle: 'Factory setup, showroom & completed projects',
  },
  {
    label: 'Factory Setup',
    href: '/gallery?tab=factory-setup',
    subtitle: 'Yamuna Nagar machinery & production lines',
  },
  {
    label: 'Manufacturing Videos',
    href: '/gallery?tab=manufacturing-videos',
    subtitle: 'Company tour, CNC carving & door assembly',
  },
  {
    label: 'Factory Photographs',
    href: '/gallery?tab=factory-photographs',
    subtitle: 'From raw timber to refined craftsmanship',
  },
  {
    label: 'Showroom Gallery',
    href: '/gallery?tab=showroom-gallery',
    subtitle: 'Sector 82, JLPL, Mohali Master Gallery',
  },
  {
    label: 'Completed Projects',
    href: '/gallery?tab=completed-projects',
    subtitle: 'Doors, modular kitchens & interior installations',
  },
];

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', href: '/', sectionId: 'home', numeral: '01' },
  { label: 'About Us', href: '/about-us', sectionId: 'about-us', numeral: '02' },
  {
    label: 'Categories',
    href: '/categories',
    sectionId: 'collections',
    numeral: '03',
    dropdown: CATEGORY_DROPDOWN_LINKS,
  },
  {
    label: 'Gallery',
    href: '/gallery',
    sectionId: 'gallery',
    numeral: '04',
    dropdown: GALLERY_DROPDOWN_LINKS,
  },
  {
    label: 'PAN India Presence',
    href: '/pan-india-presence',
    sectionId: 'pan-india',
    numeral: '05',
  },
  { label: 'Contact Us', href: '/contact-us', sectionId: 'contact', numeral: '06' },
];

export const HOME_SECTION_LINKS: NavLinkItem[] = [
  { label: 'Home', href: '#home', sectionId: 'home', numeral: '01' },
  { label: 'Categories', href: '#collections', sectionId: 'collections', numeral: '02' },
  { label: 'Studio', href: '#configurator', sectionId: 'configurator', numeral: '03' },
  { label: 'Craft', href: '#story', sectionId: 'story', numeral: '04' },
  { label: 'Gallery', href: '#gallery', sectionId: 'gallery', numeral: '05' },
  { label: 'Contact', href: '#contact', sectionId: 'contact', numeral: '06' },
];

export const MARQUEE_ITEMS = [
  'ARCHITECTURAL DOORS',
  'MODULAR KITCHENS',
  'CUSTOM WARDROBES',
  'VENEER & PU DOORS',
  'FACTORY DIRECT',
] as const;

export const ANNOUNCEMENT_MESSAGES = [
  'Master Gallery · Sector 82, JLPL, Mohali · Factory · Yamuna Nagar',
  'Architectural Doors, Modular Kitchens & Custom Wardrobes — Factory Direct',
  'Call +91 98120 05418 · +91 172 2912765',
] as const;

// SPOTLIGHT WOOD-GRAIN IMAGE: Replace with a macro photo of real shop timber planks.
export const SPOTLIGHT_WOOD_IMAGE = {
  src: '/src/assets/images/macro_teak_wood_grain_1795429393983.jpg',
  alt: 'Macro view of seasoned golden Burma teak and dark walnut timber grain planks',
} as const;

// ARCH-DOOR WHOLESALE BANNER WINDOWS: Replace with real interior door installation photos.
export const ARCH_BANNER_WINDOWS = [
  {
    id: 'arch-1',
    title: 'Solid Panel Heritage',
    mobileTitle: 'Panel',
    src: '/images/doors/08-charcoal-wood-panel-door.webp',
    alt: 'Solid teak raised panel interior door in bright hallway',
    heightClass: 'h-[260px] sm:h-[310px] lg:h-[330px]',
  },
  {
    id: 'arch-2',
    title: 'Sunlit Showroom Double',
    mobileTitle: 'Sunlit',
    src: '/images/doors/40-wood-grid-modern-door.webp',
    alt: 'Sunlit golden teak double entrance doors inside luxury showroom',
    heightClass: 'h-[310px] sm:h-[380px] lg:h-[410px]',
  },
  {
    id: 'arch-3',
    title: 'Pivot Teak Entry',
    mobileTitle: 'Pivot Teak',
    src: '/images/doors/14-wood-grid-entrance-door.webp',
    alt: 'Tall floor-to-ceiling teak pivot door in sunlit modern foyer',
    heightClass: 'h-[280px] sm:h-[340px] lg:h-[360px]',
  },
] as const;

// HERO PHOTOGRAPHY: Replace paths below to swap hero & doorway images.
export const HERO_CONTENT = {
  kickerDesktop: 'MOHALI, PUNJAB · MASTER GALLERY & YAMUNA NAGAR FACTORY',
  kickerMobile: 'DOORS, KITCHENS & WARDROBES · FACTORY DIRECT',
  line1: 'Crafted Doors.',
  line2: 'Built to Last.',
  subheading:
    'Manufacturer of architectural wooden doors, modular kitchens, and custom wardrobes—supplied factory-direct from Yamuna Nagar and showcased at our Mohali Master Gallery.',
  primaryCta: 'Explore Categories',
  secondaryCta: `Call ${BUSINESS_INFO.phoneDisplay}`,
  doorImage: '/src/assets/images/hero_luxury_wooden_door_1795423050027.jpg',
  doorImageAlt:
    'Grand bespoke solid teak and dark walnut wooden double door with illuminated glass side panels in a luxury foyer',
  doorWidth: 1376,
  doorHeight: 768,
} as const;

// SIX CORE PRODUCT CATEGORIES (HOMEPAGE EXPANDING PANELS + CATEGORIES ROUTING)
export const COLLECTION_CATEGORIES: CollectionCategory[] = [
  {
    id: 'main-teakwood-doors',
    numeral: '01',
    title: 'Main Teakwood Doors',
    woodSpec: 'Seasoned Teak & Chaukhats',
    description:
      'Architectural main entrance assemblies, raised solid wood panels, precision teak chaukhats, and solid brass hardware built for enduring strength.',
    image: '/images/doors/14-wood-grid-entrance-door.webp',
    imageAlt: 'Solid teakwood main entrance door with deep grid relief and architectural pull bar',
    href: '/categories/main-teakwood-doors',
  },
  {
    id: 'pu-paint-doors',
    numeral: '02',
    title: 'PU Paint Doors',
    woodSpec: 'Multi-Coat PU Lacquer',
    description:
      'Fluted, sculpted, and cushioned acoustic doors finished in silky matte or satin polyurethane coatings for calm contemporary interiors.',
    image: '/images/doors/31-beige-textured-modern-door.webp',
    imageAlt: 'Modern fluted PU painted interior door in soft architectural neutral finish',
    href: '/categories/pu-paint-doors',
  },
  {
    id: 'veneer-doors',
    numeral: '03',
    title: 'Veneer Doors',
    woodSpec: '50mm Teak Frame · Sunburst',
    description:
      'Sunburst Teakwood & Veneer, Premium Veneer doors, and 50mm teakwood frame with veneer construction alongside our luxury designer collection.',
    image: '/images/doors/sunburst-teakwood-veneer.jpeg',
    imageAlt: 'Sunburst Teakwood & Veneer door with radial timber geometry and brass pull',
    href: '/categories/veneer-doors',
  },
  {
    id: 'laminate-doors',
    numeral: '04',
    title: 'Laminate Doors',
    woodSpec: 'Flush Core · Metallic Inlay',
    description:
      'Resilient flush doors surfaced in tactile wood-grain laminates and brushed metallic strips engineered for modern residences and bulk projects.',
    image: '/images/doors/16-light-wood-metal-accent-door.webp',
    imageAlt: 'Modern laminated flush door with light timber grain and horizontal metallic strips',
    href: '/categories/laminate-doors',
  },
  {
    id: 'modular-kitchens',
    numeral: '05',
    title: 'Modular Kitchens',
    woodSpec: 'European · Classic · Island',
    description:
      'Bespoke Straight, L-Shaped, U-Shaped, and Island kitchens featuring KKK-series shutters, PU lacquer, acrylics, and internal storage systems.',
    image: '/images/kitchens/hero-sage-island.webp',
    imageAlt: 'European-style sage green modular island kitchen with marble counter and brass pulls',
    href: '/categories/modular-kitchens',
  },
  {
    id: 'wardrobes',
    numeral: '06',
    title: 'Wardrobes',
    woodSpec: 'Sliding · Hinged · Walk-In',
    description:
      'Floor-to-ceiling modular wardrobes tailored in fluted PU, architectural laminates, and glass-framed tall storage systems.',
    image: '/images/kitchens/kitchen-tall-units-pantry.webp',
    imageAlt: 'Full-height custom wardrobe and tall cabinetry joinery with concealed internal organization',
    href: '/categories/wardrobes',
  },
];

// CONFIGURATOR OPTIONS
export const WOOD_FINISHES: WoodFinishOption[] = [
  {
    id: 'teak',
    name: 'Teak',
    swatchHex: '#B8733B',
    gradeNote: 'Golden Burma-tone grain · Rich natural oils',
    filterCss: 'sepia(0.18) saturate(1.18) brightness(1.02) contrast(1.04)',
    tintOverlay: 'rgba(184, 115, 59, 0.14)',
  },
  {
    id: 'walnut',
    name: 'Walnut',
    swatchHex: '#4E3122',
    gradeNote: 'Deep chocolate heartwood · Matte satin polish',
    filterCss: 'sepia(0.24) brightness(0.84) contrast(1.12) saturate(0.95)',
    tintOverlay: 'rgba(28, 21, 17, 0.24)',
  },
  {
    id: 'oak',
    name: 'Oak',
    swatchHex: '#C9A87C',
    gradeNote: 'Warm honey neutral · Scandinavian openness',
    filterCss: 'sepia(0.12) brightness(1.1) saturate(0.88) contrast(1.0)',
    tintOverlay: 'rgba(230, 201, 139, 0.16)',
  },
  {
    id: 'wenge',
    name: 'Wenge',
    swatchHex: '#231A16',
    gradeNote: 'Architectural espresso charcoal · Bold contrast',
    filterCss: 'grayscale(0.28) brightness(0.74) contrast(1.2)',
    tintOverlay: 'rgba(14, 12, 10, 0.34)',
  },
  {
    id: 'ash',
    name: 'Ash',
    swatchHex: '#D8CDBF',
    gradeNote: 'Pale bleached timber · Crisp minimalist tone',
    filterCss: 'saturate(0.55) brightness(1.14) contrast(0.98)',
    tintOverlay: 'rgba(241, 232, 218, 0.22)',
  },
];

export const DOOR_STYLES: DoorStyleOption[] = [
  {
    id: 'panel',
    name: 'Panel',
    tagline: 'Traditional bevelled hardwood stiles and raised rails.',
    image: '/images/doors/08-charcoal-wood-panel-door.webp',
    imageAlt: 'Solid wood raised panel architectural door',
  },
  {
    id: 'flush',
    name: 'Flush',
    tagline: 'Minimalist laminated surface with brushed brass inlays.',
    image: '/images/doors/34-dark-brass-accent-door.webp',
    imageAlt: 'Modern laminated flush door with metallic strips',
  },
  {
    id: 'carved',
    name: 'Carved',
    tagline: 'Deep geometric relief milled into solid seasoned timber.',
    image: '/images/doors/13-bronze-grid-door.webp',
    imageAlt: 'Designer carved wooden door with geometric pattern',
  },
  {
    id: 'fluted',
    name: 'Fluted',
    tagline: 'Vertical architectural reeding with concealed frame profile.',
    image: '/images/doors/31-beige-textured-modern-door.webp',
    imageAlt: 'Tall vertical fluted architectural wooden door',
  },
];

export const DOOR_SIZES: DoorSizeOption[] = [
  { id: 'standard', name: 'Standard', dimensions: '84" × 36" (32mm–38mm thick)' },
  { id: 'custom', name: 'Custom', dimensions: 'Made-to-Measure Height, Width & Frame' },
];

export const STORY_STATEMENT =
  'From kiln-seasoned timber in Yamuna Nagar to our Mohali Master Gallery, DoorsWorld manufactures architectural doors, modular kitchens, and custom wardrobes built for generations.';

export const EDITORIAL_PILLARS: BenefitItem[] = [
  {
    number: '01',
    title: 'Company Profile & Dual Facilities',
    description:
      'Operated from our Master Gallery at Sector 82, JLPL, Mohali and our Manufacturing Factory in Pansra, Yamuna Nagar—combining showroom consultation with in-house production.',
  },
  {
    number: '02',
    title: 'Doors, Kitchens & Wardrobes',
    description:
      'Six dedicated architectural divisions covering Main Teakwood Doors, PU Paint Doors, Veneer Doors, Laminate Doors, Modular Kitchens, and Custom Wardrobes.',
  },
  {
    number: '03',
    title: 'CNC Carving & Precision Milling',
    description:
      'Kiln-seasoned hardwood cores, 50mm teakwood framing, CNC relief carving, and multi-coat PU spray finishing executed under controlled factory standards.',
  },
  {
    number: '04',
    title: 'B2B, Architects & Retail Solutions',
    description:
      'Dedicated factory-direct supply for dealers, builders, interior designers, and individual homeowners across India.',
  },
  {
    number: '05',
    title: 'Hands-On Master Gallery Experience',
    description:
      'Inspect physical KKK shutter boards, fluted finishes, brass mortise hardware, and veneer grain samples firsthand before confirming your order.',
  },
  {
    number: '06',
    title: 'PAN India Supply & Dealer Support',
    description:
      'Serving residential and commercial projects across India with transparent specifications and direct coordination from factory dispatch to site.',
  },
];

// HORIZONTAL GALLERY ITEMS: Replace image paths below with real shop & installation photos.
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-pivot',
    title: 'Floor-to-Ceiling Teak Pivot Entry',
    category: 'Entrance',
    finish: 'Natural Matte Teak · Concealed Pivot',
    sizeClass: 'tall',
    parallaxSpeed: 1,
    image: '/images/doors/13-bronze-grid-door.webp',
    imageAlt: 'Tall bespoke floor-to-ceiling solid teak pivot door in sunlit residence',
  },
  {
    id: 'gal-carved',
    title: 'Geometric Fluted Walnut Edition',
    category: 'Carved & Veneer',
    finish: 'Deep Walnut Stain · Satin Oil',
    sizeClass: 'portrait',
    parallaxSpeed: 1.25,
    image: '/images/doors/37-blue-diamond-tufted-door.webp',
    imageAlt: 'Carved walnut designer wooden door with diamond geometric relief',
  },
  {
    id: 'gal-double',
    title: 'Heritage Double-Leaf Main Door',
    category: 'Entrance',
    finish: 'Seasoned Sagwan · Antique Brass Pulls',
    sizeClass: 'wide',
    parallaxSpeed: 0.85,
    image: '/images/doors/14-wood-grid-entrance-door.webp',
    imageAlt: 'Double-leaf solid wood main entrance door with heritage mouldings',
  },
  {
    id: 'gal-fluted',
    title: 'Vertical Fluted Bedroom Door',
    category: 'Interior',
    finish: 'Smoked Walnut Veneer · Slim Frame',
    sizeClass: 'tall',
    parallaxSpeed: 1.18,
    image: '/images/doors/48-charcoal-tufted-door.webp',
    imageAlt: 'Vertical fluted walnut wooden bedroom door with slim brass lever',
  },
  {
    id: 'gal-inlay',
    title: 'Horizontal Brass Inlay Flush Door',
    category: 'Carved & Veneer',
    finish: 'Burma Teak Laminate · Brushed Gold',
    sizeClass: 'portrait',
    parallaxSpeed: 0.92,
    image: '/images/doors/26-brown-tufted-door.webp',
    imageAlt: 'Laminated wooden flush door with horizontal brushed brass inlay strips',
  },
  {
    id: 'gal-panel',
    title: 'Six-Panel Classic Teak Door',
    category: 'Interior',
    finish: 'Clear Melamine · Solid Hardwood',
    sizeClass: 'portrait',
    parallaxSpeed: 1.1,
    image: '/images/doors/49-ivory-tufted-door.webp',
    imageAlt: 'Six-panel solid teak interior door in warm ivory hallway',
  },
  {
    id: 'gal-frames',
    title: 'Kiln-Seasoned Hardwood Chaukhats',
    category: 'Frames & Hardware',
    finish: 'Precision Mitered · Custom Depth',
    sizeClass: 'wide',
    parallaxSpeed: 0.88,
    image: '/src/assets/images/door_frames_chaukhat_1795423050222.jpg',
    imageAlt: 'Stacked seasoned hardwood door frames inside timber warehouse',
  },
  {
    id: 'gal-hardware',
    title: 'Antique Brass Mortise & Hinge Suite',
    category: 'Frames & Hardware',
    finish: 'Solid Brass · Heavy-Duty Bearing',
    sizeClass: 'portrait',
    parallaxSpeed: 1.15,
    image: '/src/assets/images/door_brass_accessories_1795423049562.jpg',
    imageAlt: 'Architectural antique brass door lever handles, hinges, tower bolts, and lock cylinder',
  },
];

// PLACEHOLDER REVIEWS: Replace with verified Google Customer Reviews from your Google Business Profile.
export const CUSTOMER_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Harpreet Singh Gill',
    location: 'Sector 82, Mohali',
    projectType: 'Full Home · 11 Doors & Frames',
    rating: 5,
    comment:
      'Purchased solid panel doors, laminated bedroom shutters, and all brass hardware for our new house. The showroom team guided us patiently on timber grades, and factory-direct wholesale pricing saved us substantially.',
  },
  {
    id: 'rev-2',
    author: 'Rajesh Sharma',
    location: 'Sector 115, Mohali',
    projectType: 'Builder Project · Bulk Order',
    rating: 5,
    comment:
      'As a civil contractor, timely delivery and uniform shutter thickness matter most. Door World supplied 28 flush doors and seasoned frames right on schedule with zero warping.',
  },
  {
    id: 'rev-3',
    author: 'Neha Verma',
    location: 'JLPL, Mohali',
    projectType: 'Main Entrance Carved Door',
    rating: 5,
    comment:
      'Visited their Master Gallery in Sector 82, JLPL, Mohali for a carved main entrance door. The grain finish and antique brass handle set completely transformed our foyer.',
  },
  {
    id: 'rev-4',
    author: 'Gurpreet Kaur Sandhu',
    location: 'Chandigarh Tri-City',
    projectType: 'Renovation · Laminated Doors',
    rating: 4,
    comment:
      'Impressive variety of modern laminated and brass-inlay designs under one roof. Having hinges, locks, and door stoppers available alongside made installation effortless.',
  },
  {
    id: 'rev-5',
    author: 'Amanjot Singh',
    location: 'Panchkula & Mohali',
    projectType: 'Custom Teak Chaukhats & Doors',
    rating: 5,
    comment:
      'Honest advice, fair wholesale rates, and genuine timber quality. Our carpenter specifically praised how cleanly the door frames were planed and mitered.',
  },
];

export const DOOR_TYPE_OPTIONS = [
  'Main Teakwood Doors',
  'PU Paint Doors',
  'Veneer Doors',
  'Laminate Doors',
  'Modular Kitchens',
  'Wardrobes',
  'Door Frames (Chaukhat)',
  'Door Accessories & Hardware',
  'Dealer / B2B & Architect Enquiry',
  'Bulk / Builder Wholesale Order',
] as const;

export type DoorCatalogueCategory =
  | 'All'
  | 'Solid Wood Panel Doors'
  | 'Designer Doors'
  | 'Main Entrance Doors'
  | 'Modern Interior Doors'
  | 'Laminated Doors'
  | 'Decorative Doors'
  | 'Upholstered Doors'
  | 'Door Frames'
  | 'Door Accessories';

export interface ArchitecturalDoorProduct {
  id: string;
  code: string;
  title: string;
  category: Exclude<DoorCatalogueCategory, 'All'>;
  finishNote: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const DOOR_CATALOGUE_CATEGORIES: DoorCatalogueCategory[] = [
  'All',
  'Solid Wood Panel Doors',
  'Designer Doors',
  'Main Entrance Doors',
  'Modern Interior Doors',
  'Laminated Doors',
  'Decorative Doors',
  'Upholstered Doors',
  'Door Frames',
  'Door Accessories',
];

export const ARCHITECTURAL_DOOR_ITEMS: ArchitecturalDoorProduct[] = [
  {
    id: 'dw-door-40',
    code: 'DW-40',
    title: 'Timber Grid Heritage Panel Door',
    category: 'Solid Wood Panel Doors',
    finishNote: 'Solid Timber · Carved Border Frame',
    description:
      'Architectural solid wood shutter featuring square timber mosaic center blocks framed by carved perimeter mouldings.',
    image: '/images/doors/40-wood-grid-modern-door.webp',
    imageAlt: 'DoorsWorld solid wood grid panel door with carved border frame',
  },
  {
    id: 'dw-door-08',
    code: 'DW-08',
    title: 'Charcoal Framed Twin-Panel Door',
    category: 'Solid Wood Panel Doors',
    finishNote: 'Dual-Tone Hardwood · Matte Charcoal Surround',
    description:
      'Clean two-panel proportion pairing rich natural timber inserts with a crisp dark charcoal perimeter frame.',
    image: '/images/doors/08-charcoal-wood-panel-door.webp',
    imageAlt: 'DoorsWorld charcoal wood twin-panel solid architectural door',
  },
  {
    id: 'dw-door-13',
    code: 'DW-13',
    title: 'Bronze Geometric Mesh Designer Door',
    category: 'Designer Doors',
    finishNote: 'Matte Graphite Surface · Bronze Inlay Accent',
    description:
      'Contemporary architectural shutter integrating a geometric woven-brass accent band and coordinated bronze lever.',
    image: '/images/doors/13-bronze-grid-door.webp',
    imageAlt: 'DoorsWorld designer bronze grid accent interior door',
  },
  {
    id: 'dw-door-14',
    code: 'DW-14',
    title: 'Signature Timber Grid Main Entrance',
    category: 'Main Entrance Doors',
    finishNote: 'Full-Height Timber · Architectural Pull Bar',
    description:
      'Heavy entrance door assembly combining deep textured square timber relief with a full-length dark pull bar.',
    image: '/images/doors/14-wood-grid-entrance-door.webp',
    imageAlt: 'DoorsWorld solid timber grid main entrance door with long vertical pull',
  },
  {
    id: 'dw-door-31',
    code: 'DW-31',
    title: 'Fluted Stone & Beech Modern Door',
    category: 'Modern Interior Doors',
    finishNote: 'Light Wood Grain · Sculpted Fluted Side Trim',
    description:
      'Floor-to-ceiling interior bedroom and study door contrasting pale timber grain with fluted lower skirting and textured trim.',
    image: '/images/doors/31-beige-textured-modern-door.webp',
    imageAlt: 'DoorsWorld beige textured modern interior bedroom door',
  },
  {
    id: 'dw-door-16',
    code: 'DW-16',
    title: 'Light Oak Metallic Inlay Laminate Door',
    category: 'Laminated Doors',
    finishNote: 'Clean Wood-Grain Laminate · Brushed Inlay Strip',
    description:
      'Smooth flushed laminated door highlighted by fine horizontal bronze strips and matching linear handle.',
    image: '/images/doors/16-light-wood-metal-accent-door.webp',
    imageAlt: 'DoorsWorld light wood laminated door with metallic inlay strips',
  },
  {
    id: 'dw-door-34',
    code: 'DW-34',
    title: 'Espresso Brass-Shield Decorative Door',
    category: 'Decorative Doors',
    finishNote: 'Smoked Timber Grain · Brushed Brass Handle Plate',
    description:
      'Statement flush decorative door accented by an asymmetric brushed brass shield backplate and thin vertical groove.',
    image: '/images/doors/34-dark-brass-accent-door.webp',
    imageAlt: 'DoorsWorld dark decorative interior door with brushed brass plate accent',
  },
  {
    id: 'dw-door-20',
    code: 'DW-20',
    title: 'Sculpted Woven Leatherette Accent Door',
    category: 'Decorative Doors',
    finishNote: 'Charcoal Wood Surrounds · Woven Relief Panel',
    description:
      'Decorative architectural door pairing recessed dark timber rails with a tactile woven central band.',
    image: '/images/doors/20-charcoal-woven-accent-door.webp',
    imageAlt: 'DoorsWorld charcoal decorative door with woven accent band',
  },
  {
    id: 'dw-door-26',
    code: 'DW-26',
    title: 'Chestnut Brown Diamond-Tufted Door',
    category: 'Upholstered Doors',
    finishNote: 'Deep Tufted Upholstery · Matching Timber Frame',
    description:
      'Acoustic-friendly upholstered interior door finished in cognac brown diamond tufting inside a warm walnut-toned frame.',
    image: '/images/doors/26-brown-tufted-door.webp',
    imageAlt: 'DoorsWorld cognac brown tufted upholstered interior door',
  },
  {
    id: 'dw-door-37',
    code: 'DW-37',
    title: 'Steel Blue Diamond-Tufted Door',
    category: 'Upholstered Doors',
    finishNote: 'Plush Diamond Cushioning · Satin Blue Trim',
    description:
      'Padded interior door designed for quiet bedrooms, home theatres, and private studies.',
    image: '/images/doors/37-blue-diamond-tufted-door.webp',
    imageAlt: 'DoorsWorld blue diamond tufted upholstered interior door',
  },
  {
    id: 'dw-door-48',
    code: 'DW-48',
    title: 'Graphite Charcoal Square-Tufted Door',
    category: 'Upholstered Doors',
    finishNote: 'Matte Charcoal Cushioned Grid · Slim Perimeter Frame',
    description:
      'Soft-touch geometric grid upholstery tailored for contemporary master suites and executive cabins.',
    image: '/images/doors/48-charcoal-tufted-door.webp',
    imageAlt: 'DoorsWorld charcoal upholstered cushioned grid door',
  },
  {
    id: 'dw-door-49',
    code: 'DW-49',
    title: 'Warm Ivory Square-Tufted Door',
    category: 'Upholstered Doors',
    finishNote: 'Ivory Cushioned Panel · Minimalist Beige Trim',
    description:
      'Clean ivory tufted upholstered door leaf bringing warm architectural softness to serene bedrooms.',
    image: '/images/doors/49-ivory-tufted-door.webp',
    imageAlt: 'DoorsWorld ivory square-tufted upholstered door',
  },
  {
    id: 'dw-frames-01',
    code: 'DW-FRAME',
    title: 'Seasoned Teak & Hardwood Chaukhats',
    category: 'Door Frames',
    finishNote: 'Custom Wall Depths · Precision Mitered',
    description:
      'Precision-planed wooden door frames and architrave profiles cut to exact site masonry dimensions.',
    image: '/images/doors/door-frames-chaukhat.jpg',
    imageAlt: 'DoorsWorld seasoned hardwood chaukhat door frames stocked in showroom',
  },
  {
    id: 'dw-acc-01',
    code: 'DW-HW',
    title: 'Solid Brass Mortise Handles & Hardware',
    category: 'Door Accessories',
    finishNote: 'Mortise Locks · Bearing Hinges · Tower Bolts',
    description:
      'Coordinated architectural door handles, heavy-duty hinges, tower bolts, and lock cylinders supplied alongside door orders.',
    image: '/images/doors/door-brass-accessories.jpg',
    imageAlt: 'DoorsWorld brushed brass mortise levers, hinges, lock cylinder, and tower bolt suite',
  },
];

export function buildWhatsAppUrl(message: string): string {
  return `${BUSINESS_INFO.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

