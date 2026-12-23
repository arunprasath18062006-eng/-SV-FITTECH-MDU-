import { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'sync' | 'async' | 'auto';
  fallbackClassName?: string;
  fallbackIcon?: string;
  hideFallbackLabel?: boolean;
}

export function SafeImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  decoding = 'async',
  fallbackClassName = 'bg-gradient-to-br from-emerald-deep via-obsidian-card to-obsidian',
  fallbackIcon = 'spa',
  hideFallbackLabel = false,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 text-champagne/80 p-4 text-center ${fallbackClassName} ${className}`}
      >
        <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
          {fallbackIcon}
        </span>
        {!hideFallbackLabel && (
          <span className="font-label text-label-md font-semibold text-ivory/80 max-w-[20ch] leading-snug">
            {alt}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={decoding}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
