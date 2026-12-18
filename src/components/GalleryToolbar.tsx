import { useRef } from 'react';
import { Grid2x2, LayoutGrid, RotateCcw, Upload } from 'lucide-react';
import {
  CATEGORY_EMOJIS,
  GALLERY_CATEGORIES,
  GalleryCategory,
  GalleryLayoutMode,
  VISUAL_FILTERS,
  VisualFilterId,
} from '../data/galleryData';

interface GalleryToolbarProps {
  activeCategory: GalleryCategory;
  categoryCounts: Record<GalleryCategory, number>;
  activeFilter: VisualFilterId;
  layoutMode: GalleryLayoutMode;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onSelectCategory: (category: GalleryCategory) => void;
  onSelectFilter: (filterId: VisualFilterId) => void;
  onChangeLayoutMode: (mode: GalleryLayoutMode) => void;
  onUploadPhotos: (files: FileList) => void;
  onResetAll: () => void;
}

const CATEGORY_LABELS: Record<GalleryCategory, string> = {
  All: 'All Works',
  Architecture: 'Architecture',
  Landscapes: 'Landscapes',
  'Still Life': 'Still Life',
};

export function GalleryToolbar({
  activeCategory,
  categoryCounts,
  activeFilter,
  layoutMode,
  theme,
  onToggleTheme,
  onSelectCategory,
  onSelectFilter,
  onChangeLayoutMode,
  onUploadPhotos,
  onResetAll,
}: GalleryToolbarProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const hasCustomFilterState = activeCategory !== 'All' || activeFilter !== 'original';

  return (
    <div className="space-y-4 border-b border-zinc-200/90 pb-6 dark:border-zinc-800/90">
      {/* Row 1: Category Segmented Controls + Layout Switcher & Upload */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Filter gallery by category"
          className="no-scrollbar flex items-center gap-1 overflow-x-auto rounded-xl bg-zinc-200/70 p-1 dark:bg-zinc-900"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => onSelectCategory(category)}
                className={`inline-flex min-h-10 items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-500 ${
                  isActive
                    ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-white'
                    : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                <span aria-hidden="true">{CATEGORY_EMOJIS[category]}</span>
                <span>{CATEGORY_LABELS[category]}</span>
                <span
                  className={`font-mono text-xs tabular-nums ${
                    isActive
                      ? 'text-blue-600 dark:text-blue-400'
                      : 'text-zinc-400 dark:text-zinc-500'
                  }`}
                >
                  {categoryCounts[category]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Controls: Theme Toggle + Upload Local Photo + Layout Switcher */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-700 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
          >
            <span aria-hidden="true">{theme === 'dark' ? '☀️' : '🌙'}</span>
            <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            className="sr-only"
            aria-label="Add local images to gallery"
            onChange={(e) => {
              if (e.target.files && e.target.files.length > 0) {
                onUploadPhotos(e.target.files);
                e.target.value = '';
              }
            }}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3.5 py-2 text-xs font-medium text-zinc-700 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
          >
            <Upload className="h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400" strokeWidth={1.75} />
            <span>Add Photos</span>
          </button>

          <div
            role="group"
            aria-label="Gallery layout view"
            className="inline-flex items-center rounded-lg bg-zinc-200/70 p-1 dark:bg-zinc-900"
          >
            <button
              type="button"
              onClick={() => onChangeLayoutMode('bento')}
              aria-pressed={layoutMode === 'bento'}
              className={`inline-flex min-h-9 items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-500 ${
                layoutMode === 'bento'
                  ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-white'
                  : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>Bento</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeLayoutMode('grid')}
              aria-pressed={layoutMode === 'grid'}
              className={`inline-flex min-h-9 items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-500 ${
                layoutMode === 'grid'
                  ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-white'
                  : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
              }`}
            >
              <Grid2x2 className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>Uniform Grid</span>
            </button>
          </div>
        </div>
      </div>

      {/* Row 2: Live Darkroom Photographic Filter Strip */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3 overflow-x-auto no-scrollbar">
          <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400 whitespace-nowrap shrink-0">
            🎞️ Filter
          </span>
          <div
            role="radiogroup"
            aria-label="Visual photographic filter"
            className="flex items-center gap-1.5"
          >
            {VISUAL_FILTERS.map((preset) => {
              const isSelected = activeFilter === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => onSelectFilter(preset.id)}
                  title={preset.description}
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

        {hasCustomFilterState && (
          <button
            type="button"
            onClick={onResetAll}
            className="inline-flex min-h-9 items-center gap-1.5 self-start text-xs font-medium text-blue-600 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 sm:self-auto"
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>Reset Filters</span>
          </button>
        )}
      </div>
    </div>
  );
}
