export type GalleryTabId =
  | 'factory-setup'
  | 'manufacturing-videos'
  | 'factory-photographs'
  | 'showroom-gallery'
  | 'completed-projects';

export interface GalleryTabMeta {
  id: GalleryTabId;
  label: string;
  eyebrow: string;
  description: string;
}

export interface GalleryMediaCard {
  id: string;
  tab: Exclude<GalleryTabId, 'manufacturing-videos'>;
  title: string;
  categoryBadge: string;
  caption: string;
  image: string;
  imageAlt: string;
  assetNote?: string;
}

export interface GalleryVideoEntry {
  id: string;
  title: string;
  eyebrow: string;
  durationLabel: string;
  description: string;
  poster: string;
  posterAlt: string;
  videoSrc?: string;
  highlights: string[];
  recommendedPath: string;
  aspectRatio?: '16:9' | '9:16';
}

export const GALLERY_TABS: GalleryTabMeta[] = [
  {
    id: 'factory-setup',
    label: 'Factory Setup',
    eyebrow: 'Yamuna Nagar Production Line',
    description:
      'Machinery bays, timber seasoning stacks, CNC carving stations, and PU finishing systems forming the backbone of DoorsWorld manufacturing.',
  },
  {
    id: 'manufacturing-videos',
    label: 'Manufacturing Videos',
    eyebrow: 'Lazy-Loaded Video Walkthroughs',
    description:
      'Watch our complete company and factory tour alongside process highlights covering CNC carving, veneer pressing, and wooden door assembly.',
  },
  {
    id: 'factory-photographs',
    label: 'Factory Photographs',
    eyebrow: 'Material & Craft Specimens',
    description:
      'From seasoned raw timber grain and hardwood chaukhats to calibrated fluted and PU lacquer specimen boards.',
  },
  {
    id: 'showroom-gallery',
    label: 'Showroom Gallery',
    eyebrow: 'Mohali Master Gallery · Sector 82, JLPL',
    description:
      'Explore physical cabinet door walls, architectural brass pull desks, and full-scale wooden entrance displays at our Mohali showroom.',
  },
  {
    id: 'completed-projects',
    label: 'Completed Projects',
    eyebrow: 'Installed Architectural Work',
    description:
      'Finished luxury entrance doors, modern fluted bedroom shutters, European modular kitchens, and custom tall storage elevations.',
  },
];

export const FACTORY_STAGE_CARDS = [
  {
    numeral: '01',
    title: 'Raw Timber Selection & Seasoning',
    detail:
      'Kiln-seasoned Sagwan, Teak, and Sal hardwood lumber inspected for stable moisture content prior to milling.',
  },
  {
    numeral: '02',
    title: 'CNC Carving & Precision Milling',
    detail:
      'Automated CNC relief routing, 50mm teakwood framing, and precision mortise-and-tenon joinery.',
  },
  {
    numeral: '03',
    title: 'PU Coating, Veneer & Laminate Press',
    detail:
      'Multi-coat PU spray finishing, book-matched sunburst veneer layup, and high-pressure laminate bonding.',
  },
  {
    numeral: '04',
    title: 'Modular Kitchen & Wardrobe Assembly',
    detail:
      'Calibrated edge-banded carcasses, KKK-series shutter fitting, soft-close channels, and final dispatch checks.',
  },
] as const;

export const SHOWROOM_TOUR_VIDEO: GalleryVideoEntry = {
  id: 'vid-showroom-gallery-tour',
  eyebrow: 'Mohali Master Gallery · Showroom Walkthrough',
  title: 'Explore Our Master Gallery',
  durationLabel: 'Showroom Walkthrough · 3:21',
  description:
    'Experience our exclusive showroom and explore our premium collection of beautifully crafted doors.',
  poster: '/images/gallery/showroom-walkthrough-thumb.jpg',
  posterAlt: 'DoorsWorld Master Gallery interior displaying carved teakwood and architectural designer doors',
  videoSrc: '/videos/showroom-walkthrough.mp4',
  highlights: [
    'Full-scale solid teakwood, veneer & fluted door gallery',
    'Walk-through of custom entrance doors & hardware displays',
    'Mohali Master Gallery architectural consultation studio',
  ],
  recommendedPath: '/videos/showroom-walkthrough.mp4',
};

