import { ArrowLeft, ArrowRight, Maximize2 } from 'lucide-react';
import {
  CATEGORY_EMOJIS,
  COLLECTION_META,
  GalleryCategory,
  GalleryPhoto,
  VisualFilterId,
  getVisualFilterStyle,
} from '../data/galleryData';
import { ResilientImage } from './ResilientImage';

interface HeroStageProps {
  photos: GalleryPhoto[];
  featuredIndex: number;
  activeFilter: VisualFilterId;
  totalPhotosCount: number;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onPrevFeatured: () => void;
  onNextFeatured: () => void;
  onExploreGallery: () => void;
  onOpenCollection: (category: GalleryCategory) => void;
  onOpenPlatePage: (photoId: string) => void;
  onOpenLightbox: (photoId: string) => void;
  onOpenDarkroom: () => void;
}

export function HeroStage({
  photos,
  featuredIndex,
  activeFilter,
  totalPhotosCount,
  theme,
  onToggleTheme,
  onPrevFeatured,
  onNextFeatured,
  onExploreGallery,
  onOpenCollection,
  onOpenPlatePage,
  onOpenLightbox,
  onOpenDarkroom,
}: HeroStageProps) {
  const safeIndex = photos.length > 0 ? featuredIndex % photos.length : 0;
  const featured = photos[safeIndex];
  const cssFilter = getVisualFilterStyle(activeFilter);

  return (
    <section
      id="top"
      aria-label="Featured exhibition showcase"
      className="mx-auto max-w-[1360px] px-5 pt-8 pb-12 sm:px-8 sm:pt-12 lg:px-10 lg:pt-14"
    >
      {/* Split-Screen Editorial Hero */}
      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Column */}
        <div className="flex flex-col justify-between lg:col-span-5 lg:py-2">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                <span>✨ Exhibition Monograph</span>
                <span aria-hidden="true" className="mx-2 text-zinc-300 dark:text-zinc-700">·</span>
                <span>Volume IV</span>
                <span aria-hidden="true" className="mx-2 text-zinc-300 dark:text-zinc-700">·</span>
                <span className="tabular-nums">2025–2026</span>
              </p>

              <button
                type="button"
                onClick={onToggleTheme}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-800 whitespace-nowrap shrink-0 transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
              >
                <span aria-hidden="true">{theme === 'dark' ? '☀️' : '🌙'}</span>
                <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
              </button>
            </div>

            <h1
              className="mt-4 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1.06] tracking-tight text-zinc-950 dark:text-zinc-50 dark:tracking-[0.005em]"
              style={{ textWrap: 'balance' }}
            >
              Light, geometry, and quiet terrain.
            </h1>

            <p className="mt-5 max-w-[52ch] text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">
              A curated monograph of architectural studies, northern landscapes, and tactile
              studio still lifes. Select any series, plate, or darkroom tool to open its dedicated
              view.
            </p>

            {/* Primary Navigation CTAs to Next Pages */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onExploreGallery}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-blue-700 active:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
              >
                <span>🖼️ Explore Full Gallery</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </button>

              <button
                type="button"
                onClick={onOpenDarkroom}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-900 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-zinc-400 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-700 dark:hover:bg-zinc-800/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
              >
                <span>🎨 Darkroom Lab</span>
              </button>
            </div>
          </div>

          {featured && (
            <div className="mt-8 border-t border-zinc-200/90 pt-6 dark:border-zinc-800/90">
              <div className="flex items-baseline justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    <span className="font-mono tabular-nums text-zinc-900 dark:text-zinc-200">
                      Plate {featured.plateNumber}
                    </span>
                    <span aria-hidden="true" className="mx-2 text-zinc-300 dark:text-zinc-700">·</span>
                    <span>
                      {CATEGORY_EMOJIS[featured.category]} {featured.category}
                    </span>
                    <span aria-hidden="true" className="mx-2 text-zinc-300 dark:text-zinc-700">·</span>
                    <span>{featured.location}</span>
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenPlatePage(featured.id)}
                    className="mt-1 block max-w-full truncate text-left font-display text-lg font-medium text-zinc-950 transition-colors duration-150 hover:text-blue-600 dark:text-zinc-50 dark:hover:text-blue-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
                  >
                    {featured.title}
                  </button>
                </div>

                <span className="font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400 shrink-0">
                  {String(safeIndex + 1).padStart(2, '0')} /{' '}
                  {String(photos.length).padStart(2, '0')}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center rounded-lg border border-zinc-200 bg-white p-1 dark:border-zinc-800 dark:bg-zinc-900">
                  <button
                    type="button"
                    onClick={onPrevFeatured}
                    disabled={photos.length <= 1}
                    aria-label="Previous featured photograph"
                    className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-md px-3 text-zinc-700 transition-colors duration-150 hover:bg-zinc-100 hover:text-zinc-950 disabled:opacity-40 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-500"
                  >
                    <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
                  </button>
                  <span aria-hidden="true" className="h-5 w-px bg-zinc-200 dark:bg-zinc-800" />
                  <button
                    type="button"
                    onClick={onNextFeatured}
                    disabled={photos.length <= 1}
                    aria-label="Next featured photograph"
                    className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-md px-3 text-zinc-700 transition-colors duration-150 hover:bg-zinc-100 hover:text-zinc-950 disabled:opacity-40 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-500"
                  >
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenPlatePage(featured.id)}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-xs font-medium text-zinc-800 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-700 dark:hover:bg-zinc-800/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
                >
                  <span>View Plate Page</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </button>

                <button
                  type="button"
                  onClick={() => onOpenLightbox(featured.id)}
                  className="inline-flex min-h-11 items-center gap-1.5 px-2.5 py-2 text-xs font-medium text-zinc-600 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
                >
                  <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>Lightbox</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Matching-Height Featured Plate */}
        <div className="lg:col-span-7">
          {featured && (
            <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-zinc-200/90 bg-zinc-950 dark:border-zinc-800/90 lg:aspect-auto lg:h-full lg:min-h-[450px]">
              <button
                type="button"
                onClick={() => onOpenPlatePage(featured.id)}
                aria-label={`Open detail page for ${featured.title}`}
                className="block h-full w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-500"
              >
                <ResilientImage
                  key={featured.id}
                  src={featured.src}
                  alt={featured.alt}
                  title={featured.title}
                  subtitle={featured.location}
                  cssFilter={cssFilter}
                  loading="eager"
                  className="group-hover:scale-[1.03]"
                />

                {/* Measured Contrast Scrim */}
                <div className="gallery-scrim-transition pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-6 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
                  <div className="min-w-0 text-white">
                    <p className="font-mono text-xs tabular-nums text-zinc-300">
                      {featured.exif.focalLength} · {featured.exif.aperture} · {featured.exif.shutter}
                    </p>
                    <p className="mt-1 truncate font-display text-lg font-medium">
                      {featured.title}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white whitespace-nowrap shrink-0">
                    <span>Open Plate</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Full-Width 4-Column Monograph Summary Strip */}
      <div className="mt-10 grid grid-cols-2 gap-6 border-y border-zinc-200/90 py-5 dark:border-zinc-800/90 sm:grid-cols-4">
        <div>
          <p className="font-mono text-xl font-medium tabular-nums text-zinc-950 dark:text-zinc-50">
            {String(totalPhotosCount).padStart(2, '0')}
          </p>
          <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">🖼️ Exhibition Plates</p>
        </div>
        <div>
          <p className="font-mono text-xl font-medium tabular-nums text-zinc-950 dark:text-zinc-50">
            03
          </p>
          <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">📚 Curated Collections</p>
        </div>
        <div>
          <p className="font-mono text-xl font-medium tabular-nums text-zinc-950 dark:text-zinc-50">
            06
          </p>
          <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">🎞️ Darkroom Grades</p>
        </div>
        <div>
          <p className="font-mono text-xl font-medium tabular-nums text-zinc-950 dark:text-zinc-50">
            ← / →
          </p>
          <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">⌨️ Lightbox Navigation</p>
        </div>
      </div>

      {/* Interactive Series Gateway Row */}
      <div className="mt-14">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
              Browse by Series
            </h2>
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              Select a series to open its dedicated exhibition view.
            </p>
          </div>
          <button
            type="button"
            onClick={onExploreGallery}
            className="inline-flex min-h-9 items-center gap-1.5 self-start text-sm font-medium text-blue-600 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 sm:self-auto"
          >
            <span>View all plates</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {COLLECTION_META.map((series) => {
            const seriesPhotos = photos.filter((p) => p.category === series.category);
            const cover = seriesPhotos[0];
            return (
              <button
                key={series.category}
                type="button"
                onClick={() => onOpenCollection(series.category)}
                className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200/90 bg-white text-left transition-colors duration-200 hover:border-zinc-300 dark:border-zinc-800/90 dark:bg-zinc-900/90 dark:hover:border-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-950">
                  {cover && (
                    <ResilientImage
                      src={cover.src}
                      alt={cover.alt}
                      title={series.category}
                      subtitle={series.subtitle}
                      cssFilter={cssFilter}
                      className="group-hover:scale-[1.045]"
                    />
                  )}
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      <span className="font-mono tabular-nums text-zinc-800 dark:text-zinc-200">
                        {series.indexNumber}
                      </span>
                      <span aria-hidden="true" className="mx-1.5 text-zinc-300 dark:text-zinc-700">
                        ·
                      </span>
                      <span className="tabular-nums">{seriesPhotos.length} Plates</span>
                    </p>
                    <h3 className="mt-1.5 font-display text-lg font-medium text-zinc-950 transition-colors duration-150 group-hover:text-blue-600 dark:text-zinc-50 dark:group-hover:text-blue-400">
                      <span aria-hidden="true" className="mr-1.5">{series.emoji}</span>
                      {series.category}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                      {series.subtitle}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-zinc-100 pt-3.5 text-xs font-medium text-zinc-700 group-hover:text-blue-600 dark:border-zinc-800 dark:text-zinc-300 dark:group-hover:text-blue-400">
                    <span>Open Series</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      strokeWidth={1.75}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
