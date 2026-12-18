import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  AppPage,
  CATEGORY_EMOJIS,
  GALLERY_CATEGORIES,
  GalleryCategory,
  GalleryLayoutMode,
  GalleryPhoto,
  INITIAL_GALLERY_PHOTOS,
  VisualFilterId,
} from './data/galleryData';
import { CollectionsPage } from './components/CollectionsPage';
import { DarkroomPage } from './components/DarkroomPage';
import { Footer } from './components/Footer';
import { GalleryGrid } from './components/GalleryGrid';
import { GalleryToolbar } from './components/GalleryToolbar';
import { Header } from './components/Header';
import { HeroStage } from './components/HeroStage';
import { LightboxModal } from './components/LightboxModal';
import { PlateDetailPage } from './components/PlateDetailPage';

const PLATES_PER_PAGE = 4;
const THEME_STORAGE_KEY = 'koma-archive-theme';

interface RouteState {
  page: AppPage;
  plateId: string | null;
}

function parseHashRoute(hash: string): RouteState {
  const cleaned = hash.replace(/^#\/?/, '').trim();
  if (!cleaned || cleaned === 'home') {
    return { page: 'home', plateId: null };
  }
  if (cleaned === 'gallery') {
    return { page: 'gallery', plateId: null };
  }
  if (cleaned === 'collections') {
    return { page: 'collections', plateId: null };
  }
  if (cleaned === 'darkroom') {
    return { page: 'darkroom', plateId: null };
  }
  if (cleaned.startsWith('plate/')) {
    const id = cleaned.slice('plate/'.length);
    return { page: 'plate', plateId: id || null };
  }
  return { page: 'home', plateId: null };
}

function getInitialTheme(): 'dark' | 'light' {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') {
      return stored;
    }
  } catch {
    // Ignore storage access errors in restricted environments
  }
  return 'dark';
}

