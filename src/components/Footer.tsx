import { ArrowUp } from 'lucide-react';
import { AppPage } from '../data/galleryData';

interface FooterProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onNavigate: (page: AppPage) => void;
}

export function Footer({ theme, onToggleTheme, onNavigate }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mt-16 border-t border-zinc-200/90 bg-[#F6F6F4] transition-colors duration-200 dark:border-zinc-800/90 dark:bg-[#09090B]">
      <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-5 px-5 py-8 text-xs text-zinc-500 dark:text-zinc-400 sm:flex-row sm:items-center sm:px-8 lg:px-10">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="font-display font-semibold text-zinc-900 hover:text-blue-600 dark:text-zinc-100 dark:hover:text-blue-400 transition-colors"
          >
            📸 Koma Archive
          </button>
          <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">·</span>
          <span>Fine-Art Photography Monograph</span>
          <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">·</span>
          <span className="tabular-nums">© 2026</span>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <nav
            aria-label="Footer navigation"
            className="flex items-center gap-4 text-zinc-600 dark:text-zinc-400"
          >
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors"
            >
              Gallery
            </button>
            <button
              type="button"
              onClick={() => onNavigate('collections')}
              className="hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors"
            >
              Collections
            </button>
            <button
              type="button"
              onClick={() => onNavigate('darkroom')}
              className="hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors"
            >
              Darkroom
            </button>
          </nav>

          <span aria-hidden="true" className="hidden text-zinc-300 dark:text-zinc-700 sm:inline">
            ·
          </span>

          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 font-medium text-zinc-800 whitespace-nowrap shrink-0 transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
          >
            <span aria-hidden="true">{theme === 'dark' ? '☀️' : '🌙'}</span>
            <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
          </button>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex min-h-9 items-center gap-1.5 font-medium text-zinc-700 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </footer>
  );
}
