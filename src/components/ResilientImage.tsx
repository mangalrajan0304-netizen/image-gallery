import { useEffect, useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  title: string;
  subtitle?: string;
  className?: string;
  cssFilter?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  title,
  subtitle,
  className = '',
  cssFilter = 'none',
  loading = 'lazy',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setHasError(false);
    setIsLoaded(false);
  }, [src]);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-zinc-100 via-zinc-200/80 to-zinc-100 p-6 text-center text-zinc-600 dark:from-zinc-900 dark:via-zinc-800/80 dark:to-zinc-900 dark:text-zinc-400"
      >
        <ImageOff className="mb-3 h-6 w-6 text-zinc-400 dark:text-zinc-500" strokeWidth={1.5} aria-hidden="true" />
        <p className="font-display text-sm font-medium text-zinc-800 dark:text-zinc-200">{title}</p>
        {subtitle && <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{subtitle}</p>}
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-zinc-200/70 dark:bg-zinc-900">
      {!isLoaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-zinc-200/90 to-zinc-100 dark:from-zinc-900 dark:to-zinc-800/80"
        />
      )}
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        style={{ filter: cssFilter === 'none' ? undefined : cssFilter }}
        className={`gallery-image-transition h-full w-full object-cover ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        } ${className}`}
      />
    </div>
  );
}