export default function App() {
  const initialRoute = parseHashRoute(window.location.hash);

  const [theme, setTheme] = useState<'dark' | 'light'>(getInitialTheme);
  const [photos, setPhotos] = useState<GalleryPhoto[]>(INITIAL_GALLERY_PHOTOS);
  const [activePage, setActivePage] = useState<AppPage>(initialRoute.page);
  const [selectedPlateId, setSelectedPlateId] = useState<string | null>(
    initialRoute.plateId ?? INITIAL_GALLERY_PHOTOS[0].id
  );
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [activeFilter, setActiveFilter] = useState<VisualFilterId>('original');
  const [layoutMode, setLayoutMode] = useState<GalleryLayoutMode>('bento');
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [galleryPageNumber, setGalleryPageNumber] = useState(1);
  const [showAllOnGallery, setShowAllOnGallery] = useState(false);
  const [lightboxPhotoId, setLightboxPhotoId] = useState<string | null>(null);
  const [isSlideshowPlaying, setIsSlideshowPlaying] = useState(false);
  const objectUrlsRef = useRef<string[]>([]);

  // Sync dark mode class on <html> and persist preference
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage access errors
    }
  }, [theme]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  useEffect(() => {
    return () => {
      objectUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const next = parseHashRoute(window.location.hash);
      setActivePage(next.page);
      if (next.plateId) {
        setSelectedPlateId(next.plateId);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = useCallback((page: AppPage, plateId?: string) => {
    setActivePage(page);
    if (plateId) {
      setSelectedPlateId(plateId);
    }

    const nextHash = page === 'plate' && plateId ? `#/plate/${plateId}` : `#/${page}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const filteredPhotos = useMemo(() => {
    if (activeCategory === 'All') return photos;
    return photos.filter((photo) => photo.category === activeCategory);
  }, [photos, activeCategory]);

  const totalGalleryPages = Math.max(
    1,
    Math.ceil(filteredPhotos.length / PLATES_PER_PAGE)
  );
  const clampedGalleryPage = Math.min(galleryPageNumber, totalGalleryPages);

  const visibleGalleryPhotos = useMemo(() => {
    if (showAllOnGallery || filteredPhotos.length <= PLATES_PER_PAGE) {
      return filteredPhotos;
    }
    const start = (clampedGalleryPage - 1) * PLATES_PER_PAGE;
    return filteredPhotos.slice(start, start + PLATES_PER_PAGE);
  }, [filteredPhotos, showAllOnGallery, clampedGalleryPage]);

  const categoryCounts = useMemo(() => {
    const counts: Record<GalleryCategory, number> = {
      All: photos.length,
      Architecture: 0,
      Landscapes: 0,
      'Still Life': 0,
    };
    for (const photo of photos) {
      counts[photo.category] += 1;
    }
    return counts;
  }, [photos]);

  const handleSelectCategory = (category: GalleryCategory) => {
    setActiveCategory(category);
    setFeaturedIndex(0);
    setGalleryPageNumber(1);
  };

  const handleOpenCollection = (category: GalleryCategory) => {
    setActiveCategory(category);
    setGalleryPageNumber(1);
    navigateTo('gallery');
  };

  const handleOpenPlatePage = (photoId: string) => {
    navigateTo('plate', photoId);
  };

  const handleOpenDarkroomWithPlate = (photoId: string) => {
    setSelectedPlateId(photoId);
    navigateTo('darkroom');
  };

  const handlePrevFeatured = () => {
    if (photos.length === 0) return;
    setFeaturedIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const handleNextFeatured = () => {
    if (photos.length === 0) return;
    setFeaturedIndex((prev) => (prev + 1) % photos.length);
  };

  const handleOpenLightbox = (photoId: string, startSlideshow = false) => {
    setLightboxPhotoId(photoId);
    setIsSlideshowPlaying(startSlideshow);
  };

  const handleStartSlideshow = () => {
    const pool = activePage === 'gallery' && filteredPhotos.length > 0 ? filteredPhotos : photos;
    const target = pool[0];
    if (!target) return;
    handleOpenLightbox(target.id, true);
  };

  const handleCloseLightbox = () => {
    setLightboxPhotoId(null);
    setIsSlideshowPlaying(false);
  };

  const handleResetAll = () => {
    setActiveCategory('All');
    setActiveFilter('original');
    setFeaturedIndex(0);
    setGalleryPageNumber(1);
  };

  const handleUploadPhotos = (files: FileList) => {
    const targetCategory: Exclude<GalleryCategory, 'All'> =
      activeCategory === 'All' ? 'Still Life' : activeCategory;
    const validFiles = Array.from(files).filter((file) =>
      file.type.startsWith('image/')
    );
    if (validFiles.length === 0) return;

    const added: GalleryPhoto[] = validFiles.map((file, idx) => {
      const objectUrl = URL.createObjectURL(file);
      objectUrlsRef.current.push(objectUrl);
      const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' ');
      const plateNum = String(photos.length + idx + 1).padStart(2, '0');

      return {
        id: `upload-${Date.now()}-${idx}`,
        plateNumber: plateNum,
        title: cleanName || `Uploaded Study ${plateNum}`,
        category: targetCategory,
        location: 'Local Archive',
        year: String(new Date().getFullYear()),
        aspect: 'landscape',
        src: objectUrl,
        alt: cleanName || `Uploaded photograph ${plateNum}`,
        caption: 'Added from local device for live darkroom grading and lightbox inspection.',
        exif: {
          camera: 'Local Import',
          lens: 'Original Source',
          focalLength: '—',
          aperture: '—',
          shutter: '—',
          iso: '—',
        },
        isUserUpload: true,
      };
    });

    setPhotos((prev) => [...prev, ...added]);
    if (!GALLERY_CATEGORIES.includes(activeCategory)) {
      setActiveCategory('All');
    }
  };

  const lightboxPool =
    activePage === 'gallery' && filteredPhotos.length > 0 ? filteredPhotos : photos;

  const pageTransitionKey =
    activePage === 'plate' ? `plate-${selectedPlateId}` : activePage;

  return (
    <div className="flex min-h-screen flex-col bg-[#F6F6F4] text-zinc-950 transition-colors duration-200 dark:bg-[#09090B] dark:text-zinc-100">
      <Header
        activePage={activePage}
        onNavigate={(page) => navigateTo(page)}
        onStartSlideshow={handleStartSlideshow}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={pageTransitionKey}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {activePage === 'home' && (
              <HeroStage
                photos={photos}
                featuredIndex={featuredIndex}
                activeFilter={activeFilter}
                totalPhotosCount={photos.length}
                theme={theme}
                onToggleTheme={handleToggleTheme}
                onPrevFeatured={handlePrevFeatured}
                onNextFeatured={handleNextFeatured}
                onExploreGallery={() => {
                  setActiveCategory('All');
                  setGalleryPageNumber(1);
                  navigateTo('gallery');
                }}
                onOpenCollection={handleOpenCollection}
                onOpenPlatePage={handleOpenPlatePage}
                onOpenLightbox={(id) => handleOpenLightbox(id, false)}
                onOpenDarkroom={() => navigateTo('darkroom')}
              />
            )}

            {activePage === 'gallery' && (
              <section
                id="gallery-collection"
                aria-label="Exhibition gallery"
                className="mx-auto max-w-[1360px] px-5 pt-8 pb-12 sm:px-8 sm:pt-12 lg:px-10"
              >
                <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                  <div>
                    <button
                      type="button"
                      onClick={() => navigateTo('home')}
                      className="inline-flex min-h-8 items-center gap-1.5 text-xs font-medium text-zinc-500 transition-colors duration-150 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
                      <span>Back to Home</span>
                    </button>
                    <h1 className="mt-2 font-display text-[clamp(1.85rem,3vw,2.75rem)] font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                      <span aria-hidden="true" className="mr-2">
                        {CATEGORY_EMOJIS[activeCategory]}
                      </span>
                      {activeCategory === 'All'
                        ? 'Exhibition Gallery'
                        : `${activeCategory} Series`}
                    </h1>
                    <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                      Select any photograph to open its plate page, or use the quick lightbox icon on hover.
                    </p>
                  </div>
                  <p className="font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400 shrink-0">
                    Showing {String(visibleGalleryPhotos.length).padStart(2, '0')} of{' '}
                    {String(filteredPhotos.length).padStart(2, '0')} plates
                  </p>
                </div>

                <GalleryToolbar
                  activeCategory={activeCategory}
                  categoryCounts={categoryCounts}
                  activeFilter={activeFilter}
                  layoutMode={layoutMode}
                  theme={theme}
                  onToggleTheme={handleToggleTheme}
                  onSelectCategory={handleSelectCategory}
                  onSelectFilter={setActiveFilter}
                  onChangeLayoutMode={setLayoutMode}
                  onUploadPhotos={handleUploadPhotos}
                  onResetAll={handleResetAll}
                />

                <GalleryGrid
                  photos={visibleGalleryPhotos}
                  layoutMode={layoutMode}
                  activeFilter={activeFilter}
                  onOpenPlatePage={handleOpenPlatePage}
                  onOpenLightbox={(id) => handleOpenLightbox(id, false)}
                  onResetFilters={handleResetAll}
                />

                {/* Pagination Bar: Next Page / Previous Page Controls */}
                {filteredPhotos.length > PLATES_PER_PAGE && (
                  <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-zinc-200/90 pt-6 dark:border-zinc-800/90 sm:flex-row">
                    <div className="flex items-center gap-3 text-xs text-zinc-500 dark:text-zinc-400">
                      <span className="font-mono tabular-nums text-zinc-900 dark:text-zinc-100">
                        {showAllOnGallery
                          ? `All ${filteredPhotos.length} Plates`
                          : `Page ${String(clampedGalleryPage).padStart(2, '0')} of ${String(totalGalleryPages).padStart(2, '0')}`}
                      </span>
                      <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">·</span>
                      <button
                        type="button"
                        onClick={() => setShowAllOnGallery((prev) => !prev)}
                        className="font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
                      >
                        {showAllOnGallery ? 'Paginate (4 per page)' : 'View all on one page'}
                      </button>
                    </div>

                    {!showAllOnGallery && (
                      <div className="flex items-center gap-2.5">
                        <button
                          type="button"
                          disabled={clampedGalleryPage <= 1}
                          onClick={() => {
                            setGalleryPageNumber((p) => Math.max(1, p - 1));
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-xs font-medium text-zinc-800 whitespace-nowrap shrink-0 transition-colors hover:border-zinc-300 hover:bg-zinc-50 disabled:opacity-40 disabled:pointer-events-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
                        >
                          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
                          <span>Previous Page</span>
                        </button>

                        <button
                          type="button"
                          disabled={clampedGalleryPage >= totalGalleryPages}
                          onClick={() => {
                            setGalleryPageNumber((p) => Math.min(totalGalleryPages, p + 1));
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-zinc-950 px-4 py-2 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-blue-600 disabled:opacity-40 disabled:pointer-events-none dark:bg-blue-600 dark:hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
                        >
                          <span>Next Page</span>
                          <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </section>
            )}

            {activePage === 'collections' && (
              <CollectionsPage
                photos={photos}
                activeFilter={activeFilter}
                onBackHome={() => navigateTo('home')}
                onOpenCollection={handleOpenCollection}
                onOpenPlatePage={handleOpenPlatePage}
              />
            )}

            {activePage === 'darkroom' && (
              <DarkroomPage
                photos={photos}
                selectedPhotoId={selectedPlateId}
                activeFilter={activeFilter}
                onSelectPhoto={(id) => setSelectedPlateId(id)}
                onSelectFilter={setActiveFilter}
                onBackToGallery={() => navigateTo('gallery')}
                onOpenLightbox={(id) => handleOpenLightbox(id, false)}
              />
            )}

            {activePage === 'plate' && (
              <PlateDetailPage
                photos={photos}
                photoId={selectedPlateId ?? photos[0].id}
                activeFilter={activeFilter}
                onBackToGallery={() => navigateTo('gallery')}
                onSelectPlate={(id) => navigateTo('plate', id)}
                onSelectFilter={setActiveFilter}
                onOpenLightbox={(id) => handleOpenLightbox(id, false)}
                onOpenDarkroomWithPlate={handleOpenDarkroomWithPlate}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onNavigate={(page) => navigateTo(page)}
      />

      <LightboxModal
        photos={lightboxPool}
        activePhotoId={lightboxPhotoId}
        activeFilter={activeFilter}
        isPlaying={isSlideshowPlaying}
        onClose={handleCloseLightbox}
        onSelectPhoto={(id) => setLightboxPhotoId(id)}
        onSelectFilter={setActiveFilter}
        onTogglePlaying={() => setIsSlideshowPlaying((prev) => !prev)}
      />
    </div>
  );
}
