import { useEffect, useState } from 'react';
import { getPersonInitials } from '../utils/personPortrait.ts';

export type PortraitSize = 'sm' | 'md' | 'lg';

interface PersonPortraitProps {
  name: string;
  image: string | null;
  size?: PortraitSize;
  eager?: boolean;
  className?: string;
  onDisplayModeChange?: (showingPortrait: boolean) => void;
}

const INITIALS_SIZE_CLASS: Record<PortraitSize, string> = {
  sm: 'text-xl',
  md: 'text-2xl',
  lg: 'text-5xl',
};

/**
 * Archival portrait plate on warm parchment. Displays a verified Wikimedia
 * Commons portrait when available, or falls back to a quiet editorial serif
 * monogram tile when no surviving portrait exists or the image fails to load.
 */
export function PersonPortrait({
  name,
  image,
  size = 'md',
  eager = false,
  className = '',
  onDisplayModeChange,
}: PersonPortraitProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [image]);

  const showImage = Boolean(image) && !failed;

  useEffect(() => {
    onDisplayModeChange?.(showImage);
  }, [showImage, onDisplayModeChange]);

  if (showImage && image) {
    return (
      <div
        className={`relative aspect-[3/4] w-full overflow-hidden rounded-[2px] border border-[var(--color-border)] bg-[var(--color-surface-subtle)] ${className}`}
        data-portrait-state="image"
      >
        <img
          src={image}
          alt={`Historical portrait of ${name}`}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="block h-full w-full object-cover object-top"
        />
      </div>
    );
  }

  const initials = getPersonInitials(name);

  return (
    <div
      className={`relative aspect-[3/4] w-full overflow-hidden rounded-[2px] border border-[var(--color-border)] bg-[var(--color-surface-subtle)] flex items-center justify-center select-none ${className}`}
      data-portrait-state="monogram"
      aria-hidden="true"
    >
      <span
        className={`font-editorial font-medium tracking-[0.06em] text-[var(--color-text-muted)] ${INITIALS_SIZE_CLASS[size]}`}
      >
        {initials}
      </span>
    </div>
  );
}
