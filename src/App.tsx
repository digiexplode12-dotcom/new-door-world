import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { AnnouncementBar } from './components/AnnouncementBar';
import { ArchWholesaleBanner } from './components/ArchWholesaleBanner';
import { BigNumbersBand } from './components/BigNumbersBand';
import { CategoryDetailPage } from './components/CategoryDetailPage';
import { ContactSection } from './components/ContactSection';
import { DoorConfigurator } from './components/DoorConfigurator';
import { DoorOpeningCtaBanner } from './components/DoorOpeningCtaBanner';
import { DoorPanelCollections } from './components/DoorPanelCollections';
import { EditorialReviews } from './components/EditorialReviews';
import { EditorialStory } from './components/EditorialStory';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { HomeManufacturingSection } from './components/HomeManufacturingSection';
import { HomePanIndiaBand } from './components/HomePanIndiaBand';
import { HorizontalGallery } from './components/HorizontalGallery';
import { Navbar } from './components/Navbar';
import { ScrollProgress, SectionIndicator } from './components/ScrollProgress';
import { SpotlightGrainBanner } from './components/SpotlightGrainBanner';
import { StatsRibbonBanner } from './components/StatsRibbonBanner';
import { TiltedRibbonsBanner } from './components/TiltedRibbonsBanner';
import { CATEGORY_CONFIGS } from './data/categoriesData';
import { AppRoute } from './data/doorWorldData';
import { GalleryTabId } from './data/galleryData';
import { useMotionCapabilities } from './hooks/useMotionCapabilities';
import { AboutUsPage } from './pages/AboutUsPage';
import { AdminMediaPage } from './pages/AdminMediaPage';
import { CategoriesOverviewPage } from './pages/CategoriesOverviewPage';
import { ContactPage } from './pages/ContactPage';
import { GalleryPage } from './pages/GalleryPage';
import { KitchensPage } from './pages/KitchensPage';
import { PanIndiaPage } from './pages/PanIndiaPage';

gsap.registerPlugin(ScrollTrigger);

function normalizePath(pathname: string): AppRoute {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (cleaned === '/about-us') return '/about-us';
  if (cleaned === '/categories' || cleaned === '/doors' || cleaned === '/collections') {
    return '/categories';
  }
  if (cleaned === '/categories/main-teakwood-doors') return '/categories/main-teakwood-doors';
  if (cleaned === '/categories/pu-paint-doors') return '/categories/pu-paint-doors';
  if (cleaned === '/categories/veneer-doors') return '/categories/veneer-doors';
  if (cleaned === '/categories/laminate-doors') return '/categories/laminate-doors';
  if (cleaned === '/categories/modular-kitchens' || cleaned === '/kitchens') {
    return '/categories/modular-kitchens';
  }
  if (cleaned === '/categories/wardrobes') return '/categories/wardrobes';
  if (cleaned === '/gallery') return '/gallery';
  if (cleaned === '/pan-india-presence') return '/pan-india-presence';
  if (cleaned === '/contact-us') return '/contact-us';
  if (cleaned === '/admin/media') return '/admin/media';
  return '/';
}

const VALID_GALLERY_TABS: GalleryTabId[] = [
  'factory-setup',
  'manufacturing-videos',
  'factory-photographs',
  'showroom-gallery',
  'completed-projects',
];

function parseGalleryTab(search: string): GalleryTabId {
  const params = new URLSearchParams(search);
  const tab = params.get('tab') as GalleryTabId | null;
  return tab && VALID_GALLERY_TABS.includes(tab) ? tab : 'factory-setup';
}

