import { AppPage } from '../data/galleryData';

interface HeaderProps {
  activePage: AppPage;
  onNavigate: (page: AppPage) => void;
  onStartSlideshow: () => void;
}

const NAV_ITEMS: { page: Exclude<AppPage, 'plate'>; label: string }[] = [
  { page: 'home', label: 'Home' },
  { page: 'gallery', label: 'Gallery' },
  { page: 'collections', label: 'Collections' },
  { page: 'darkroom', label: 'Darkroom' },
];

export function Header({
  activePage,
  onNavigate,
  onStartSlideshow,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-zinc-200/80 bg-[#F6F6F4]/95 backdrop-blur-md transition-colors duration-200 dark:border-zinc-800/90 dark:bg-[#09090B]/90">
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-10">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="font-display text-lg font-semibold tracking-tight text-zinc-950 whitespace-nowrap shrink-0 transition-colors dark:text-zinc-50 dark:tracking-[0.005em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
        >
          📸 Koma Archive
        </button>

        {/* Zone 2: 4 single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-5 sm:gap-7 text-sm font-medium text-zinc-600 dark:text-zinc-400 overflow-x-auto no-scrollbar"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              activePage === item.page ||
              (activePage === 'plate' && item.page === 'gallery');
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => onNavigate(item.page)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 ${
                  isActive
                    ? 'text-zinc-950 dark:text-white'
                    : 'text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-blue-600 dark:bg-blue-500 transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="hidden sm:flex items-center shrink-0">
          <button
            type="button"
            onClick={onStartSlideshow}
            className="min-h-10 rounded-lg bg-zinc-950 px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-blue-600 active:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
          >
            🎬 Start Slideshow
          </button>
        </div>
      </div>
    </header>
  );
}