export const GALLERY_VIDEOS: GalleryVideoEntry[] = [
  {
    id: 'vid-full-company-tour',
    eyebrow: 'Yamuna Nagar Factory · Manufacturing Tour',
    title: 'From Manufacturing to Masterpiece',
    durationLabel: 'Manufacturing Tour · 1:20',
    description:
      'Discover our manufacturing processes, precision craftsmanship, advanced machinery and premium door finishing.',
    poster: '/images/gallery/manufacturing-to-masterpiece-thumb.jpg',
    posterAlt: 'CNC sculpted wooden door relief crafted inside DoorsWorld manufacturing facility',
    videoSrc: '/videos/showroom-gallery-tour.mp4',
    highlights: [
      'Brush sander, CNC horizontal boring & CNC carving bays',
      'Door mortising & dust-controlled PU spray finishing',
      'Seasoned timber inspection & quality checks',
    ],
    recommendedPath: '/videos/showroom-gallery-tour.mp4',
  },
  {
    id: 'vid-cnc-carving-assembly',
    eyebrow: 'CNC & Assembly · 0:29',
    title: 'CNC Precision Carving & Door Panel Grooving',
    durationLabel: 'CNC & Assembly · 0:29',
    description:
      'Experience our advanced CNC machinery creating precise grooves and intricate designer patterns on door panels.',
    poster: '/images/gallery/cnc-door-carving-thumb.jpg',
    posterAlt: 'CNC precision carving grooves on a wooden door panel at DoorsWorld manufacturing facility',
    videoSrc: '/videos/cnc-door-carving.mp4',
    aspectRatio: '9:16',
    highlights: [
      'CNC depth profiling & geometric fluting',
      '50mm teakwood frame lock-rail joinery',
      'Hand sanding before finish application',
    ],
    recommendedPath: '/videos/cnc-door-carving.mp4',
  },
  {
    id: 'vid-pu-spray-booth',
    eyebrow: 'Process 02 · Finishing Line',
    title: 'PU Lacquer & Fluted Shutter Spray Coating',
    durationLabel: 'PU Spray Booth',
    description:
      'Multi-layer polyurethane spray finishing for smooth matte and satin interior doors, wardrobes, and European kitchen fronts.',
    poster: '/images/kitchens/finish-fluted-swatches.webp',
    posterAlt: 'Fluted PU painted shutter finish swatches preview',
    highlights: [
      'Smooth primer preparation & dust control',
      'Uniform wrap-around edge seal',
      'Curated RAL & architectural neutral shades',
    ],
    recommendedPath: '/videos/pu-paint-finishing.mp4',
  },
  {
    id: 'vid-modular-craft',
    eyebrow: 'Process 03 · Kitchens & Wardrobes',
    title: 'Modular Kitchen & Wardrobe Fabrication Line',
    durationLabel: 'Modular Joinery',
    description:
      'How DoorsWorld builds custom Straight, L-Shaped, U-Shaped, and Island kitchen cabinetry alongside floor-to-ceiling wardrobes.',
    poster: '/images/kitchens/hero-sage-island.webp',
    posterAlt: 'European modular kitchen island and tall cabinetry joinery preview',
    highlights: [
      'Calibrated carcass cutting & PVC edge banding',
      'KKK-series shaker, glass vitrine & slab shutters',
      'Soft-close hardware & lighting integration',
    ],
    recommendedPath: '/videos/modular-kitchen-wardrobe-line.mp4',
  },
];

