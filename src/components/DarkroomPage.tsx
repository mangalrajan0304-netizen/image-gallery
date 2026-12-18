import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Maximize2, RotateCcw } from 'lucide-react';
import {
  CATEGORY_EMOJIS,
  GalleryPhoto,
  VISUAL_FILTERS,
  VisualFilterId,
  getVisualFilterStyle,
} from '../data/galleryData';
import { ResilientImage } from './ResilientImage';

interface DarkroomPageProps {
  photos: GalleryPhoto[];
  selectedPhotoId: string | null;
  activeFilter: VisualFilterId;
  onSelectPhoto: (photoId: string) => void;
  onSelectFilter: (filterId: VisualFilterId) => void;
  onBackToGallery: () => void;
  onOpenLightbox: (photoId: string) => void;
}

export function DarkroomPage({
  photos,
  selectedPhotoId,
  activeFilter,
  onSelectPhoto,
  onSelectFilter,
  onBackToGallery,
  onOpenLightbox,
}: DarkroomPageProps) {
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [saturation, setSaturation] = useState(100);
  const [sepia, setSepia] = useState(0);

  const currentIndex = useMemo(() => {
    if (!selectedPhotoId) return 0;
    const idx = photos.findIndex((p) => p.id === selectedPhotoId);
    return idx >= 0 ? idx : 0;
  }, [photos, selectedPhotoId]);

  const currentPhoto = photos[currentIndex] ?? photos[0];

  const combinedFilter = useMemo(() => {
    const presetCss = getVisualFilterStyle(activeFilter);
    const fineTune = `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%) sepia(${sepia}%)`;
    return presetCss === 'none' ? fineTune : `${presetCss} ${fineTune}`;
  }, [activeFilter, brightness, contrast, saturation, sepia]);

  const handleResetAdjustments = () => {
    onSelectFilter('original');
    setBrightness(100);
    setContrast(100);
    setSaturation(100);
    setSepia(0);
  };

  if (!currentPhoto) return null;

  const handlePrev = () => {
    const prev = photos[(currentIndex - 1 + photos.length) % photos.length];
    onSelectPhoto(prev.id);
  };

  const handleNext = () => {
    const next = photos[(currentIndex + 1) % photos.length];
    onSelectPhoto(next.id);
  };

  return (
    <section
      aria-label="Darkroom color grading studio"
      className="mx-auto max-w-[1360px] px-5 pt-8 pb-16 sm:px-8 sm:pt-10 lg:px-10"
    >
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-zinc-200/90 pb-6 dark:border-zinc-800/90">
        <div>
          <button
            type="button"
            onClick={onBackToGallery}
            className="inline-flex min-h-9 items-center gap-1.5 text-xs font-medium text-zinc-500 transition-colors duration-150 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>Back to Gallery</span>
          </button>
          <h1 className="mt-3 font-display text-[clamp(2rem,3.2vw,2.75rem)] font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            🎨 Darkroom Filter Lab
          </h1>
          <p className="mt-1.5 max-w-[58ch] text-sm text-zinc-600 dark:text-zinc-400">
            Preview tonal presets and fine-tune exposure, contrast, saturation, and warmth across
            any plate in real time.
          </p>
        </div>

        <button
          type="button"
          onClick={handleResetAdjustments}
          className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3.5 py-2 text-xs font-medium text-zinc-700 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
        >
          <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
          <span>Reset Lab</span>
        </button>
      </div>

      {/* Interactive Split Workspace */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left: Live Graded Preview */}
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-2xl border border-zinc-200/90 bg-zinc-950 dark:border-zinc-800/90">
            <div className="aspect-[16/10] w-full">
              <ResilientImage
                key={currentPhoto.id}
                src={currentPhoto.src}
                alt={currentPhoto.alt}
                title={currentPhoto.title}
                subtitle={currentPhoto.location}
                cssFilter={combinedFilter}
                loading="eager"
              />
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                <span className="font-mono tabular-nums text-zinc-800 dark:text-zinc-200">
                  Plate {currentPhoto.plateNumber}
                </span>
                <span aria-hidden="true" className="mx-1.5 text-zinc-300 dark:text-zinc-700">·</span>
                <span>
                  {CATEGORY_EMOJIS[currentPhoto.category]} {currentPhoto.category}
                </span>
              </p>
              <p className="mt-0.5 font-display text-lg font-medium text-zinc-950 dark:text-zinc-50">
                {currentPhoto.title}
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="inline-flex items-center rounded-lg border border-zinc-200 bg-white p-1 dark:border-zinc-800 dark:bg-zinc-900">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous plate"
                  className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-md text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
                </button>
                <span aria-hidden="true" className="h-4 w-px bg-zinc-200 dark:bg-zinc-800" />
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next plate"
                  className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-md text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white"
                >
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </div>

              <button
                type="button"
                onClick={() => onOpenLightbox(currentPhoto.id)}
                className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-zinc-950 px-4 py-2 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
              >
                <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>Inspect Fullscreen</span>
              </button>
            </div>
          </div>

          {/* Thumbnail Selector Strip */}
          <div className="no-scrollbar mt-5 flex items-center gap-2.5 overflow-x-auto pb-1">
            {photos.map((photo) => {
              const selected = photo.id === currentPhoto.id;
              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => onSelectPhoto(photo.id)}
                  aria-label={`Load ${photo.title} into darkroom`}
                  className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${
                    selected
                      ? 'border-blue-500 ring-2 ring-blue-500/30 opacity-100'
                      : 'border-zinc-200 opacity-65 hover:opacity-100 dark:border-zinc-800'
                  }`}
                >
                  <img
                    src={photo.src}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Grading Presets & Tonal Sliders */}
        <div className="rounded-2xl border border-zinc-200/90 bg-white p-6 dark:border-zinc-800/90 dark:bg-zinc-900/90 lg:col-span-4">
          <h2 className="font-display text-base font-semibold text-zinc-950 dark:text-zinc-50">
            🎞️ Film Presets
          </h2>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            Selecting a preset also updates the active gallery grade.
          </p>

          <div className="mt-4 grid grid-cols-2 gap-2">
            {VISUAL_FILTERS.map((preset) => {
              const isSelected = activeFilter === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => onSelectFilter(preset.id)}
                  className={`inline-flex min-h-10 items-center gap-1.5 rounded-lg px-3 py-2 text-left text-xs font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-500 ${
                    isSelected
                      ? 'bg-zinc-950 text-white dark:bg-blue-600 dark:text-white'
                      : 'border border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-950/70 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-white'
                  }`}
                >
                  <span aria-hidden="true">{preset.emoji}</span>
                  <span className="truncate">{preset.label}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-7 space-y-5 border-t border-zinc-200/80 pt-6 dark:border-zinc-800/90">
            <h3 className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-100">
              🎚️ Fine Tone Controls
            </h3>

            <div>
              <div className="flex items-center justify-between text-xs">
                <label
                  htmlFor="slider-brightness"
                  className="font-medium text-zinc-700 dark:text-zinc-300"
                >
                  ☀️ Exposure
                </label>
                <span className="font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
                  {brightness}%
                </span>
              </div>
              <input
                id="slider-brightness"
                type="range"
                min={60}
                max={140}
                value={brightness}
                onChange={(e) => setBrightness(Number(e.target.value))}
                className="mt-2 w-full accent-blue-600 dark:accent-blue-500"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs">
                <label
                  htmlFor="slider-contrast"
                  className="font-medium text-zinc-700 dark:text-zinc-300"
                >
                  🌗 Contrast
                </label>
                <span className="font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
                  {contrast}%
                </span>
              </div>
              <input
                id="slider-contrast"
                type="range"
                min={60}
                max={150}
                value={contrast}
                onChange={(e) => setContrast(Number(e.target.value))}
                className="mt-2 w-full accent-blue-600 dark:accent-blue-500"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs">
                <label
                  htmlFor="slider-saturation"
                  className="font-medium text-zinc-700 dark:text-zinc-300"
                >
                  🌈 Saturation
                </label>
                <span className="font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
                  {saturation}%
                </span>
              </div>
              <input
                id="slider-saturation"
                type="range"
                min={0}
                max={160}
                value={saturation}
                onChange={(e) => setSaturation(Number(e.target.value))}
                className="mt-2 w-full accent-blue-600 dark:accent-blue-500"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs">
                <label
                  htmlFor="slider-sepia"
                  className="font-medium text-zinc-700 dark:text-zinc-300"
                >
                  🔥 Warmth
                </label>
                <span className="font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
                  {sepia}%
                </span>
              </div>
              <input
                id="slider-sepia"
                type="range"
                min={0}
                max={80}
                value={sepia}
                onChange={(e) => setSepia(Number(e.target.value))}
                className="mt-2 w-full accent-blue-600 dark:accent-blue-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