const ROUTE_META: Record<AppRoute, { title: string; description: string }> = {
  '/': {
    title: 'DoorsWorld | Architectural Doors, Modular Kitchens & Wardrobes — Mohali & Yamuna Nagar',
    description:
      'DoorsWorld Master Gallery in Sector 82, JLPL, Mohali & Manufacturing Factory in Yamuna Nagar manufactures Main Teakwood Doors, PU Paint Doors, Veneer Doors, Laminate Doors, Modular Kitchens & Wardrobes. Call +91 98120 05418.',
  },
  '/about-us': {
    title: 'About Us | DoorsWorld — Manufacturing Craft & Mohali Master Gallery',
    description:
      'Learn about DoorsWorld: Yamuna Nagar manufacturing capabilities, CNC wood carving, PU lacquer booths, Mohali Master Gallery experience, and B2B & retail solutions.',
  },
  '/categories': {
    title: 'Product Categories | DoorsWorld — 6 Divisions of Doors, Kitchens & Wardrobes',
    description:
      'Explore all six DoorsWorld product categories: Main Teakwood Doors, PU Paint Doors, Veneer Doors, Laminate Doors, Modular Kitchens, and Wardrobes.',
  },
  '/categories/main-teakwood-doors': {
    title: 'Main Teakwood Doors | DoorsWorld — Solid Entrances, Chaukhats & Brass Hardware',
    description:
      'Explore kiln-seasoned Main Teakwood Doors, multi-panel hardwood doors, custom teak chaukhats, and solid brass mortise hardware from DoorsWorld.',
  },
  '/categories/pu-paint-doors': {
    title: 'PU Paint Doors | DoorsWorld — Fluted, Acoustic & Multi-Coat PU Lacquer Doors',
    description:
      'Smooth polyurethane spray-coated interior doors, vertical fluted shutters, and acoustic tufted bedroom doors crafted in dust-controlled booths.',
  },
  '/categories/veneer-doors': {
    title: 'Veneer Doors | DoorsWorld — 50mm Teakwood Frame, Sunburst & Designer Collection',
    description:
      'Discover DoorsWorld Veneer Doors featuring 50mm teakwood frames with veneer doors, veneer with wood sunburst designs, and luxury designer doors.',
  },
  '/categories/laminate-doors': {
    title: 'Laminate Doors | DoorsWorld — Wood-Grain Flush & Metallic Inlay Doors',
    description:
      'High-pressure textured wood-grain laminate flush doors with brushed brass and steel inlays for modern homes and builder bulk supply.',
  },
  '/categories/modular-kitchens': {
    title: 'Modular Kitchens | DoorsWorld — European, Classic, Island Kitchens & KKK Shutters',
    description:
      'Explore DoorsWorld European, Modern, Classic, and Shaker modular kitchens, KKK-series cabinet door profiles, layouts, finishes, and hardware in Mohali.',
  },
  '/categories/wardrobes': {
    title: 'Wardrobes | DoorsWorld — Sliding, Hinged & Walk-In Wardrobe Systems',
    description:
      'Custom floor-to-ceiling hinged, sliding, and walk-in wardrobes manufactured with fluted PU, timber laminate, and glass vitrine finishes.',
  },
  '/gallery': {
    title: 'Gallery & Manufacturing | DoorsWorld — From Raw Timber to Refined Craftsmanship',
    description:
      'Tour DoorsWorld Yamuna Nagar factory setup, lazy-loaded CNC carving & assembly videos, showroom gallery, and completed architectural projects.',
  },
  '/pan-india-presence': {
    title: 'PAN India Presence | DoorsWorld — B2B Dealers, Architects & Showroom Outlet',
    description:
      'Partner with DoorsWorld across India for B2B wholesale dealerships, architect & interior designer specifications, and direct showroom consultations.',
  },
  '/contact-us': {
    title: 'Contact Us | DoorsWorld — Mohali Master Gallery & Yamuna Nagar Factory',
    description:
      'Visit DoorsWorld Master Gallery at Plot No. 657, Sector 82, JLPL, Mohali or contact our Yamuna Nagar factory. Landline +91 172 2912765 · Mobile +91 98120 05418.',
  },
  '/admin/media': {
    title: 'Media Studio | DoorsWorld — Protected R2 Uploader',
    description:
      'Protected admin media upload studio for DoorsWorld architectural door, kitchen, wardrobe, factory, and showroom assets.',
  },
};

