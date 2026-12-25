import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Factory,
  Maximize2,
  MessageCircle,
  X,
} from 'lucide-react';
import { buildWhatsAppUrl, BUSINESS_INFO } from '../data/doorWorldData';
import {
  FACTORY_STAGE_CARDS,
  GALLERY_MEDIA_ITEMS,
  GALLERY_TABS,
  GALLERY_VIDEOS,
  GalleryMediaCard,
  GalleryTabId,
  GalleryVideoEntry,
  SHOWROOM_TOUR_VIDEO,
} from '../data/galleryData';
import { useMotionCapabilities } from '../hooks/useMotionCapabilities';
import { LazyVideoPlayer } from '../components/LazyVideoPlayer';
import { SafeImage } from '../components/SafeImage';
import type { UploadedMediaRecord } from '../components/AdminMediaUploader';

interface GalleryPageProps {
  initialTab?: GalleryTabId;
  hasAnnouncement: boolean;
  onNavigate: (href: string) => void;
}

export function GalleryPage({
  initialTab = 'factory-setup',
  hasAnnouncement,
  onNavigate,
}: GalleryPageProps) {
  const { prefersReducedMotion } = useMotionCapabilities();
  const [activeTab, setActiveTab] = useState<GalleryTabId>(initialTab);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [uploadedLibrary, setUploadedLibrary] = useState<UploadedMediaRecord[]>([]);

  useEffect(() => {
    setActiveTab(initialTab);
    setLightboxIdx(null);
  }, [initialTab]);

  useEffect(() => {
    let active = true;
    fetch('/api/media/library')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { items?: UploadedMediaRecord[] } | null) => {
        if (active && data && Array.isArray(data.items)) {
          setUploadedLibrary(data.items);
        }
      })
      .catch(() => {
        // graceful fallback when backend manifest is unavailable
      });
    return () => {
      active = false;
    };
  }, []);

  const activeTabMeta = useMemo(
    () => GALLERY_TABS.find((t) => t.id === activeTab) ?? GALLERY_TABS[0],
    [activeTab]
  );

  const tabImages: GalleryMediaCard[] = useMemo(() => {
    if (activeTab === 'manufacturing-videos') return [];
    const base = GALLERY_MEDIA_ITEMS.filter((item) => item.tab === activeTab);
    const dynamicImages: GalleryMediaCard[] = uploadedLibrary
      .filter((item) => item.mediaType === 'image' && item.category === activeTab)
      .map((item) => ({
        id: item.id,
        tab: activeTab,
        title: item.title,
        categoryBadge: 'Uploaded Media',
        caption: item.caption,
        image: item.url,
        imageAlt: item.title,
      }));
    return [...dynamicImages, ...base];
  }, [activeTab, uploadedLibrary]);

  const dynamicVideos: GalleryVideoEntry[] = useMemo(() => {
    return uploadedLibrary
      .filter(
        (item) =>
          item.mediaType === 'video' &&
          (item.category === 'manufacturing-videos' || item.category === 'showroom-gallery')
      )
      .map((item) => ({
        id: item.id,
        eyebrow: item.category === 'showroom-gallery' ? 'Mohali Master Gallery · Uploaded Video' : 'Uploaded Manufacturing Video',
        title: item.title,
        durationLabel: 'HD MP4',
        description: item.caption,
        poster: '/src/assets/images/hero_sunlit_teak_showroom_1795423538188.jpg',
        posterAlt: item.title,
        videoSrc: item.url,
        highlights: ['Uploaded directly to Cloudflare R2', 'Lazy-loaded HD playback with fullscreen'],
        recommendedPath: item.key,
      }));
  }, [uploadedLibrary]);

  const showroomDynamicVideos = useMemo(
    () =>
      dynamicVideos.filter((v) => v.eyebrow.includes('Mohali Master Gallery')),
    [dynamicVideos]
  );

  const allManufacturingVideos = useMemo(() => {
    const uploadedMfg = uploadedLibrary.filter(
      (item) => item.mediaType === 'video' && item.category === 'manufacturing-videos'
    );
    const consumedIds = new Set<string>();

    const mergedStatic = GALLERY_VIDEOS.map((slot) => {
      const slotTitle = slot.title.toLowerCase();
      const matched = uploadedMfg.find((u) => {
        const uTitle = u.title.toLowerCase();
        return (
          uTitle === slotTitle ||
          (slot.id === 'vid-cnc-carving-assembly' &&
            (uTitle.includes('cnc') || u.key.toLowerCase().includes('cnc')))
        );
      });
      if (!matched) return slot;
      consumedIds.add(matched.id);
      return {
        ...slot,
        videoSrc: matched.url,
        recommendedPath: matched.key,
      };
    });

    const extraUploaded = dynamicVideos.filter(
      (v) => !v.eyebrow.includes('Mohali Master Gallery') && !consumedIds.has(v.id)
    );
    return [...extraUploaded, ...mergedStatic];
  }, [dynamicVideos, uploadedLibrary]);

  useEffect(() => {
    if (lightboxIdx === null || tabImages.length === 0) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIdx(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % tabImages.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + tabImages.length) % tabImages.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx, tabImages.length]);

  const handleTabSwitch = (nextTab: GalleryTabId) => {
    setActiveTab(nextTab);
    setLightboxIdx(null);
    if (typeof window !== 'undefined') {
      const nextUrl = `/gallery?tab=${nextTab}`;
      window.history.replaceState({}, '', nextUrl);
    }
  };

  const topPadClass = hasAnnouncement
    ? 'pt-[96px] lg:pt-[152px]'
    : 'pt-[88px] lg:pt-[124px]';

  const activeLightboxItem =
    lightboxIdx !== null ? tabImages[lightboxIdx] ?? null : null;

  return (
    <div className="bg-[#0E0C0A] text-[#FBF8F3]">
      {/* 1. GALLERY & MANUFACTURING HERO */}
      <section
        aria-labelledby="gallery-hero-heading"
        className={`relative overflow-hidden bg-[#0E0C0A] text-[#FBF8F3] pb-14 lg:pb-20 border-b border-[#E6C98B]/20 ${topPadClass}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_15%,rgba(15,59,51,0.42)_0%,rgba(14,12,10,0)_55%)]"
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
                <Factory className="w-4 h-4" aria-hidden="true" />
                <span className="type-eyebrow font-semibold">
                  Gallery &amp; Manufacturing · Yamuna Nagar &amp; Mohali
                </span>
              </div>
              <h1
                id="gallery-hero-heading"
                className="type-hero font-semibold text-[#FBF8F3] mb-5"
              >
                From Raw Timber to{' '}
                <span className="italic font-medium text-[#E6C98B] block sm:inline">
                  Refined Craftsmanship.
                </span>
              </h1>
              <p className="type-body text-[#F1E8DA]/88 max-w-[58ch]">
                Inspect our Yamuna Nagar factory setup, lazy-loaded manufacturing and CNC carving walkthroughs, kiln-seasoned timber and hardware specimens, Mohali Master Gallery displays, and completed residential installations.
              </p>
            </motion.div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3">
              <a
                href={buildWhatsAppUrl(
                  `Hello ${BUSINESS_INFO.contactPerson}, I explored the DoorsWorld Manufacturing Gallery and would like to arrange a showroom or factory consultation.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] inline-flex items-center justify-center gap-2 bg-[#B8733B] hover:bg-[#E6C98B] text-[#FBF8F3] hover:text-[#0E0C0A] text-xs uppercase tracking-[0.18em] font-semibold px-6 py-3.5 rounded-[4px] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Book Factory / Showroom Visit</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate('/categories')}
                className="min-h-[44px] inline-flex items-center justify-center gap-2 border border-[#E6C98B]/45 hover:border-[#E6C98B] text-[#E6C98B] text-xs uppercase tracking-[0.18em] font-semibold px-5 py-2.5 rounded-[4px] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Browse All 6 Categories</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* 4-Stage Manufacturing Workflow Ribbon */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FACTORY_STAGE_CARDS.map((stage) => (
              <div
                key={stage.numeral}
                className="bg-[#1C1511] border border-[#E6C98B]/20 rounded-[4px] p-5"
              >
                <span className="font-display text-xl font-semibold text-[#E6C98B] tabular-nums block mb-2">
                  {stage.numeral}
                </span>
                <h2 className="font-display text-lg font-semibold text-[#FBF8F3] mb-1.5">
                  {stage.title}
                </h2>
                <p className="text-xs text-[#F1E8DA]/78 leading-relaxed">
                  {stage.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. FIVE REQUIRED GALLERY TABS */}
      <section
        aria-labelledby="gallery-tabs-heading"
        className="py-14 lg:py-24 bg-[#FBF8F3] text-[#0E0C0A]"
      >
        <div className="max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <p className="type-eyebrow text-[#B8733B] font-semibold mb-2">
                {activeTabMeta.eyebrow}
              </p>
              <h2
                id="gallery-tabs-heading"
                className="type-h2 font-semibold text-[#0E0C0A]"
              >
                {activeTabMeta.label}
              </h2>
            </div>
            <p className="type-body text-[#8A7F73] max-w-[46ch]">
              {activeTabMeta.description}
            </p>
          </div>

          {/* Interactive 5-Tab Bar */}
          <div
            role="tablist"
            aria-label="Gallery & Manufacturing Sections"
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4 mb-10 border-b border-[#B8733B]/25"
          >
            {GALLERY_TABS.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleTabSwitch(tab.id)}
                  className={`min-h-[44px] px-4 py-2.5 rounded-[4px] text-xs uppercase tracking-[0.15em] font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    isSelected
                      ? 'bg-[#0E0C0A] text-[#E6C98B]'
                      : 'bg-[#F1E8DA] text-[#0E0C0A] border border-[#B8733B]/25 hover:border-[#B8733B]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* TAB CONTENT: MANUFACTURING VIDEOS */}
          {activeTab === 'manufacturing-videos' ? (
            <div className="space-y-8">
              <div className="bg-[#0F3B33] text-[#FBF8F3] border border-[#E6C98B]/25 rounded-[4px] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <p>
                  <strong className="text-[#E6C98B]">Lazy-Loaded Video Playback:</strong>{' '}
                  Each video loads only when clicked, opens muted-first with custom controls, and never preloads multiple video files simultaneously.
                </p>
                <span className="uppercase tracking-[0.16em] text-[#E6C98B] shrink-0 font-semibold">
                  {allManufacturingVideos.length} Walkthrough Slots
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {allManufacturingVideos.map((vid) => (
                  <LazyVideoPlayer
                    key={vid.id}
                    eyebrow={vid.eyebrow}
                    title={vid.title}
                    description={vid.description}
                    durationLabel={vid.durationLabel}
                    poster={vid.poster}
                    posterAlt={vid.posterAlt}
                    videoSrc={vid.videoSrc}
                    highlights={vid.highlights}
                    recommendedPathNote={vid.recommendedPath}
                    aspectRatio={vid.aspectRatio}
                  />
                ))}
              </div>
            </div>
          ) : (
            /* TAB CONTENT: SHOWROOM FEATURED VIDEO + IMAGE GRIDS */
            <div className="space-y-10">
              {activeTab === 'showroom-gallery' && (
                <div className="space-y-8">
                  <LazyVideoPlayer
                    eyebrow={SHOWROOM_TOUR_VIDEO.eyebrow}
                    title={SHOWROOM_TOUR_VIDEO.title}
                    description={SHOWROOM_TOUR_VIDEO.description}
                    durationLabel={SHOWROOM_TOUR_VIDEO.durationLabel}
                    poster={SHOWROOM_TOUR_VIDEO.poster}
                    posterAlt={SHOWROOM_TOUR_VIDEO.posterAlt}
                    videoSrc={SHOWROOM_TOUR_VIDEO.videoSrc}
                    highlights={SHOWROOM_TOUR_VIDEO.highlights}
                    recommendedPathNote={SHOWROOM_TOUR_VIDEO.recommendedPath}
                  />

                  {showroomDynamicVideos.length > 0 && (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                      {showroomDynamicVideos.map((vid) => (
                        <LazyVideoPlayer
                          key={vid.id}
                          eyebrow={vid.eyebrow}
                          title={vid.title}
                          description={vid.description}
                          durationLabel={vid.durationLabel}
                          poster={vid.poster}
                          posterAlt={vid.posterAlt}
                          videoSrc={vid.videoSrc}
                          highlights={vid.highlights}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {tabImages.map((card, idx) => (
                <article
                  key={card.id}
                  className="group bg-[#F1E8DA]/60 border border-[#B8733B]/25 hover:border-[#B8733B] rounded-[4px] overflow-hidden flex flex-col justify-between transition-colors"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => setLightboxIdx(idx)}
                      aria-label={`Zoom image: ${card.title}`}
                      className="relative aspect-[4/3] w-full overflow-hidden bg-[#1C1511] block cursor-pointer"
                    >
                      <SafeImage
                        src={card.image}
                        alt={card.imageAlt}
                        loading="lazy"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="w-full h-full object-cover editorial-photo transition-transform duration-700 lg:group-hover:scale-[1.04]"
                      />
                      <span className="absolute top-3 left-3 bg-[#0E0C0A]/85 border border-[#E6C98B]/40 text-[#E6C98B] text-[10px] uppercase tracking-[0.18em] font-semibold px-2.5 py-1 rounded-[3px]">
                        {card.categoryBadge}
                      </span>
                      <span className="absolute bottom-3 right-3 w-9 h-9 rounded-[4px] bg-[#0E0C0A]/85 border border-[#E6C98B]/40 text-[#E6C98B] flex items-center justify-center opacity-90 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity">
                        <Maximize2 className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </button>

                    <div className="p-5">
                      <h3 className="font-display text-xl font-semibold text-[#0E0C0A] mb-1.5">
                        {card.title}
                      </h3>
                      <p className="text-sm text-[#0E0C0A]/80 leading-relaxed">
                        {card.caption}
                      </p>
                      {card.assetNote && (
                        <p className="text-[11px] text-[#8A7F73] mt-2 pt-2 border-t border-[#B8733B]/15">
                          {card.assetNote}
                        </p>
                      )}
                    </div>
                  </div>
                </article>
              ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <div id="footer-visibility-sentinel" className="h-px w-full pointer-events-none" />

      {/* GALLERY IMAGE ZOOM LIGHTBOX */}
      {activeLightboxItem && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-[1200] bg-[#0E0C0A]/94 flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-[#1C1511] border border-[#E6C98B]/35 rounded-[4px] overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close gallery zoom"
              className="absolute top-3 right-3 z-20 w-11 h-11 rounded-[4px] bg-[#0E0C0A]/85 border border-[#E6C98B]/40 text-[#FBF8F3] flex items-center justify-center cursor-pointer hover:bg-[#B8733B] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative bg-[#0E0C0A] flex items-center justify-center max-h-[68svh]">
              <SafeImage
                src={activeLightboxItem.image}
                alt={activeLightboxItem.imageAlt}
                loading="eager"
                className="max-h-[68svh] w-auto object-contain mx-auto"
              />
              {tabImages.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() =>
                      setLightboxIdx((lightboxIdx - 1 + tabImages.length) % tabImages.length)
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-[4px] bg-[#0E0C0A]/85 border border-[#E6C98B]/40 text-[#FBF8F3] hover:bg-[#0F3B33] flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() =>
                      setLightboxIdx((lightboxIdx + 1) % tabImages.length)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-[4px] bg-[#0E0C0A]/85 border border-[#E6C98B]/40 text-[#FBF8F3] hover:bg-[#0F3B33] flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[#E6C98B]/20">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-[#E6C98B] font-semibold">
                  {activeLightboxItem.categoryBadge}
                </p>
                <h3 className="font-display text-xl font-semibold text-[#FBF8F3] mt-1">
                  {activeLightboxItem.title}
                </h3>
                <p className="text-xs text-[#F1E8DA]/80 mt-1">{activeLightboxItem.caption}</p>
              </div>

              <a
                href={buildWhatsAppUrl(
                  `Hello ${BUSINESS_INFO.contactPerson}, I viewed "${activeLightboxItem.title}" in the DoorsWorld Gallery and would like more information.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 bg-[#B8733B] hover:bg-[#E6C98B] text-[#FBF8F3] hover:text-[#0E0C0A] text-xs uppercase tracking-[0.18em] font-semibold px-5 py-2.5 rounded-[4px] whitespace-nowrap transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Enquire on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
