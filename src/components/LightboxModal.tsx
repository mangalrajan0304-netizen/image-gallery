import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Info,
  Pause,
  Play,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  GalleryPhoto,
  VISUAL_FILTERS,
  VisualFilterId,
  getVisualFilterStyle,
} from '../data/galleryData';

interface LightboxModalProps {
  photos: GalleryPhoto[];
  activePhotoId: string | null;
  activeFilter: VisualFilterId;
  isPlaying: boolean;
  onClose: () => void;
  onSelectPhoto: (photoId: string) => void;
  onSelectFilter: (filterId: VisualFilterId) => void;
  onTogglePlaying: () => void;
}

const SLIDESHOW_INTERVAL_MS = 4500;

export function LightboxModal({
  photos,
  activePhotoId,
  activeFilter,
  isPlaying,
  onClose,
  onSelectPhoto,
  onSelectFilter,
  onTogglePlaying,
}: LightboxModalProps) {
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isZoomed, setIsZoomed] = useState(false);
  const [showDetails, setShowDetails] = useState(true);
  const [imageErrorId, setImageErrorId] = useState<string | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const isOpen = activePhotoId !== null && photos.length > 0;
  const currentIndex = activePhotoId
    ? photos.findIndex((item) => item.id === activePhotoId)
    : -1;
  const currentPhoto = currentIndex >= 0 ? photos[currentIndex] : null;
  const cssFilter = getVisualFilterStyle(activeFilter);

  const goToIndex = useCallback(
    (nextIndex: number, dir: 1 | -1) => {
      if (photos.length === 0) return;
      const wrapped = (nextIndex + photos.length) % photos.length;
      setDirection(dir);
      setIsZoomed(false);
      onSelectPhoto(photos[wrapped].id);
    },
    [photos, onSelectPhoto]
  );

  const handlePrev = useCallback(() => {
    if (currentIndex < 0) return;
    goToIndex(currentIndex - 1, -1);
  }, [currentIndex, goToIndex]);

  const handleNext = useCallback(() => {
    if (currentIndex < 0) return;
    goToIndex(currentIndex + 1, 1);
  }, [currentIndex, goToIndex]);

  // Reset zoom when switching images or closing
  useEffect(() => {
    setIsZoomed(false);
    setImageErrorId(null);
  }, [activePhotoId]);

  // Lock body scroll and focus close button on open
  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        handleNext();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        handlePrev();
      } else if (event.key === ' ') {
        event.preventDefault();
        onTogglePlaying();
      } else if (event.key === 'z' || event.key === 'Z') {
        event.preventDefault();
        setIsZoomed((prev) => !prev);
      } else if (event.key === 'i' || event.key === 'I') {
        event.preventDefault();
        setShowDetails((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handleNext, handlePrev, onClose, onTogglePlaying]);

  // Auto-play slideshow timer
  useEffect(() => {
    if (!isOpen || !isPlaying || photos.length <= 1) return;
    const timer = window.setInterval(() => {
      handleNext();
    }, SLIDESHOW_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isOpen, isPlaying, photos.length, handleNext]);

  const handleTouchStart = (event: React.TouchEvent) => {
    touchStartXRef.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const delta = endX - touchStartXRef.current;
    touchStartXRef.current = null;

    if (Math.abs(delta) > 48) {
      if (delta < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && currentPhoto && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Lightbox viewer: ${currentPhoto.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col bg-[#09090B]/98 text-zinc-100 backdrop-blur-md"
        >
          {/* Auto-play progress line */}
          {isPlaying && photos.length > 1 && (
            <motion.div
              key={`progress-${currentPhoto.id}`}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: SLIDESHOW_INTERVAL_MS / 1000, ease: 'linear' }}
              className="h-0.5 w-full origin-left bg-blue-500"
            />
          )}

          {/* Top Bar */}
          <div className="flex items-center justify-between gap-4 border-b border-zinc-800/90 px-4 py-3 sm:px-6">
            <div className="flex min-w-0 items-baseline gap-3">
              <span className="font-mono text-xs tabular-nums text-zinc-400 shrink-0">
                {String(currentIndex + 1).padStart(2, '0')} /{' '}
                {String(photos.length).padStart(2, '0')}
              </span>
              <span aria-hidden="true" className="text-zinc-700">·</span>
              <h2 className="truncate font-display text-sm font-medium tracking-[0.01em] text-white sm:text-base">
                {currentPhoto.title}
              </h2>
              <span className="hidden text-xs text-zinc-400 md:inline whitespace-nowrap shrink-0">
                {currentPhoto.category} · {currentPhoto.location}
              </span>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {photos.length > 1 && (
                <button
                  type="button"
                  onClick={onTogglePlaying}
                  aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
                  className={`inline-flex min-h-10 items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${
                    isPlaying
                      ? 'bg-blue-600 text-white hover:bg-blue-500'
                      : 'text-zinc-300 hover:bg-zinc-800 hover:text-white'
                  }`}
                >
                  {isPlaying ? (
                    <Pause className="h-3.5 w-3.5" strokeWidth={1.75} />
                  ) : (
                    <Play className="h-3.5 w-3.5" strokeWidth={1.75} />
                  )}
                  <span className="hidden sm:inline">{isPlaying ? 'Pause' : 'Slideshow'}</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setIsZoomed((prev) => !prev)}
                aria-label={isZoomed ? 'Reset zoom' : 'Zoom in'}
                className="inline-flex min-h-10 min-w-10 items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium text-zinc-300 whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-zinc-800 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
              >
                {isZoomed ? (
                  <ZoomOut className="h-4 w-4" strokeWidth={1.75} />
                ) : (
                  <ZoomIn className="h-4 w-4" strokeWidth={1.75} />
                )}
                <span className="hidden md:inline">{isZoomed ? '100%' : 'Zoom'}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowDetails((prev) => !prev)}
                aria-pressed={showDetails}
                aria-label="Toggle photograph details"
                className={`inline-flex min-h-10 min-w-10 items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${
                  showDetails
                    ? 'bg-zinc-800 text-white'
                    : 'text-zinc-300 hover:bg-zinc-800 hover:text-white'
                }`}
              >
                <Info className="h-4 w-4" strokeWidth={1.75} />
                <span className="hidden md:inline">Details</span>
              </button>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close lightbox"
                className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg bg-zinc-900 text-zinc-200 transition-colors duration-150 hover:bg-zinc-800 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
              >
                <X className="h-5 w-5" strokeWidth={1.75} />
              </button>
            </div>
          </div>

          {/* Center Viewport + Optional Side Monograph Details */}
          <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
            {/* Image Stage */}
            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden px-4 py-4 sm:px-16 sm:py-6"
            >
              {/* Previous Button */}
              {photos.length > 1 && (
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous photograph"
                  className="absolute left-3 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-zinc-700/80 bg-zinc-950/85 text-zinc-100 backdrop-blur-sm transition-all duration-150 hover:border-zinc-500 hover:bg-zinc-900 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 sm:left-5 sm:h-12 sm:w-12"
                >
                  <ChevronLeft className="h-5 w-5" strokeWidth={1.75} />
                </button>
              )}

              {/* Animated Photograph Frame */}
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={currentPhoto.id}
                  initial={{ opacity: 0, x: direction * 28 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * -28 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="flex h-full w-full items-center justify-center"
                >
                  {imageErrorId === currentPhoto.id ? (
                    <div className="flex h-64 w-full max-w-md flex-col items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 p-8 text-center">
                      <p className="font-display text-base font-medium text-white">
                        {currentPhoto.title}
                      </p>
                      <p className="mt-1 text-xs text-zinc-400">
                        Unable to render full-resolution plate.
                      </p>
                    </div>
                  ) : (
                    <img
                      src={currentPhoto.src}
                      alt={currentPhoto.alt}
                      referrerPolicy="no-referrer"
                      onClick={() => setIsZoomed((prev) => !prev)}
                      onError={() => setImageErrorId(currentPhoto.id)}
                      style={{ filter: cssFilter === 'none' ? undefined : cssFilter }}
                      className={`gallery-image-transition max-h-full max-w-full rounded-lg object-contain select-none ${
                        isZoomed ? 'scale-150 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
                      }`}
                    />
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Next Button */}
              {photos.length > 1 && (
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next photograph"
                  className="absolute right-3 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-zinc-700/80 bg-zinc-950/85 text-zinc-100 backdrop-blur-sm transition-all duration-150 hover:border-zinc-500 hover:bg-zinc-900 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 sm:right-5 sm:h-12 sm:w-12"
                >
                  <ChevronRight className="h-5 w-5" strokeWidth={1.75} />
                </button>
              )}
            </div>

            {/* Collapsible Monograph Details & EXIF Sidebar */}
            {showDetails && (
              <aside className="w-full shrink-0 border-t border-zinc-800/90 bg-zinc-950/80 px-5 py-4 lg:w-80 lg:border-t-0 lg:border-l lg:px-6 lg:py-6 overflow-y-auto">
                <p className="font-mono text-xs tabular-nums text-zinc-400">
                  Plate {currentPhoto.plateNumber} · {currentPhoto.category} · {currentPhoto.year}
                </p>
                <h3 className="mt-1.5 font-display text-xl font-medium tracking-[0.01em] text-white">
                  {currentPhoto.title}
                </h3>
                <p className="mt-1 text-xs text-zinc-400">{currentPhoto.location}</p>

                <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                  {currentPhoto.caption}
                </p>

                <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-zinc-800/90 pt-5 text-xs">
                  <div>
                    <dt className="text-zinc-500">Camera</dt>
                    <dd className="mt-0.5 font-medium text-zinc-200">{currentPhoto.exif.camera}</dd>
                  </div>
                  <div>
                    <dt className="text-zinc-500">Lens</dt>
                    <dd className="mt-0.5 font-medium text-zinc-200">{currentPhoto.exif.lens}</dd>
                  </div>
                  <div>
                    <dt className="text-zinc-500">Focal Length</dt>
                    <dd className="mt-0.5 font-mono tabular-nums text-zinc-200">
                      {currentPhoto.exif.focalLength}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-zinc-500">Aperture</dt>
                    <dd className="mt-0.5 font-mono tabular-nums text-zinc-200">
                      {currentPhoto.exif.aperture}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-zinc-500">Shutter</dt>
                    <dd className="mt-0.5 font-mono tabular-nums text-zinc-200">
                      {currentPhoto.exif.shutter}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-zinc-500">Sensitivity</dt>
                    <dd className="mt-0.5 font-mono tabular-nums text-zinc-200">
                      {currentPhoto.exif.iso}
                    </dd>
                  </div>
                </dl>
              </aside>
            )}
          </div>

          {/* Bottom Dock: Live Darkroom Filter Controls + Thumbnail Filmstrip */}
          <div className="border-t border-zinc-800/90 bg-zinc-950/95 px-4 py-3 sm:px-6">
            <div className="mx-auto flex max-w-[1320px] flex-col gap-3 md:flex-row md:items-center md:justify-between">
              {/* In-Lightbox Filter Selector */}
              <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto">
                <span className="mr-1 text-xs text-zinc-500 whitespace-nowrap shrink-0">
                  🎞️ Grade
                </span>
                {VISUAL_FILTERS.map((preset) => {
                  const selected = activeFilter === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => onSelectFilter(preset.id)}
                      className={`inline-flex min-h-8 items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-500 ${
                        selected
                          ? 'bg-blue-600 text-white'
                          : 'bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100'
                      }`}
                    >
                      <span aria-hidden="true">{preset.emoji}</span>
                      <span>{preset.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Thumbnail Filmstrip Rail */}
              <div
                aria-label="Gallery filmstrip"
                className="no-scrollbar flex items-center gap-2 overflow-x-auto py-0.5"
              >
                {photos.map((photo, idx) => {
                  const isCurrent = photo.id === currentPhoto.id;
                  return (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() => goToIndex(idx, idx >= currentIndex ? 1 : -1)}
                      aria-label={`Jump to ${photo.title}`}
                      aria-current={isCurrent ? 'true' : undefined}
                      className={`relative h-11 w-16 shrink-0 overflow-hidden rounded-md transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${
                        isCurrent
                          ? 'ring-2 ring-blue-500 opacity-100'
                          : 'opacity-45 hover:opacity-85'
                      }`}
                    >
                      <img
                        src={photo.src}
                        alt=""
                        referrerPolicy="no-referrer"
                        style={{ filter: cssFilter === 'none' ? undefined : cssFilter }}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
