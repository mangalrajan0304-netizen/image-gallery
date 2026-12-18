import { ArrowLeft, ArrowRight, Maximize2, SlidersHorizontal } from 'lucide-react';
import {
  CATEGORY_EMOJIS,
  GalleryPhoto,
  VISUAL_FILTERS,
  VisualFilterId,
  getVisualFilterStyle,
} from '../data/galleryData';
import { ResilientImage } from './ResilientImage';

interface PlateDetailPageProps {
  photos: GalleryPhoto[];
  photoId: string;
  activeFilter: VisualFilterId;
  onBackToGallery: () => void;
  onSelectPlate: (photoId: string) => void;
  onSelectFilter: (filterId: VisualFilterId) => void;
  onOpenLightbox: (photoId: string) => void;
  onOpenDarkroomWithPlate: (photoId: string) => void;
}

export function PlateDetailPage({
  photos,
  photoId,
  activeFilter,
  onBackToGallery,
  onSelectPlate,
  onSelectFilter,
  onOpenLightbox,
  onOpenDarkroomWithPlate,
}: PlateDetailPageProps) {
  const currentIndex = Math.max(
    0,
    photos.findIndex((item) => item.id === photoId)
  );
  const photo = photos[currentIndex] ?? photos[0];

  if (!photo) {
    return null;
  }

  const prevPhoto = photos[(currentIndex - 1 + photos.length) % photos.length];
  const nextPhoto = photos[(currentIndex + 1) % photos.length];
  const cssFilter = getVisualFilterStyle(activeFilter);

  return (
    <article
      aria-label={`Plate detail: ${photo.title}`}
      className="mx-auto max-w-[1360px] px-5 pt-8 pb-16 sm:px-8 sm:pt-10 lg:px-10"
    >
      {/* Top Breadcrumb Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200/90 pb-5 dark:border-zinc-800/90">
        <button
          type="button"
          onClick={onBackToGallery}
          className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-zinc-600 transition-colors duration-150 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
          <span>Back to Gallery</span>
        </button>

        <div className="flex items-center gap-3 text-xs text-zinc-500 dark:text-zinc-400">
          <span className="font-mono tabular-nums text-zinc-900 dark:text-zinc-200">
            Plate {photo.plateNumber}
          </span>
          <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">·</span>
          <span>
            {CATEGORY_EMOJIS[photo.category]} {photo.category}
          </span>
          <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">·</span>
          <span className="font-mono tabular-nums">
            {String(currentIndex + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* Main Two-Column Plate Monograph */}
      <div className="mt-8 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: High-Resolution Photograph Frame */}
        <div className="lg:col-span-8">
          <div className="group relative overflow-hidden rounded-2xl border border-zinc-200/90 bg-zinc-950 dark:border-zinc-800/90">
            <button
              type="button"
              onClick={() => onOpenLightbox(photo.id)}
              aria-label={`Inspect ${photo.title} in fullscreen lightbox`}
              className="block aspect-[4/3] w-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-500"
            >
              <ResilientImage
                key={photo.id}
                src={photo.src}
                alt={photo.alt}
                title={photo.title}
                subtitle={photo.location}
                cssFilter={cssFilter}
                loading="eager"
                className="group-hover:scale-[1.025]"
              />
            </button>
          </div>

          {/* Live Filter Strip Under Photograph */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto">
              <span className="mr-1 text-xs font-medium text-zinc-500 dark:text-zinc-400 whitespace-nowrap shrink-0">
                🎞️ Preview Grade
              </span>
              {VISUAL_FILTERS.map((preset) => {
                const isSelected = activeFilter === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => onSelectFilter(preset.id)}
                    className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-500 ${
                      isSelected
                        ? 'bg-zinc-950 text-white dark:bg-blue-600 dark:text-white'
                        : 'border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-white'
                    }`}
                  >
                    <span aria-hidden="true">{preset.emoji}</span>
                    <span>{preset.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Monograph Notes, Actions & EXIF Table */}
        <div className="lg:col-span-4">
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            <span>
              {CATEGORY_EMOJIS[photo.category]} {photo.category}
            </span>
            <span aria-hidden="true" className="mx-2 text-zinc-300 dark:text-zinc-700">·</span>
            <span>📍 {photo.location}</span>
            <span aria-hidden="true" className="mx-2 text-zinc-300 dark:text-zinc-700">·</span>
            <span className="tabular-nums">{photo.year}</span>
          </p>

          <h1
            className="mt-2 font-display text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50"
            style={{ textWrap: 'balance' }}
          >
            {photo.title}
          </h1>

          <p className="mt-4 text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">
            {photo.caption}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenLightbox(photo.id)}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
            >
              <Maximize2 className="h-4 w-4" strokeWidth={1.75} />
              <span>Fullscreen Lightbox</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenDarkroomWithPlate(photo.id)}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-800 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-zinc-400 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
            >
              <SlidersHorizontal className="h-4 w-4 text-zinc-500 dark:text-zinc-400" strokeWidth={1.75} />
              <span>🎨 Grade in Darkroom</span>
            </button>
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-x-5 gap-y-4 border-t border-zinc-200/90 pt-6 text-xs dark:border-zinc-800/90">
            <div>
              <dt className="text-zinc-500 dark:text-zinc-400">Camera</dt>
              <dd className="mt-1 font-medium text-zinc-900 dark:text-zinc-100">
                {photo.exif.camera}
              </dd>
            </div>
            <div>
              <dt className="text-zinc-500 dark:text-zinc-400">Lens</dt>
              <dd className="mt-1 font-medium text-zinc-900 dark:text-zinc-100">
                {photo.exif.lens}
              </dd>
            </div>
            <div>
              <dt className="text-zinc-500 dark:text-zinc-400">Focal Length</dt>
              <dd className="mt-1 font-mono tabular-nums text-zinc-900 dark:text-zinc-100">
                {photo.exif.focalLength}
              </dd>
            </div>
            <div>
              <dt className="text-zinc-500 dark:text-zinc-400">Aperture</dt>
              <dd className="mt-1 font-mono tabular-nums text-zinc-900 dark:text-zinc-100">
                {photo.exif.aperture}
              </dd>
            </div>
            <div>
              <dt className="text-zinc-500 dark:text-zinc-400">Shutter Speed</dt>
              <dd className="mt-1 font-mono tabular-nums text-zinc-900 dark:text-zinc-100">
                {photo.exif.shutter}
              </dd>
            </div>
            <div>
              <dt className="text-zinc-500 dark:text-zinc-400">ISO Sensitivity</dt>
              <dd className="mt-1 font-mono tabular-nums text-zinc-900 dark:text-zinc-100">
                {photo.exif.iso}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Bottom Next / Previous Plate Page Navigation */}
      {photos.length > 1 && (
        <nav
          aria-label="Adjacent exhibition plates"
          className="mt-14 grid grid-cols-1 gap-4 border-t border-zinc-200/90 pt-8 dark:border-zinc-800/90 sm:grid-cols-2"
        >
          <button
            type="button"
            onClick={() => onSelectPlate(prevPhoto.id)}
            className="group flex items-center justify-between gap-4 rounded-xl border border-zinc-200/90 bg-white p-4 text-left transition-colors duration-150 hover:border-zinc-300 dark:border-zinc-800/90 dark:bg-zinc-900/90 dark:hover:border-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
          >
            <div className="min-w-0">
              <p className="inline-flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-150 group-hover:-translate-x-0.5" />
                <span>Previous Plate</span>
              </p>
              <p className="mt-1 truncate font-display text-base font-medium text-zinc-950 group-hover:text-blue-600 dark:text-zinc-100 dark:group-hover:text-blue-400">
                {prevPhoto.title}
              </p>
            </div>
            <span className="font-mono text-xs tabular-nums text-zinc-400 dark:text-zinc-500 shrink-0">
              {prevPhoto.plateNumber}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onSelectPlate(nextPhoto.id)}
            className="group flex items-center justify-between gap-4 rounded-xl border border-zinc-200/90 bg-white p-4 text-right transition-colors duration-150 hover:border-zinc-300 dark:border-zinc-800/90 dark:bg-zinc-900/90 dark:hover:border-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
          >
            <span className="font-mono text-xs tabular-nums text-zinc-400 dark:text-zinc-500 shrink-0">
              {nextPhoto.plateNumber}
            </span>
            <div className="min-w-0">
              <p className="inline-flex items-center justify-end gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                <span>Next Plate</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
              </p>
              <p className="mt-1 truncate font-display text-base font-medium text-zinc-950 group-hover:text-blue-600 dark:text-zinc-100 dark:group-hover:text-blue-400">
                {nextPhoto.title}
              </p>
            </div>
          </button>
        </nav>
      )}
    </article>
  );
}
