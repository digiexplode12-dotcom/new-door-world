export type MediaStatus = 'verified' | 'temporary_existing' | 'awaiting_client_upload';

export interface MediaAssetRecord {
  id: string;
  section: string;
  label: string;
  currentSrc: string;
  posterSrc?: string;
  recommendedClientPath: string;
  status: MediaStatus;
  notes: string;
}

/**
 * Clearly defined media asset mapping for DoorsWorld.
 * Retains all verified existing product images and tracks slots where
 * client-supplied photographs or MP4 videos should be dropped in.
 */
export const MEDIA_ASSET_MAPPING: MediaAssetRecord[] = [
  {
    id: 'vid-factory-preview',
    section: 'Homepage · Manufacturing Preview',
    label: 'Short Factory & Craftsmanship Preview Video',
    currentSrc: '',
    posterSrc: '/src/assets/images/macro_teak_wood_grain_1795429393983.jpg',
    recommendedClientPath: '/videos/factory-preview.mp4',
    status: 'awaiting_client_upload',
    notes: 'Short compressed MP4 preview (15–30s) of raw timber seasoning, CNC carving, and door assembly.',
  },
  {
    id: 'vid-company-tour',
    section: 'Gallery · Manufacturing Videos',
    label: 'From Manufacturing to Masterpiece (1:20)',
    currentSrc: '/videos/showroom-gallery-tour.mp4',
    posterSrc: '/images/gallery/manufacturing-to-masterpiece-thumb.jpg',
    recommendedClientPath: '/videos/showroom-gallery-tour.mp4',
    status: 'verified',
    notes: 'Reuses verified R2 object videos/showroom-gallery-tour.mp4 in Manufacturing Videos.',
  },
  {
    id: 'vid-showroom-walkthrough',
    section: 'Gallery · Showroom Gallery',
    label: 'Explore Our Master Gallery (3:21)',
    currentSrc: '/videos/showroom-walkthrough.mp4',
    posterSrc: '/images/gallery/showroom-walkthrough-thumb.jpg',
    recommendedClientPath: '/videos/showroom-walkthrough.mp4',
    status: 'verified',
    notes: 'Uploaded to Cloudflare R2 (videos/showroom-walkthrough.mp4) and integrated in Showroom Gallery.',
  },
  {
    id: 'vid-cnc-carving',
    section: 'Gallery · Manufacturing Videos / Veneer & Teakwood',
    label: 'CNC Precision Carving & Door Panel Grooving (0:29)',
    currentSrc: '/videos/cnc-door-carving.mp4',
    posterSrc: '/images/gallery/cnc-door-carving-thumb.jpg',
    recommendedClientPath: '/videos/cnc-door-carving.mp4',
    status: 'verified',
    notes: 'Uploaded to Cloudflare R2 (videos/cnc-door-carving.mp4) and integrated in Manufacturing Videos.',
  },
  {
    id: 'vid-pu-paint-finish',
    section: 'PU Paint Doors & Modular Kitchens',
    label: 'PU Lacquer & Spray Coating Booth Demonstration',
    currentSrc: '',
    posterSrc: '/images/kitchens/finish-fluted-swatches.webp',
    recommendedClientPath: '/videos/pu-paint-finishing.mp4',
    status: 'awaiting_client_upload',
    notes: 'Compressed MP4 demonstrating multi-coat PU lacquer spray finishing and curing.',
  },
  {
    id: 'img-veneer-sunburst',
    section: 'Veneer Doors',
    label: 'Sunburst Teakwood & Veneer',
    currentSrc: '/images/doors/sunburst-teakwood-veneer.jpeg',
    recommendedClientPath: '/images/doors/sunburst-teakwood-veneer.jpeg',
    status: 'verified',
    notes: 'Client-confirmed Sunburst Teakwood & Veneer door photo uploaded and mapped.',
  },
  {
    id: 'img-veneer-premium',
    section: 'Veneer Doors',
    label: 'Premium Veneer',
    currentSrc: '/images/doors/premium-veneer.jpeg',
    recommendedClientPath: '/images/doors/premium-veneer.jpeg',
    status: 'verified',
    notes: 'Client-confirmed Premium Veneer door photo uploaded and mapped.',
  },
  {
    id: 'img-veneer-50mm-frame',
    section: 'Veneer Doors',
    label: 'Teakwood Frame with Veneer (50mm)',
    currentSrc: '/images/doors/teakwood-frame-with-veneer-50mm.jpeg',
    recommendedClientPath: '/images/doors/teakwood-frame-with-veneer-50mm.jpeg',
    status: 'verified',
    notes: 'Client-confirmed Teakwood Frame with Veneer (50mm) door photo uploaded and mapped.',
  },
  {
    id: 'img-wardrobes-catalog',
    section: 'Categories · Wardrobes',
    label: 'Custom Hinged, Sliding & Walk-In Wardrobe Photography',
    currentSrc: '/images/kitchens/kitchen-tall-units-pantry.webp',
    recommendedClientPath: '/images/wardrobes/',
    status: 'temporary_existing',
    notes: 'Temporarily using highboard cabinetry, fluted swatches, and tall unit visuals until dedicated wardrobe photography is uploaded.',
  },
  {
    id: 'img-factory-setup',
    section: 'Gallery · Factory Setup & Factory Photographs',
    label: 'Yamuna Nagar Factory Machinery & Assembly Bays',
    currentSrc: '/src/assets/images/door_frames_chaukhat_1795423050222.jpg',
    recommendedClientPath: '/images/factory/',
    status: 'temporary_existing',
    notes: 'Temporarily mapped to existing timber plank, chaukhat, and sample board photographs until actual factory floor photos are uploaded.',
  },
];