export const GALLERY_MEDIA_ITEMS: GalleryMediaCard[] = [
  // FACTORY SETUP
  {
    id: 'fs-timber-grain',
    tab: 'factory-setup',
    title: 'Seasoned Hardwood Plank Selection',
    categoryBadge: 'Timber Seasoning',
    caption: 'Kiln-seasoned golden teak and walnut grain boards inspected before cutting and planing.',
    image: '/src/assets/images/macro_teak_wood_grain_1795429393983.jpg',
    imageAlt: 'Macro view of seasoned teak and walnut hardwood planks',
    assetNote: 'Existing timber specimen photo — ready for factory machinery photo replacement.',
  },
  {
    id: 'fs-chaukhat-milling',
    tab: 'factory-setup',
    title: 'Precision-Planed Chaukhat Frame Bays',
    categoryBadge: 'Frame Milling',
    caption: 'Custom wall-depth hardwood door frames milled and stacked cleanly for project dispatch.',
    image: '/src/assets/images/door_frames_chaukhat_1795423050222.jpg',
    imageAlt: 'Seasoned hardwood door chaukhat frames stacked in racks',
  },
  {
    id: 'fs-cnc-carving',
    tab: 'factory-setup',
    title: 'CNC Sculpted Geometric Relief Doors',
    categoryBadge: 'CNC Routing',
    caption: 'Architectural relief geometry routed into seasoned solid timber and designer veneers.',
    image: '/src/assets/images/door_designer_carved_1795423050335.jpg',
    imageAlt: 'Carved geometric wooden designer door relief',
  },
  {
    id: 'fs-pu-swatches',
    tab: 'factory-setup',
    title: 'Fluted & PU Coating Specimen Library',
    categoryBadge: 'Finishing Booth',
    caption: 'Tactile fluted shutter panels and multi-coat PU colour swatches verified under studio lighting.',
    image: '/images/kitchens/finish-fluted-swatches.webp',
    imageAlt: 'Fluted and PU coated finish specimen boards',
  },

  // FACTORY PHOTOGRAPHS
  {
    id: 'fp-solid-teak',
    tab: 'factory-photographs',
    title: 'Solid Teakwood Panel Construction',
    categoryBadge: 'Teakwood Line',
    caption: 'Raised multi-panel solid teakwood door leaf with bevelled timber rails and brass lever.',
    image: '/src/assets/images/door_solid_wood_panel_1795423050360.jpg',
    imageAlt: 'Solid teak six-panel architectural wooden door',
  },
  {
    id: 'fp-laminate-inlay',
    tab: 'factory-photographs',
    title: 'Hot-Pressed Laminate & Brass Inlay',
    categoryBadge: 'Laminate Line',
    caption: 'Calibrated flush core bonded with wood-grain high-pressure laminate and brushed metal strips.',
    image: '/src/assets/images/door_laminated_decorative_1795423051322.jpg',
    imageAlt: 'Laminated flush door with brushed brass inlay strips',
  },
  {
    id: 'fp-arch-teak',
    tab: 'factory-photographs',
    title: 'Teakwood Frame with Veneer (50mm)',
    categoryBadge: 'Veneer Line',
    caption: 'Heavy 50mm solid teakwood perimeter framing paired with sculpted natural wood veneer facing.',
    image: '/images/doors/teakwood-frame-with-veneer-50mm.jpeg',
    imageAlt: 'Teakwood Frame with Veneer (50mm) sculpted architectural veneer door',
  },
  {
    id: 'fp-brass-suite',
    tab: 'factory-photographs',
    title: 'Solid Brass Mortise & Hinge Assembly',
    categoryBadge: 'Hardware Inspection',
    caption: 'Architectural brushed brass mortise levers, bearing hinges, and security bolts packed with doors.',
    image: '/images/doors/door-brass-accessories.jpg',
    imageAlt: 'Solid brass mortise door handles, hinges, and tower bolts',
  },

  // SHOWROOM GALLERY
  {
    id: 'sg-cabinet-wall',
    tab: 'showroom-gallery',
    title: 'Master Gallery Shutter Display Wall',
    categoryBadge: 'Mohali Showroom',
    caption: 'Over 70 KKK-series cabinet door profiles displayed across stained timber and painted finishes.',
    image: '/images/kitchens/showroom-cabinet-wall.webp',
    imageAlt: 'Showroom display wall of kitchen cabinet door profiles',
  },
  {
    id: 'sg-modern-hardware',
    tab: 'showroom-gallery',
    title: 'Modern Architectural Hardware Board',
    categoryBadge: 'Mohali Showroom',
    caption: 'Indexed selection board featuring matte black, brushed satin, and antique bronze furniture pulls.',
    image: '/images/kitchens/hardware-modern-board.webp',
    imageAlt: 'Modern architectural cabinet pull specimen board',
  },
  {
    id: 'sg-heritage-hardware',
    tab: 'showroom-gallery',
    title: 'Classic & Heritage Knob Collection',
    categoryBadge: 'Mohali Showroom',
    caption: 'Hand-indexed classic brass and brushed bronze knobs for raised panel kitchens and wardrobes.',
    image: '/images/kitchens/hardware-heritage-board.webp',
    imageAlt: 'Heritage architectural cabinet knob and handle specimen board',
  },
  {
    id: 'sg-sunlit-teak',
    tab: 'showroom-gallery',
    title: 'Double-Leaf Entrance Display Bay',
    categoryBadge: 'Mohali Showroom',
    caption: 'Full-scale teakwood entrance elevations viewable in person at Sector 82, JLPL, Mohali.',
    image: '/src/assets/images/hero_sunlit_teak_showroom_1795423538188.jpg',
    imageAlt: 'Sunlit solid teak double entrance doors displayed at showroom',
  },

  // COMPLETED PROJECTS
  {
    id: 'cp-main-entrance',
    tab: 'completed-projects',
    title: 'Signature Timber Grid Residence Entry',
    categoryBadge: 'Main Teakwood Door',
    caption: 'Installed solid timber relief entrance door with vertical architectural pull.',
    image: '/images/doors/14-wood-grid-entrance-door.webp',
    imageAlt: 'Installed timber grid main entrance door',
  },
  {
    id: 'cp-luxury-veneer',
    tab: 'completed-projects',
    title: 'Bronze Mesh Luxury Designer Suite',
    categoryBadge: 'Veneer Doors',
    caption: 'Luxury designer veneer door pairing dark timber texture with woven bronze inlay.',
    image: '/images/doors/13-bronze-grid-door.webp',
    imageAlt: 'Installed luxury designer veneer door with bronze accent',
  },
  {
    id: 'cp-sage-kitchen',
    tab: 'completed-projects',
    title: 'European Sage Island Residence Kitchen',
    categoryBadge: 'Modular Kitchens',
    caption: 'Bespoke sage green shaker cabinetry with warm brass pulls and marble waterfall island.',
    image: '/images/kitchens/hero-sage-island.webp',
    imageAlt: 'Installed European sage green modular island kitchen',
  },
  {
    id: 'cp-tall-wardrobe',
    tab: 'completed-projects',
    title: 'Full-Height Hinged Storage & Wardrobe Suite',
    categoryBadge: 'Wardrobes',
    caption: 'Floor-to-ceiling tall cabinetry incorporating internal pull-out drawers and concealed joinery.',
    image: '/images/kitchens/kitchen-tall-units-pantry.webp',
    imageAlt: 'Installed full-height wardrobe and tall cabinetry joinery',
  },
  {
    id: 'cp-pu-fluted',
    tab: 'completed-projects',
    title: 'Fluted Neutral PU Bedroom Elevation',
    categoryBadge: 'PU Paint Doors',
    caption: 'Calm floor-to-ceiling PU-finished interior door with vertical fluted trim.',
    image: '/images/doors/31-beige-textured-modern-door.webp',
    imageAlt: 'Installed fluted neutral PU painted bedroom door',
  },
  {
    id: 'cp-two-tone-kitchen',
    tab: 'completed-projects',
    title: 'Charcoal & LED Glass Display Kitchen',
    categoryBadge: 'Modular Kitchens',
    caption: 'Matte charcoal architectural cabinetry paired with warm backlit glass wall units.',
    image: '/images/kitchens/kitchen-led-two-tone-black.webp',
    imageAlt: 'Installed black matte modular kitchen with illuminated LED wall vitrines',
  },
];
