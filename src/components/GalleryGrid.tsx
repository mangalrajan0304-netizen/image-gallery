import { ArrowUpRight, Maximize2 } from 'lucide-react';
import {
  CATEGORY_EMOJIS,
  GalleryLayoutMode,
  GalleryPhoto,
  VisualFilterId,
  getVisualFilterStyle,
} from '../data/galleryData';
import { ResilientImage } from './ResilientImage';

interface GalleryGridProps {
  photos: GalleryPhoto[];
  layoutMode: GalleryLayoutMode;
  activeFilter: VisualFilterId;
  onOpenPlatePage: (photoId: string) => void;
  onOpenLightbox: (photoId: string) => void;
  onResetFilters: () => void;
}

function getBentoPlacementClass(index: number, total: number): string {
  if (total >= 5) {
    const patternIndex = index % 6;
    switch (patternIndex) {
      case 0:
        return 'md:col-span-2 lg:col-span-8';
      case 1:
        return 'md:col-span-1 lg:col-span-4';
      case 2:
        return 'md:col-span-1 lg:col-span-4';
      case 3:
        return 'md:col-span-2 lg:col-span-8';
      case 4:
        return 'md:col-span-1 lg:col-span-6';
      case 5:
        return 'md:col-span-1 lg:col-span-6';
      default:
        return 'md:col-span-1 lg:col-span-6';
    }
  }

  if (total === 4) {
    const patternIndex = index % 4;
    if (patternIndex === 0 || patternIndex === 3) {
      return 'md:col-span-1 lg:col-span-7';
    }
    return 'md:col-span-1 lg:col-span-5';
  }

  return 'md:col-span-1 lg:col-span-6';
}

function getBentoAspectClass(index: number, total: number): string {
  if (total >= 5) {
    const patternIndex = index % 6;
    if (patternIndex === 0 || patternIndex === 3) {
      return 'aspect-[16/10]';
    }
    if (patternIndex === 1 || patternIndex === 2) {
      return 'aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[380px]';
    }
    return 'aspect-[4/3]';
  }
  return 'aspect-[4/3]';
}

export function GalleryGrid({
  photos,
  layoutMode,
  activeFilter,
  onOpenPlatePage,
  onOpenLightbox,
  onResetFilters,
}: GalleryGridProps) {
  const cssFilter = getVisualFilterStyle(activeFilter);

  if (photos.length === 0) {
    return (
      <div className="my-12 rounded-2xl border border-zinc-200 bg-white px-6 py-16 text-center dark:border-zinc-800 dark:bg-zinc-900">
        <p className="font-display text-lg font-medium text-zinc-950 dark:text-zinc-50">
          🔍 No photographs match the current selection
        </p>
        <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
          Reset your category or darkroom filter to view the complete monograph.
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="mt-6 min-h-10 rounded-lg bg-zinc-950 px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-zinc-800 dark:bg-blue-600 dark:hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
        >
          Show All Works
        </button>
      </div>
    );
  }

  const gridClass =
    layoutMode === 'bento'
      ? 'grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-x-7 lg:gap-y-12'
      : 'grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-7 lg:gap-y-12';

  return (
    <div className={`mt-8 ${gridClass}`}>
      {photos.map((photo, index) => {
        const placementClass =
          layoutMode === 'bento' ? getBentoPlacementClass(index, photos.length) : '';
        const frameAspectClass =
          layoutMode === 'bento'
            ? getBentoAspectClass(index, photos.length)
            : 'aspect-[4/3]';

        return (
          <article key={photo.id} className={`group flex flex-col ${placementClass}`}>
            {/* Framed Photograph Container */}
            <div
              className={`relative w-full flex-1 overflow-hidden rounded-2xl border border-zinc-200/90 bg-zinc-100 dark:border-zinc-800/90 dark:bg-zinc-900 ${frameAspectClass}`}
            >
              <button
                type="button"
                onClick={() => onOpenPlatePage(photo.id)}
                aria-label={`Open detail page for ${photo.title}`}
                className="block h-full w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-500"
              >
                <ResilientImage
                  src={photo.src}
                  alt={photo.alt}
                  title={photo.title}
                  subtitle={`${photo.category} · ${photo.location}`}
                  cssFilter={cssFilter}
                  className="group-hover:scale-[1.045] group-focus-within:scale-[1.03]"
                />

                {/* Hover Scrim & Page Open Cue */}
                <div className="gallery-scrim-transition pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/25 to-transparent p-5 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100">
                  <div className="flex items-end justify-between gap-3 translate-y-1.5 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-focus-within:translate-y-0">
                    <div className="min-w-0">
                      <p className="font-mono text-xs tabular-nums text-zinc-200">
                        {photo.exif.camera} · {photo.exif.aperture} · {photo.exif.shutter}
                      </p>
                      <p className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-white">
                        <span>Open Plate Page</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </p>
                    </div>
                  </div>
                </div>
              </button>

              {/* Secondary Quick-Action: Direct Fullscreen Lightbox */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenLightbox(photo.id);
                }}
                aria-label={`Quick view ${photo.title} in fullscreen lightbox`}
                title="Quick Lightbox"
                className="absolute top-3.5 right-3.5 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-zinc-950/75 text-white opacity-0 backdrop-blur-sm transition-all duration-200 hover:bg-blue-600 group-hover:opacity-100 group-focus-within:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
              >
                <Maximize2 className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>

            {/* Clean Unboxed Monograph Metadata */}
            <button
              type="button"
              onClick={() => onOpenPlatePage(photo.id)}
              className="mt-3.5 flex items-baseline justify-between gap-4 px-0.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 rounded"
            >
              <div className="min-w-0">
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  <span className="font-mono tabular-nums text-zinc-700 dark:text-zinc-300">
                    {photo.plateNumber}
                  </span>
                  <span aria-hidden="true" className="mx-1.5 text-zinc-300 dark:text-zinc-700">·</span>
                  <span>
                    {CATEGORY_EMOJIS[photo.category]} {photo.category}
                  </span>
                  <span aria-hidden="true" className="mx-1.5 text-zinc-300 dark:text-zinc-700">·</span>
                  <span>{photo.location}</span>
                </p>
                <h3 className="mt-1 truncate font-display text-[17px] font-medium text-zinc-950 transition-colors duration-150 group-hover:text-blue-600 dark:text-zinc-50 dark:group-hover:text-blue-400">
                  {photo.title}
                </h3>
              </div>
              <span className="font-mono text-xs tabular-nums text-zinc-400 dark:text-zinc-500 shrink-0">
                {photo.year}
              </span>
            </button>
          </article>
        );
      })}
    </div>
  );
}