export function App() {
  const { prefersReducedMotion, isTouchDevice } = useMotionCapabilities();
  const [currentPath, setCurrentPath] = useState<AppRoute>(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );
  const [galleryTab, setGalleryTab] = useState<GalleryTabId>(() =>
    typeof window !== 'undefined' ? parseGalleryTab(window.location.search) : 'factory-setup'
  );
  const [selectedDoorType, setSelectedDoorType] = useState<string>('');
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [heroIntroDone, setHeroIntroDone] = useState<boolean>(prefersReducedMotion);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const meta = ROUTE_META[currentPath];
    const canonicalUrl = `https://www.doorsworld.org${currentPath === '/' ? '/' : currentPath}`;
    const robotsDirective = currentPath === '/admin/media' ? 'noindex, nofollow' : 'index, follow';

    document.title = meta.title;

    const setMetaContent = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    };

    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) canonicalEl.setAttribute('href', canonicalUrl);

    setMetaContent('meta[name="description"]', meta.description);
    setMetaContent('meta[name="robots"]', robotsDirective);
    setMetaContent('meta[property="og:url"]', canonicalUrl);
    setMetaContent('meta[property="og:title"]', meta.title);
    setMetaContent('meta[property="og:description"]', meta.description);
    setMetaContent('meta[name="twitter:url"]', canonicalUrl);
    setMetaContent('meta[name="twitter:title"]', meta.title);
    setMetaContent('meta[name="twitter:description"]', meta.description);
  }, [currentPath]);

  useEffect(() => {
    const onPopState = () => {
      const next = normalizePath(window.location.pathname);
      setCurrentPath(next);
      setGalleryTab(parseGalleryTab(window.location.search));
      window.requestAnimationFrame(() => {
        if (window.location.hash) {
          const target = document.querySelector(window.location.hash);
          if (target) {
            target.scrollIntoView({ behavior: 'auto', block: 'start' });
          }
        } else {
          window.scrollTo(0, 0);
        }
        ScrollTrigger.refresh();
      });
    };

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || isTouchDevice) {
      lenisRef.current = null;
      ScrollTrigger.refresh();
      return;
    }

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 0.9,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const handleWindowLoad = () => {
      ScrollTrigger.refresh();
    };

    if (document.readyState === 'complete') {
      ScrollTrigger.refresh();
    } else {
      window.addEventListener('load', handleWindowLoad, { once: true });
    }

    return () => {
      window.removeEventListener('load', handleWindowLoad);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, [prefersReducedMotion, isTouchDevice]);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => window.cancelAnimationFrame(raf);
  }, [currentPath, galleryTab]);

  const scrollToTarget = useCallback((selector: string) => {
    const target = document.querySelector(selector);
    if (!target) return;

    const offset = window.innerWidth < 1024 ? -76 : -72;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target as HTMLElement, { offset });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const navigateTo = useCallback(
    (href: string) => {
      // Hash-only or `/#section` navigation targeting homepage sections
      const hashIndex = href.indexOf('#');
      if (hashIndex !== -1 && (href.startsWith('#') || href.startsWith('/#'))) {
        const hash = href.slice(hashIndex);
        if (href === '#home' || href === '/#home') {
          if (currentPath !== '/') {
            window.history.pushState({}, '', '/');
            setCurrentPath('/');
          }
          if (lenisRef.current) {
            lenisRef.current.scrollTo(0, { immediate: currentPath !== '/' });
          } else {
            window.scrollTo({ top: 0, behavior: currentPath === '/' ? 'smooth' : 'auto' });
          }
          window.requestAnimationFrame(() => ScrollTrigger.refresh());
          return;
        }

        if (currentPath !== '/') {
          try {
            window.sessionStorage.setItem('doorworld_pass8_doors_v1', 'true');
          } catch {
            // ignore storage errors
          }
          setHeroIntroDone(true);
          window.history.pushState({}, '', `/${hash}`);
          setCurrentPath('/');
          window.requestAnimationFrame(() => {
            window.requestAnimationFrame(() => {
              scrollToTarget(hash);
              ScrollTrigger.refresh();
            });
          });
        } else {
          window.history.pushState({}, '', `/${hash}`);
          scrollToTarget(hash);
        }
        return;
      }

      if (href === '/') {
        if (currentPath !== '/' || window.location.hash) {
          window.history.pushState({}, '', '/');
          setCurrentPath('/');
        }
        if (lenisRef.current) {
          lenisRef.current.scrollTo(0, { immediate: currentPath !== '/' });
        } else {
          window.scrollTo({ top: 0, behavior: currentPath === '/' ? 'smooth' : 'auto' });
        }
        window.requestAnimationFrame(() => ScrollTrigger.refresh());
        return;
      }

      const [rawPath, rawQuery] = href.split('?');
      const targetRoute = normalizePath(rawPath);
      const searchStr = rawQuery ? `?${rawQuery}` : '';
      const fullNextUrl = `${targetRoute}${searchStr}`;

      if (targetRoute === '/gallery') {
        setGalleryTab(parseGalleryTab(searchStr));
      }

      window.history.pushState({}, '', fullNextUrl);
      setCurrentPath(targetRoute);

      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      }
      window.scrollTo(0, 0);
      window.requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    },
    [currentPath, scrollToTarget]
  );

  const handleEnquireNavigation = useCallback(
    (itemLabel: string) => {
      setSelectedDoorType(itemLabel);
      navigateTo('/#contact');
    },
    [navigateTo]
  );

  return (
    <div className="min-h-[100svh] lg:min-h-screen flex flex-col bg-[#0E0C0A] text-[#0E0C0A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[1300] focus:bg-[#B8733B] focus:text-[#FBF8F3] focus:font-semibold focus:px-4 focus:py-2 focus:rounded-[4px]"
      >
        Skip to main content
      </a>

      <ScrollProgress routeKey={currentPath} />
      {currentPath === '/' && <SectionIndicator visible={heroIntroDone} />}

      <AnnouncementBar
        visible={showAnnouncement}
        onDismiss={() => setShowAnnouncement(false)}
      />
      <Navbar
        currentPath={currentPath}
        onNavigate={navigateTo}
        hasAnnouncement={showAnnouncement}
      />

      {/* Main Content sits above Curtain Footer (z-10 vs z-0) */}
      <main id="main-content" className="relative z-10 flex-1 bg-[#0E0C0A]">
        {currentPath === '/' && (
          <>
            {/* Hero-to-Collections Curtain Reveal Stage */}
            <div className="relative">
              <Hero
                onExploreClick={() => scrollToTarget('#collections')}
                hasAnnouncement={showAnnouncement}
                onIntroComplete={() => setHeroIntroDone(true)}
              />
              <DoorPanelCollections
                onEnquireCategory={handleEnquireNavigation}
                onNavigate={navigateTo}
              />
            </div>

            <TiltedRibbonsBanner />
            <ArchWholesaleBanner />
            <StatsRibbonBanner />
            <DoorConfigurator />
            <SpotlightGrainBanner />
            <EditorialStory />
            <HomeManufacturingSection
              onNavigate={navigateTo}
              onEnquireProduct={handleEnquireNavigation}
            />
            <BigNumbersBand />
            <HorizontalGallery onEnquireDesign={handleEnquireNavigation} />
            <HomePanIndiaBand onNavigate={navigateTo} />
            <EditorialReviews />
            <ContactSection preselectedDoorType={selectedDoorType} />
            <DoorOpeningCtaBanner />
            <div id="footer-visibility-sentinel" className="h-px w-full pointer-events-none" />
          </>
        )}

        {currentPath === '/about-us' && (
          <AboutUsPage onNavigate={navigateTo} hasAnnouncement={showAnnouncement} />
        )}

        {currentPath === '/categories' && (
          <CategoriesOverviewPage
            onNavigate={navigateTo}
            hasAnnouncement={showAnnouncement}
          />
        )}

        {currentPath === '/categories/main-teakwood-doors' && (
          <CategoryDetailPage
            config={CATEGORY_CONFIGS['main-teakwood-doors']}
            hasAnnouncement={showAnnouncement}
            onNavigate={navigateTo}
          />
        )}

        {currentPath === '/categories/pu-paint-doors' && (
          <CategoryDetailPage
            config={CATEGORY_CONFIGS['pu-paint-doors']}
            hasAnnouncement={showAnnouncement}
            onNavigate={navigateTo}
          />
        )}

        {currentPath === '/categories/veneer-doors' && (
          <CategoryDetailPage
            config={CATEGORY_CONFIGS['veneer-doors']}
            hasAnnouncement={showAnnouncement}
            onNavigate={navigateTo}
          />
        )}

        {currentPath === '/categories/laminate-doors' && (
          <CategoryDetailPage
            config={CATEGORY_CONFIGS['laminate-doors']}
            hasAnnouncement={showAnnouncement}
            onNavigate={navigateTo}
          />
        )}

        {currentPath === '/categories/modular-kitchens' && (
          <KitchensPage onNavigate={navigateTo} hasAnnouncement={showAnnouncement} />
        )}

        {currentPath === '/categories/wardrobes' && (
          <CategoryDetailPage
            config={CATEGORY_CONFIGS['wardrobes']}
            hasAnnouncement={showAnnouncement}
            onNavigate={navigateTo}
          />
        )}

        {currentPath === '/gallery' && (
          <GalleryPage
            initialTab={galleryTab}
            hasAnnouncement={showAnnouncement}
            onNavigate={navigateTo}
          />
        )}

        {currentPath === '/pan-india-presence' && (
          <PanIndiaPage hasAnnouncement={showAnnouncement} onNavigate={navigateTo} />
        )}

        {currentPath === '/contact-us' && (
          <ContactPage
            hasAnnouncement={showAnnouncement}
            preselectedDoorType={selectedDoorType}
          />
        )}

        {currentPath === '/admin/media' && (
          <AdminMediaPage
            hasAnnouncement={showAnnouncement}
            onNavigate={navigateTo}
          />
        )}
      </main>

      <Footer onNavigate={navigateTo} routeKey={currentPath} />
      <FloatingActions currentPath={currentPath} />
    </div>
  );
}

export default App;
