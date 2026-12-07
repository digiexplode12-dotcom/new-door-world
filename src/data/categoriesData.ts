import { AppRoute } from './doorWorldData';

export type CategorySlug =
  | 'main-teakwood-doors'
  | 'pu-paint-doors'
  | 'veneer-doors'
  | 'laminate-doors'
  | 'modular-kitchens'
  | 'wardrobes';

export interface CategoryProductItem {
  id: string;
  code: string;
  title: string;
  subcategory: string;
  finishNote: string;
  description: string;
  specs: { label: string; value: string }[];
  priceLabel: 'Enquire for Price';
  image: string;
  imageAlt: string;
  mediaStatus?: 'verified' | 'temporary_existing';
}

export interface CategoryVideoConfig {
  id: string;
  title: string;
  eyebrow: string;
  description: string;
  durationLabel: string;
  poster: string;
  posterAlt: string;
  videoSrc?: string;
  highlights: string[];
}

export interface CategoryPageConfig {
  slug: CategorySlug;
  route: AppRoute;
  numeral: string;
  title: string;
  tagline: string;
  intro: string;
  heroImage: string;
  heroImageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  filters: string[];
  products: CategoryProductItem[];
  video: CategoryVideoConfig;
  overviewHighlights: string[];
}

export const CATEGORY_CONFIGS: Record<Exclude<CategorySlug, 'modular-kitchens'>, CategoryPageConfig> = {
  'main-teakwood-doors': {
    slug: 'main-teakwood-doors',
    route: '/categories/main-teakwood-doors',
    numeral: '01',
    title: 'Main Teakwood Doors',
    tagline: 'Solid Hardwood Entrances, Seasoned Chaukhats & Solid Brass Hardware',
    intro:
      'Milled from kiln-seasoned Sagwan and Burma-grade teakwood at our Yamuna Nagar factory, our main entrance and solid panel doors are engineered for dimensional stability, architectural weight, and generational longevity.',
    heroImage: '/images/doors/14-wood-grid-entrance-door.webp',
    heroImageAlt: 'DoorsWorld solid teakwood main entrance door with deep timber grid and long vertical pull',
    secondaryImage: '/src/assets/images/door_frames_chaukhat_1795423050222.jpg',
    secondaryImageAlt: 'Seasoned teakwood and hardwood chaukhat door frames stocked inside showroom',
    overviewHighlights: [
      'Solid Teak & Sagwan Panel Shutters',
      'Custom Wall-Depth Hardwood Chaukhats',
      'Coordinated Solid Brass Hardware',
    ],
    filters: [
      'All',
      'Main Entrance Doors',
      'Solid Wood Panel Doors',
      'Door Frames (Chaukhat)',
      'Brass Hardware & Accessories',
    ],
    products: [
      {
        id: 'dw-door-14',
        code: 'DW-14',
        title: 'Signature Timber Grid Main Entrance',
        subcategory: 'Main Entrance Doors',
        finishNote: 'Full-Height Solid Timber · Architectural Pull Bar',
        description:
          'Commanding entrance door assembly combining deep square timber relief with an integrated full-height architectural pull bar for luxury residences.',
        specs: [
          { label: 'Core Construction', value: 'Kiln-seasoned solid hardwood' },
          { label: 'Configuration', value: 'Single or Double Leaf' },
          { label: 'Sizing', value: 'Standard 84"×36" & Custom Heights' },
        ],
        priceLabel: 'Enquire for Price',
        image: '/images/doors/14-wood-grid-entrance-door.webp',
        imageAlt: 'DoorsWorld solid timber grid main entrance door with long vertical pull',
        mediaStatus: 'verified',
      },
      {
        id: 'dw-door-40',
        code: 'DW-40',
        title: 'Timber Grid Heritage Panel Door',
        subcategory: 'Solid Wood Panel Doors',
        finishNote: 'Solid Timber · Carved Border Frame',
        description:
          'Architectural solid wood shutter featuring square timber mosaic center blocks framed by carved perimeter mouldings.',
        specs: [
          { label: 'Timber Grade', value: 'Seasoned Teak & Sagwan' },
          { label: 'Joinery', value: 'Multi-panel mortise & tenon' },
          { label: 'Application', value: 'Main Entry & Pooja Rooms' },
        ],
        priceLabel: 'Enquire for Price',
        image: '/images/doors/40-wood-grid-modern-door.webp',
        imageAlt: 'DoorsWorld solid wood grid panel door with carved border frame',
        mediaStatus: 'verified',
      },
      {
        id: 'dw-door-08',
        code: 'DW-08',
        title: 'Charcoal Framed Twin-Panel Door',
        subcategory: 'Solid Wood Panel Doors',
        finishNote: 'Dual-Tone Hardwood · Matte Charcoal Surround',
        description:
          'Balanced two-panel proportion pairing rich natural timber inserts with a crisp dark charcoal perimeter frame.',
        specs: [
          { label: 'Profile', value: 'Raised Twin-Panel Hardwood' },
          { label: 'Finish', value: 'Dual-Tone Natural & Charcoal' },
          { label: 'Frame Match', value: 'Custom Wall-Depth Chaukhat' },
        ],
        priceLabel: 'Enquire for Price',
        image: '/images/doors/08-charcoal-wood-panel-door.webp',
        imageAlt: 'DoorsWorld charcoal wood twin-panel solid architectural door',
        mediaStatus: 'verified',
      },
      {
        id: 'dw-teak-arch',
        code: 'DW-ARCH',
        title: 'Heritage Double-Leaf Teak Entrance',
        subcategory: 'Main Entrance Doors',
        finishNote: 'Seasoned Hardwood · Bevelled Mouldings',
        description:
          'Grand architectural entrance proportions crafted in seasoned teakwood with deep recessed panelling and warm satin polish.',
        specs: [
          { label: 'Design', value: 'Grand Double or Pivot Entry' },
          { label: 'Timber', value: 'Seasoned Burma-tone Teak' },
          { label: 'Hardware Ready', value: 'Mortise lock & heavy hinges' },
        ],
        priceLabel: 'Enquire for Price',
        image: '/src/assets/images/door_main_entrance_1795423050613.jpg',
        imageAlt: 'Grand double-leaf solid teakwood main entrance door with heritage mouldings',
        mediaStatus: 'verified',
      },
      {
        id: 'dw-solid-classic',
        code: 'DW-6P',
        title: 'Six-Panel Classic Solid Teak Door',
        subcategory: 'Solid Wood Panel Doors',
        finishNote: 'Clear Satin Melamine · Solid Hardwood',
        description:
          'Timeless six-panel solid teak construction suited to primary entrances, heritage bungalows, and formal living suites.',
        specs: [
          { label: 'Panels', value: '6 Raised Bevelled Timber Panels' },
          { label: 'Seasoning', value: 'Kiln-seasoned moisture control' },
          { label: 'Sizing', value: 'Made-to-measure widths & heights' },
        ],
        priceLabel: 'Enquire for Price',
        image: '/src/assets/images/door_solid_wood_panel_1795423050360.jpg',
        imageAlt: 'Classic six-panel solid teak wooden door with brass hardware',
        mediaStatus: 'verified',
      },
      {
        id: 'dw-frames-01',
        code: 'DW-FRAME',
        title: 'Seasoned Teak & Hardwood Chaukhats',
        subcategory: 'Door Frames (Chaukhat)',
        finishNote: 'Custom Wall Depths · Precision Mitered',
        description:
          'Precision-planed wooden door frames and architrave profiles cut to exact site masonry dimensions in Teak, Sal, and Kapur.',
        specs: [
          { label: 'Timber Options', value: 'Teak, Sal & Kapur Hardwood' },
          { label: 'Wall Depth', value: 'Milled to exact masonry thickness' },
          { label: 'Supply', value: 'Retail & Builder Bulk Lots' },
        ],
        priceLabel: 'Enquire for Price',
        image: '/images/doors/door-frames-chaukhat.jpg',
        imageAlt: 'DoorsWorld seasoned hardwood chaukhat door frames stocked in showroom',
        mediaStatus: 'verified',
      },
      {
        id: 'dw-acc-01',
        code: 'DW-HW',
        title: 'Solid Brass Mortise Handles & Hardware',
        subcategory: 'Brass Hardware & Accessories',
        finishNote: 'Mortise Locks · Bearing Hinges · Tower Bolts',
        description:
          'Coordinated architectural door handles, heavy-duty ball-bearing hinges, tower bolts, and lock cylinders supplied alongside door orders.',
        specs: [
          { label: 'Material', value: 'Solid Brass & Architectural Matte' },
          { label: 'Suite Includes', value: 'Handles, Hinges, Bolts & Locks' },
          { label: 'Compatibility', value: 'Main Entrance & Interior Doors' },
        ],
        priceLabel: 'Enquire for Price',
        image: '/images/doors/door-brass-accessories.jpg',
        imageAlt: 'DoorsWorld brushed brass mortise levers, hinges, lock cylinder, and tower bolt suite',
        mediaStatus: 'verified',
      },
    ],
    video: {
      id: 'vid-teakwood-craft',
      eyebrow: 'Manufacturing Demonstration · Yamuna Nagar Unit',
      title: 'Seasoned Teak Milling & Solid Door Assembly',
      description:
        'See how kiln-seasoned timber planks are selected, planed for chaukhats, CNC-grooved, and joined into main teakwood entrance assemblies.',
      durationLabel: 'Factory Process Preview',
      poster: '/src/assets/images/hero_sunlit_teak_showroom_1795423538188.jpg',
      posterAlt: 'Sunlit teakwood door and frame craftsmanship display at DoorsWorld',
      highlights: [
        'Kiln-seasoned moisture verification before milling',
        'Precision tenon joinery & heavy chaukhat planning',
        'Hand-sanded prep prior to final polish',
      ],
    },
  },

  'pu-paint-doors': {
    slug: 'pu-paint-doors',
    route: '/categories/pu-paint-doors',
    numeral: '02',
    title: 'PU Paint Doors',
    tagline: 'Velvety Matte, High-Clarity Satin & Fluted Polyurethane Door Systems',
    intro:
      'Spray-finished in dedicated dust-controlled booths, our PU Paint Doors pair sculpted fluted profiles, recessed grooves, and cushioned luxury variants with uniform colour depth and wipe-clean resilience.',
    heroImage: '/images/doors/31-beige-textured-modern-door.webp',
    heroImageAlt: 'DoorsWorld beige textured and fluted modern PU painted interior door',
    secondaryImage: '/images/doors/49-ivory-tufted-door.webp',
    secondaryImageAlt: 'DoorsWorld ivory square-tufted PU framed interior bedroom door',
    overviewHighlights: [
      'Multi-Coat PU-Pigment Spray Finish',
      'Fluted, Modern Interior & Acoustic Series',
      'Custom Colour Matching Available',
    ],
    filters: [
      'All',
      'Fluted & Modern PU Doors',
      'Tufted & Acoustic PU Doors',
      'PU Raised & Beaded Profiles',
    ],
    products: [
      {
        id: 'dw-door-31',
        code: 'DW-31',
        title: 'Fluted Stone & Beech Modern PU Door',
        subcategory: 'Fluted & Modern PU Doors',
        finishNote: 'Matte PU Neutral · Sculpted Fluted Side Trim',
        description:
          'Floor-to-ceiling interior bedroom and study door contrasting pale finishes with fluted lower skirting and architectural side trim.',
        specs: [
          { label: 'Surface', value: 'Multi-coat Matte Polyurethane' },
          { label: 'Profile', value: 'Vertical Fluted Trim Detail' },
          { label: 'Application', value: 'Master Bedrooms & Studies' },
        ],
        priceLabel: 'Enquire for Price',
        image: '/images/doors/31-beige-textured-modern-door.webp',
        imageAlt: 'DoorsWorld beige textured modern interior bedroom door',
        mediaStatus: 'verified',
      },
      {
        id: 'dw-door-49',
        code: 'DW-49',
        title: 'Warm Ivory Square-Tufted PU Door',
        subcategory: 'Tufted & Acoustic PU Doors',
        finishNote: 'Ivory Cushioned Panel · Satin PU Perimeter Frame',
        description:
          'Clean ivory tufted upholstered door leaf framed in smooth satin-painted stiles bringing warm architectural softness to serene bedrooms.',
        specs: [
          { label: 'Perimeter Frame', value: 'PU Lacquered Hardwood Trim' },
          { label: 'Center Inlay', value: 'Ivory Square-Tufted Cushioning' },
          { label: 'Benefit', value: 'Enhanced Acoustic Dampening' },
        ],
        priceLabel: 'Enquire for Price',
        image: '/images/doors/49-ivory-tufted-door.webp',
        imageAlt: 'DoorsWorld ivory square-tufted upholstered door',
        mediaStatus: 'verified',
      },
      {
        id: 'dw-door-48',
        code: 'DW-48',
        title: 'Graphite Charcoal Square-Tufted PU Door',
        subcategory: 'Tufted & Acoustic PU Doors',
        finishNote: 'Matte Charcoal Grid · Slim Painted Frame',
        description:
          'Soft-touch geometric grid upholstery tailored inside a precision-painted matte charcoal perimeter frame for contemporary suites.',
        specs: [
          { label: 'Tone', value: 'Architectural Graphite Charcoal' },
          { label: 'Frame Finish', value: 'Matte PU Coating' },
          { label: 'Use Case', value: 'Executive Cabins & Home Theatres' },
        ],
        priceLabel: 'Enquire for Price',
        image: '/images/doors/48-charcoal-tufted-door.webp',
        imageAlt: 'DoorsWorld charcoal upholstered cushioned grid door',
        mediaStatus: 'verified',
      },
      {
        id: 'dw-door-37',
        code: 'DW-37',
        title: 'Steel Blue Diamond-Tufted Door',
        subcategory: 'Tufted & Acoustic PU Doors',
        finishNote: 'Plush Diamond Cushioning · Satin Blue PU Trim',
        description:
          'Padded interior door combining satin blue painted rails with diamond upholstery designed for quiet bedrooms and private lounges.',
        specs: [
          { label: 'Finish', value: 'Satin PU Blue Surround' },
          { label: 'Pattern', value: 'Deep Diamond Tufting' },
          { label: 'Sizing', value: 'Custom Heights up to 8 ft+' },
        ],
        priceLabel: 'Enquire for Price',
        image: '/images/doors/37-blue-diamond-tufted-door.webp',
        imageAlt: 'DoorsWorld blue diamond tufted upholstered interior door',
        mediaStatus: 'verified',
      },
      {
        id: 'dw-door-26',
        code: 'DW-26',
        title: 'Chestnut Brown Diamond-Tufted Door',
        subcategory: 'Tufted & Acoustic PU Doors',
        finishNote: 'Deep Tufted Upholstery · Matching Frame',
        description:
          'Acoustic-friendly interior door finished in cognac brown diamond tufting inside a warm, cleanly sealed perimeter frame.',
        specs: [
          { label: 'Palette', value: 'Cognac Chestnut & Warm Walnut' },
          { label: 'Acoustic Core', value: 'High-density flush core' },
          { label: 'Sizing', value: 'Standard & Custom Dimensions' },
        ],
        priceLabel: 'Enquire for Price',
        image: '/images/doors/26-brown-tufted-door.webp',
        imageAlt: 'DoorsWorld cognac brown tufted upholstered interior door',
        mediaStatus: 'verified',
      },
      {
        id: 'dw-pu-01',
        code: 'PU-01',
        title: 'PU Raised Panel · Antique Pearl',
        subcategory: 'PU Raised & Beaded Profiles',
        finishNote: 'Spray PU-Pigment · Glazed Shadow Moulding',
        description:
          'Multi-coat PU-pigment stepped raised-panel profile offering crisp edge sealing and soft heirloom pearl shading.',
        specs: [
          { label: 'Coating System', value: 'Multi-layer PU-Pigment' },
          { label: 'Sheen', value: 'Velvet Matte / Soft Satin' },
          { label: 'Matching Options', value: 'Coordinated Wardrobe & Kitchen Fronts' },
        ],
        priceLabel: 'Enquire for Price',
        image: '/images/kitchens/doors/pu-01.webp',
        imageAlt: 'PU-Pigment raised panel door profile in Antique Pearl',
        mediaStatus: 'verified',
      },
      {
        id: 'dw-pu-05',
        code: 'PU-05',
        title: 'PU Beaded Plank · Pure White',
        subcategory: 'PU Raised & Beaded Profiles',
        finishNote: 'Vertical Grooved PU Finish · High Clarity White',
        description:
          'Vertical grooved shutter profile sealed under uniform PU lacquer for bright coastal, European, and minimalist bedrooms.',
        specs: [
          { label: 'Profile', value: 'Vertical Beaded Tongue & Groove' },
          { label: 'Colour Family', value: 'Pure White / Custom RAL Shades' },
          { label: 'Care', value: 'Non-yellowing wipe-clean PU coat' },
        ],
        priceLabel: 'Enquire for Price',
        image: '/images/kitchens/doors/pu-05.webp',
        imageAlt: 'PU-Pigment vertical beaded panel profile in Pure White',
        mediaStatus: 'verified',
      },
    ],
    video: {
      id: 'vid-pu-booth',
      eyebrow: 'Finishing Line · PU Spray Booth',
      title: 'Multi-Coat PU Paint Application & Surface Curing',
      description:
        'Explore our primer sanding, edge-sealing, and dust-free polyurethane spray coating process for smooth architectural interior doors.',
      durationLabel: 'PU Finishing Preview',
      poster: '/images/kitchens/finish-fluted-swatches.webp',
      posterAlt: 'Fluted and PU-coated finish specimen boards at DoorsWorld',
      highlights: [
        'Fine grain primer sanding for glass-smooth flatness',
        'Uniform wrap-around edge sealing',
        'Controlled curing for scratch & moisture resistance',
      ],
    },
  },

  'veneer-doors': {
    slug: 'veneer-doors',
    route: '/categories/veneer-doors',
    numeral: '03',
    title: 'Veneer Doors',
    tagline: '50mm Teakwood Frame · Sunburst Design · Luxury Designer Collection',
    intro:
      'Highlighting natural timber artistry with precision framing: explore our signature 50mm teakwood frame with veneer door construction, radial sunburst veneer patterns, and our luxury designer door collection crafted for statement entrances and master suites.',
    heroImage: '/images/doors/sunburst-teakwood-veneer.jpeg',
    heroImageAlt: 'Sunburst Teakwood & Veneer entrance door with radial timber marquetry and brass crescent handle',
    secondaryImage: '/images/doors/teakwood-frame-with-veneer-50mm.jpeg',
    secondaryImageAlt: 'Teakwood Frame with Veneer (50mm) sculpted dark timber door inside a 50mm teakwood frame',
    overviewHighlights: [
      'Teakwood Frame with Veneer (50mm)',
      'Sunburst Teakwood & Veneer',
      'Premium Veneer & Designer Series',
    ],
    filters: [
      'All',
      'Sunburst Veneer Design',
      'Premium Veneer',
      '50mm Teakwood Frame',
      'Luxury Designer Collection',
      'Brass & Sculpted Veneer',
    ],
    products: [
      {
        id: 'dw-veneer-sunburst',
        code: 'DW-VNSB',
        title: 'Sunburst Teakwood & Veneer',
        subcategory: 'Sunburst Veneer Design',
        finishNote: 'Confirmed Spec · Radial Sunburst Teakwood & Veneer Marquetry',
        description:
          'Statement teakwood and veneer composition arranged in precision-cut radial sunburst grain geometry with a sculpted brass crescent pull, celebrating rich natural tonal variation.',
        specs: [
          { label: 'Design Pattern', value: 'Sunburst Teakwood & Veneer' },
          { label: 'Craftsmanship', value: 'Precision book-matched & radial grain' },
          { label: 'Application', value: 'Main Foyers & Feature Entrances' },
        ],
        priceLabel: 'Enquire for Price',
        image: '/images/doors/sunburst-teakwood-veneer.jpeg',
        imageAlt: 'Sunburst Teakwood & Veneer architectural entrance door with radial wood rays and brass handle',
        mediaStatus: 'verified',
      },
      {
        id: 'dw-veneer-premium',
        code: 'DW-VNPR',
        title: 'Premium Veneer',
        subcategory: 'Premium Veneer',
        finishNote: 'Confirmed Spec · Architectural Timber Veneer · Vertical Slatted Band',
        description:
          'Refined natural architectural veneer door featuring continuous horizontal wood grain matched with a vertical slatted groove belt and concealed frame alignment.',
        specs: [
          { label: 'Surface', value: 'Premium Architectural Timber Veneer' },
          { label: 'Detailing', value: 'Precision Slatted Center Band' },
          { label: 'Application', value: 'Master Suites & Double-Leaf Entries' },
        ],
        priceLabel: 'Enquire for Price',
        image: '/images/doors/premium-veneer.jpeg',
        imageAlt: 'Premium Veneer wooden door featuring natural grain and vertical slatted groove band',
        mediaStatus: 'verified',
      },
      {
        id: 'dw-veneer-50mm',
        code: 'DW-VN50',
        title: 'Teakwood Frame with Veneer (50mm)',
        subcategory: '50mm Teakwood Frame',
        finishNote: 'Confirmed Spec · 50mm Solid Teakwood Frame · Sculpted Veneer Leaf',
        description:
          'Engineered with a heavy 50mm solid teakwood perimeter frame enclosing an architectural veneer door leaf with organic CNC-routed contours and sculpted timber pull, delivering superior screw-holding strength and flush luxury.',
        specs: [
          { label: 'Frame Specification', value: '50mm Solid Teakwood Frame' },
          { label: 'Door Leaf', value: 'Sculpted Architectural Timber Veneer' },
          { label: 'Performance', value: 'High warp resistance & solid latch hold' },
        ],
        priceLabel: 'Enquire for Price',
        image: '/images/doors/teakwood-frame-with-veneer-50mm.jpeg',
        imageAlt: 'Teakwood Frame with Veneer (50mm) sculpted dark veneer door in solid teak perimeter frame',
        mediaStatus: 'verified',
      },
      {
        id: 'dw-veneer-luxury-13',
        code: 'DW-13',
        title: 'Luxury Designer Door Collection — Bronze Mesh',
        subcategory: 'Luxury Designer Collection',
        finishNote: 'Confirmed Spec · Smoked Veneer · Woven Bronze Inlay',
        description:
          'Part of our Luxury Designer Door Collection, pairing rich dark veneer tones with a geometric woven-bronze accent band and coordinated architectural lever.',
        specs: [
          { label: 'Collection', value: 'Luxury Designer Door Collection' },
          { label: 'Accent Material', value: 'Brushed Bronze Mesh Inlay' },
          { label: 'Core', value: 'Heavy-duty flush core with hardwood lipping' },
        ],
        priceLabel: 'Enquire for Price',
        image: '/images/doors/13-bronze-grid-door.webp',
        imageAlt: 'Luxury designer veneer door DW-13 with bronze geometric mesh inlay',
        mediaStatus: 'verified',
      },
      {
        id: 'dw-veneer-luxury-34',
        code: 'DW-34',
        title: 'Luxury Designer Door Collection — Espresso Brass Shield',
        subcategory: 'Brass & Sculpted Veneer',
        finishNote: 'Smoked Timber Veneer · Brushed Brass Handle Plate',
        description:
          'Statement flush designer veneer door accented by an asymmetric brushed brass shield backplate and fine vertical shadow groove.',
        specs: [
          { label: 'Collection', value: 'Luxury Designer Door Collection' },
          { label: 'Hardware Accent', value: 'Asymmetric Brushed Brass Plate' },
          { label: 'Finish', value: 'Smoked Espresso Timber Veneer' },
        ],
        priceLabel: 'Enquire for Price',
        image: '/images/doors/34-dark-brass-accent-door.webp',
        imageAlt: 'Luxury designer espresso veneer door with brushed brass shield accent',
        mediaStatus: 'verified',
      },
      {
        id: 'dw-veneer-luxury-20',
        code: 'DW-20',
        title: 'Luxury Designer Door Collection — Woven Charcoal Relief',
        subcategory: 'Brass & Sculpted Veneer',
        finishNote: 'Charcoal Veneer Surrounds · Sculpted Woven Band',
        description:
          'Bespoke designer door pairing recessed dark veneer rails with a tactile woven central band for upscale bedrooms and executive suites.',
        specs: [
          { label: 'Collection', value: 'Luxury Designer Door Collection' },
          { label: 'Texture', value: 'Recessed Timber & Woven Relief' },
          { label: 'Sizing', value: 'Standard & Custom Floor-to-Ceiling' },
        ],
        priceLabel: 'Enquire for Price',
        image: '/images/doors/20-charcoal-woven-accent-door.webp',
        imageAlt: 'Charcoal designer veneer door with woven architectural accent band',
        mediaStatus: 'verified',
      },
      {
        id: 'dw-veneer-fluted',
        code: 'DW-VNF',
        title: 'Vertical Fluted Walnut Veneer Edition',
        subcategory: 'Luxury Designer Collection',
        finishNote: 'Natural Walnut Veneer · Concealed Frame Option',
        description:
          'Tall vertical fluted walnut veneer surface delivering continuous architectural rhythm across corridors and master bedroom entrances.',
        specs: [
          { label: 'Surface', value: 'Natural Walnut Veneer' },
          { label: 'Milling', value: 'CNC Vertical Fluting' },
          { label: 'Frame', value: 'Compatible with 50mm Teak Frame' },
        ],
        priceLabel: 'Enquire for Price',
        image: '/src/assets/images/gallery_fluted_walnut_door_1795423050164.jpg',
        imageAlt: 'Vertical fluted walnut veneer luxury designer door',
        mediaStatus: 'verified',
      },
    ],
    video: {
      id: 'vid-veneer-press',
      eyebrow: 'Veneer Craft & CNC Precision',
      title: '50mm Teakwood Framing & Veneer Door Pressing',
      description:
        'A closer look at how natural timber veneers, radial sunburst layouts, and 50mm teakwood frames are pressed, trimmed, and finished.',
      durationLabel: 'Veneer Craftsmanship Preview',
      poster: '/images/doors/sunburst-teakwood-veneer.jpeg',
      posterAlt: 'Sunburst Teakwood & Veneer architectural door craftsmanship',
      highlights: [
        '50mm teakwood perimeter frame integration',
        'Book-matched & sunburst veneer sheet alignment',
        'Brass & metallic inlay grooving',
      ],
    },
  },

  'laminate-doors': {
    slug: 'laminate-doors',
    route: '/categories/laminate-doors',
    numeral: '04',
    title: 'Laminate Doors',
    tagline: 'Scratch-Resistant Wood Grains, Metallic Inlays & Bulk Project Flush Doors',
    intro:
      'Designed for calm contemporary residences, apartments, and multi-unit builder developments, our Laminate Doors pair dense flush cores with high-pressure architectural laminates and brushed metallic inlay strips.',
    heroImage: '/images/doors/16-light-wood-metal-accent-door.webp',
    heroImageAlt: 'DoorsWorld light oak laminated flush door with metallic inlay strips',
    secondaryImage: '/src/assets/images/door_laminated_decorative_1795423051322.jpg',
    secondaryImageAlt: 'Decorative laminated wooden flush door with horizontal brushed brass inlay',
    overviewHighlights: [
      'High-Pressure Textured Timber Laminates',
      'Brushed Brass & Steel Inlay Grooves',
      'Consistent Bulk Supply for Builders',
    ],
    filters: [
      'All',
      'Metallic Inlay Laminates',
      'Wood-Grain Flush Doors',
      'Commercial & Project Flush',
    ],
    products: [
      {
        id: 'dw-door-16',
        code: 'DW-16',
        title: 'Light Oak Metallic Inlay Laminate Door',
        subcategory: 'Metallic Inlay Laminates',
        finishNote: 'Clean Wood-Grain Laminate · Brushed Inlay Strip',
        description:
          'Smooth flushed laminated door highlighted by fine horizontal bronze strips and matching linear handle.',
        specs: [
          { label: 'Core', value: 'High-density tubular / solid flush core' },
          { label: 'Inlay', value: 'Brushed metallic horizontal strips' },
          { label: 'Resistance', value: 'Scratch & daily wear resistant' },
        ],
        priceLabel: 'Enquire for Price',
        image: '/images/doors/16-light-wood-metal-accent-door.webp',
        imageAlt: 'DoorsWorld light wood laminated door with metallic inlay strips',
        mediaStatus: 'verified',
      },
      {
        id: 'dw-lam-brass',
        code: 'DW-LM02',
        title: 'Burma Teak Laminate Brass-Line Flush Door',
        subcategory: 'Metallic Inlay Laminates',
        finishNote: 'Burma Teak HPL · Flush Brushed Brass Trim',
        description:
          'Warm Burma teak-tone laminate door accented with crisp inlaid metallic lines—ideal for bedrooms, apartments, and interior passages.',
        specs: [
          { label: 'Laminate', value: 'Burma Teak Textured HPL' },
          { label: 'Edge Banding', value: 'Seamless PVC / Hardwood lipping' },
          { label: 'Order Type', value: 'Single Home & Builder Bulk Lots' },
        ],
        priceLabel: 'Enquire for Price',
        image: '/src/assets/images/door_laminated_decorative_1795423051322.jpg',
        imageAlt: 'Burma teak laminated flush door with brushed brass inlay',
        mediaStatus: 'verified',
      },
      {
        id: 'dw-lam-pivot',
        code: 'DW-LM03',
        title: 'Tall Architectural Walnut Laminate Shutter',
        subcategory: 'Wood-Grain Flush Doors',
        finishNote: 'Synchronized Grain HPL · Floor-to-Ceiling Format',
        description:
          'Minimalist flush grain laminate door engineered for tall modern room apertures with concealed or standard mortise hardware.',
        specs: [
          { label: 'Height Range', value: '7 ft Standard up to Custom Tall' },
          { label: 'Grain', value: 'Vertical Synchronized Walnut HPL' },
          { label: 'Maintenance', value: 'Zero-polish wipe-clean surface' },
        ],
        priceLabel: 'Enquire for Price',
        image: '/src/assets/images/gallery_tall_pivot_door_1795423050505.jpg',
        imageAlt: 'Tall minimalist wood-grain laminate architectural interior door',
        mediaStatus: 'verified',
      },
      {
        id: 'dw-lam-swatch',
        code: 'DW-LM04',
        title: 'Synchronized Fluted & Matte Laminate Collection',
        subcategory: 'Commercial & Project Flush',
        finishNote: 'Architect Palette · Multi-Shade Project Series',
        description:
          'Standardized project flush doors available in neutral stone, greige, ash, and warm oak laminates for consistent multi-floor residential towers.',
        specs: [
          { label: 'Consistency', value: 'Uniform batch colour across floors' },
          { label: 'Supply', value: 'Factory-direct bulk dispatch' },
          { label: 'Thickness', value: '32mm to 38mm standard options' },
        ],
        priceLabel: 'Enquire for Price',
        image: '/images/kitchens/finish-fluted-swatches.webp',
        imageAlt: 'Laminate and fluted architectural finish swatches available at DoorsWorld',
        mediaStatus: 'temporary_existing',
      },
    ],
    video: {
      id: 'vid-laminate-press',
      eyebrow: 'Hot-Press Laminate Production',
      title: 'Flush Core Pressing & Metallic Inlay Grooving',
      description:
        'View how calibrated flush cores are hot-pressed with high-pressure laminates, edge-sealed, and precision-grooved for metallic strips.',
      durationLabel: 'Laminate Line Preview',
      poster: '/images/doors/16-light-wood-metal-accent-door.webp',
      posterAlt: 'Laminated door hot-press and metallic inlay craft preview',
      highlights: [
        'Calibrated core thickness for flat, warp-free shutters',
        'High-pressure laminate bonding under controlled heat',
        'Precision CNC grooving for flush metallic inlays',
      ],
    },
  },

  wardrobes: {
    slug: 'wardrobes',
    route: '/categories/wardrobes',
    numeral: '06',
    title: 'Wardrobes',
    tagline: 'Custom Sliding, Hinged Shutter & Walk-In Wardrobe Systems',
    intro:
      'Engineered alongside our modular kitchen line at Yamuna Nagar, DoorsWorld wardrobes deliver floor-to-ceiling architectural storage across sliding tracks, PU-lacquered hinged shutters, fluted doors, glass vitrines, and tailored internal organizers.',
    heroImage: '/images/kitchens/kitchen-tall-units-pantry.webp',
    heroImageAlt: 'Custom full-height architectural wardrobe and tall cabinetry joinery with internal pull-outs',
    secondaryImage: '/images/kitchens/kitchen-oak-black-pantry.webp',
    secondaryImageAlt: 'Warm oak and matte black framed wardrobe and tall closet joinery',
    overviewHighlights: [
      'Sliding, Hinged & Walk-In Configurations',
      'PU Lacquer, Laminate, Fluted & Glass Fronts',
      'Soft-Close Tracks & Internal Organizers',
    ],
    filters: [
      'All',
      'Hinged Shutter Wardrobes',
      'Sliding Wardrobes',
      'Walk-In Closets',
      'PU & Fluted Wardrobes',
    ],
    products: [
      {
        id: 'dw-wd-01',
        code: 'DW-WD01',
        title: 'Full-Height Hinged Tall Organizer Wardrobe',
        subcategory: 'Hinged Shutter Wardrobes',
        finishNote: 'Matte Architectural Finish · Internal Pull-Out Trays',
        description:
          'Floor-to-ceiling hinged wardrobe system engineered with concealed inner drawers, hanging rails, and clean minimal handle profiles.',
        specs: [
          { label: 'Format', value: 'Full-Height Hinged with Lofts' },
          { label: 'Interiors', value: 'Modular drawers, shelves & hanging' },
          { label: 'Hardware', value: 'Soft-close concealed hinges' },
        ],
        priceLabel: 'Enquire for Price',
        image: '/images/kitchens/kitchen-tall-units-pantry.webp',
        imageAlt: 'Full-height hinged wardrobe system with internal pull-out drawers',
        mediaStatus: 'temporary_existing',
      },
      {
        id: 'dw-wd-02',
        code: 'DW-WD02',
        title: 'Oak & Matte Black Walk-In Closet System',
        subcategory: 'Walk-In Closets',
        finishNote: 'Warm Timber Carcass · Tinted Glass & Black Framing',
        description:
          'Bespoke walk-in dressing suite pairing warm oak cabinetry with matte black aluminium-framed glass display sections and LED channels.',
        specs: [
          { label: 'Layout', value: 'L-Shaped / Parallel Walk-In' },
          { label: 'Lighting', value: 'Integrated warm LED wardrobe strips' },
          { label: 'Display', value: 'Alu-framed glass accessory vitrines' },
        ],
        priceLabel: 'Enquire for Price',
        image: '/images/kitchens/kitchen-oak-black-pantry.webp',
        imageAlt: 'Oak and matte black glass-framed walk-in wardrobe joinery',
        mediaStatus: 'temporary_existing',
      },
      {
        id: 'dw-wd-03',
        code: 'DW-WD03',
        title: 'Two-Tone Taupe & Ivory Sliding Wardrobe',
        subcategory: 'Sliding Wardrobes',
        finishNote: 'Seamless Matte PU / Acrylic · Quiet Track System',
        description:
          'Space-saving sliding door wardrobe suited to contemporary urban bedrooms where clean vertical surfaces meet effortless glide.',
        specs: [
          { label: 'Mechanism', value: 'Heavy-duty soft-close sliding track' },
          { label: 'Finish Options', value: 'PU Matte, Acrylic & Laminate' },
          { label: 'Customization', value: 'Wall-to-wall made-to-measure' },
        ],
        priceLabel: 'Enquire for Price',
        image: '/images/kitchens/kitchen-two-tone-taupe-tall.webp',
        imageAlt: 'Two-tone taupe and ivory sliding tall wardrobe elevation',
        mediaStatus: 'temporary_existing',
      },
      {
        id: 'dw-wd-04',
        code: 'DW-WD04',
        title: 'Fluted PU & Brass Pull Wardrobe Series',
        subcategory: 'PU & Fluted Wardrobes',
        finishNote: 'Fluted Detail · Custom Shade Palette',
        description:
          'Architectural fluted wardrobe shutters finished in dust-free PU lacquer and paired with brushed brass or matte black bar pulls.',
        specs: [
          { label: 'Shutter Style', value: 'CNC Fluted / Shaker Profiles' },
          { label: 'Hardware', value: 'Brushed Brass or Matte Black Pulls' },
          { label: 'Coordination', value: 'Matches DoorsWorld PU Interior Doors' },
        ],
        priceLabel: 'Enquire for Price',
        image: '/images/kitchens/finish-fluted-swatches.webp',
        imageAlt: 'Fluted PU finish specimen boards for custom wardrobes',
        mediaStatus: 'temporary_existing',
      },
    ],
    video: {
      id: 'vid-wardrobe-assembly',
      eyebrow: 'Modular Wardrobe Engineering',
      title: 'Precision Carcass Milling & Internal Storage Assembly',
      description:
        'See how custom wardrobes are planned, edge-banded, fitted with soft-close mechanisms, and coordinated to match interior room doors.',
      durationLabel: 'Wardrobe Craft Preview',
      poster: '/images/kitchens/showroom-cabinet-wall.webp',
      posterAlt: 'Wardrobe and cabinet front sample display wall at Mohali Master Gallery',
      highlights: [
        'Coordinated finishes matching bedroom doors',
        'Precision edge-banding & concealed hardware',
        'Custom internal drawer & accessory layouts',
      ],
    },
  },
};

