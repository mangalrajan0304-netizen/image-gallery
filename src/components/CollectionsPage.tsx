import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  COLLECTION_META,
  GalleryCategory,
  GalleryPhoto,
  VisualFilterId,
  getVisualFilterStyle,
} from '../data/galleryData';
import { ResilientImage } from './ResilientImage';

interface CollectionsPageProps {
  photos: GalleryPhoto[];
  activeFilter: VisualFilterId;
  onBackHome: () => void;
  onOpenCollection: (category: GalleryCategory) => void;
  onOpenPlatePage: (photoId: string) => void;
}

export function CollectionsPage({
  photos,
  activeFilter,
  onBackHome,
  onOpenCollection,
  onOpenPlatePage,
}: CollectionsPageProps) {
  const cssFilter = getVisualFilterStyle(activeFilter);

  return (
    <section
      aria-label="Curated photography collections"
      className="mx-auto max-w-[1360px] px-5 pt-8 pb-16 sm:px-8 sm:pt-12 lg:px-10"
    >
      {/* Page Breadcrumb & Header */}
      <div className="border-b border-zinc-200/90 pb-8 dark:border-zinc-800/90">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex min-h-9 items-center gap-1.5 text-xs font-medium text-zinc-500 transition-colors duration-150 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
          <span>Back to Home</span>
        </button>

        <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1
              className="font-display text-[clamp(2rem,3.4vw,3rem)] font-semibold tracking-tight text-zinc-950 dark:text-zinc-50"
              style={{ textWrap: 'balance' }}
            >
              📚 Curated Collections
            </h1>
            <p className="mt-2 max-w-[60ch] text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">
              Three thematic series organized by subject, light register, and spatial composition.
              Choose a collection to browse its full plate archive.
            </p>
          </div>
          <p className="font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400 shrink-0">
            03 Series · {String(photos.length).padStart(2, '0')} Total Plates
          </p>
        </div>
      </div>

      {/* Editorial Series Rows */}
      <div className="divide-y divide-zinc-200/90 dark:divide-zinc-800/90">
        {COLLECTION_META.map((series) => {
          const seriesPhotos = photos.filter((p) => p.category === series.category);
          return (
            <div
              key={series.category}
              className="grid grid-cols-1 gap-8 py-12 lg:grid-cols-12 lg:items-center lg:gap-10"
            >
              {/* Series Editorial Description */}
              <div className="lg:col-span-4">
                <p className="font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
                  {series.indexNumber}. Series · {String(seriesPhotos.length).padStart(2, '0')} Plates
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                  <span aria-hidden="true" className="mr-2">{series.emoji}</span>
                  {series.category}
                </h2>
                <p className="mt-1 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  {series.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {series.description}
                </p>

                <button
                  type="button"
                  onClick={() => onOpenCollection(series.category)}
                  className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg bg-zinc-950 px-4 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
                >
                  <span>Open {series.category}</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </div>

              {/* Diptych Preview Cards */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8">
                {seriesPhotos.slice(0, 2).map((photo) => (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => onOpenPlatePage(photo.id)}
                    className="group text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500 rounded-2xl"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-zinc-200/90 bg-zinc-100 dark:border-zinc-800/90 dark:bg-zinc-900">
                      <ResilientImage
                        src={photo.src}
                        alt={photo.alt}
                        title={photo.title}
                        subtitle={photo.location}
                        cssFilter={cssFilter}
                        className="group-hover:scale-[1.045]"
                      />
                    </div>
                    <div className="mt-3 flex items-baseline justify-between gap-3 px-0.5">
                      <p className="truncate font-display text-base font-medium text-zinc-950 transition-colors duration-150 group-hover:text-blue-600 dark:text-zinc-100 dark:group-hover:text-blue-400">
                        {photo.title}
                      </p>
                      <span className="font-mono text-xs tabular-nums text-zinc-400 dark:text-zinc-500 shrink-0">
                        Plate {photo.plateNumber}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