export interface CategoryOverviewCard {
  slug: CategorySlug;
  route: AppRoute;
  numeral: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  highlights: string[];
}

export const CATEGORIES_OVERVIEW_LIST: CategoryOverviewCard[] = [
  {
    slug: 'main-teakwood-doors',
    route: '/categories/main-teakwood-doors',
    numeral: '01',
    title: 'Main Teakwood Doors',
    subtitle: 'Solid Hardwood, Chaukhats & Brass Hardware',
    description:
      'Kiln-seasoned solid teak entrance assemblies, multi-panel doors, precision chaukhats, and antique brass hardware.',
    image: '/images/doors/14-wood-grid-entrance-door.webp',
    imageAlt: 'Main Teakwood Entrance Door',
    highlights: ['Solid Panel & Entrance Doors', 'Teak, Sal & Kapur Frames', 'Solid Brass Hardware'],
  },
  {
    slug: 'pu-paint-doors',
    route: '/categories/pu-paint-doors',
    numeral: '02',
    title: 'PU Paint Doors',
    subtitle: 'Fluted, Tufted & Multi-Coat PU Shutters',
    description:
      'Smooth polyurethane spray-coated interior doors, vertical fluted designs, and acoustic tufted bedroom shutters.',
    image: '/images/doors/31-beige-textured-modern-door.webp',
    imageAlt: 'PU Paint Fluted Modern Door',
    highlights: ['Multi-Coat PU Finish', 'Fluted & Modern Profiles', 'Acoustic Tufted Options'],
  },
  {
    slug: 'veneer-doors',
    route: '/categories/veneer-doors',
    numeral: '03',
    title: 'Veneer Doors',
    subtitle: 'Sunburst · Premium Veneer · 50mm Teak Frame',
    description:
      'Featuring Sunburst Teakwood & Veneer doors, Premium Veneer series, and 50mm teakwood frame with veneer doors.',
    image: '/images/doors/sunburst-teakwood-veneer.jpeg',
    imageAlt: 'Sunburst Teakwood & Veneer Entrance Door',
    highlights: ['Sunburst Teakwood & Veneer', 'Premium Veneer', 'Teakwood Frame (50mm)'],
  },
  {
    slug: 'laminate-doors',
    route: '/categories/laminate-doors',
    numeral: '04',
    title: 'Laminate Doors',
    subtitle: 'Wood-Grain Flush & Metallic Inlay',
    description:
      'Resilient flush doors surfaced in architectural laminates and brushed metallic strips for homes and bulk builder projects.',
    image: '/images/doors/16-light-wood-metal-accent-door.webp',
    imageAlt: 'Laminate Metallic Inlay Door',
    highlights: ['Metallic Strip Inlays', 'Synchronized Timber HPL', 'Bulk Builder Supply'],
  },
  {
    slug: 'modular-kitchens',
    route: '/categories/modular-kitchens',
    numeral: '05',
    title: 'Modular Kitchens',
    subtitle: 'European, Classic, Modern & Island Kitchens',
    description:
      'Complete customised kitchen layouts, KKK-series shutter collections, 24 colour palettes, and architectural hardware.',
    image: '/images/kitchens/hero-sage-island.webp',
    imageAlt: 'European Modular Island Kitchen',
    highlights: ['Straight, L, U & Island', 'KKK-Series Shutters', 'PU, Acrylic & Laminate'],
  },
  {
    slug: 'wardrobes',
    route: '/categories/wardrobes',
    numeral: '06',
    title: 'Wardrobes',
    subtitle: 'Sliding, Hinged & Walk-In Wardrobes',
    description:
      'Floor-to-ceiling wardrobe systems crafted in matching PU lacquer, fluted profiles, glass vitrines, and timber finishes.',
    image: '/images/kitchens/kitchen-tall-units-pantry.webp',
    imageAlt: 'Custom Full-Height Modular Wardrobe',
    highlights: ['Sliding & Hinged Systems', 'Walk-In Dressing Suites', 'Matched Door Finishes'],
  },
];
