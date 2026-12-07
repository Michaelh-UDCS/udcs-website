import React from 'react';
import type { CaseStudyScreenshotSet } from '../../content/caseStudies';

type Variant = 'desktop' | 'mobile';

interface Props {
  shots: CaseStudyScreenshotSet;
  variant?: Variant;
  /** Prefer eager only for a true above-fold LCP candidate; default lazy. */
  loading?: 'lazy' | 'eager';
  /** Set on the first above-fold desktop capture so LCP discovery is not delayed. */
  fetchPriority?: 'high' | 'low' | 'auto';
  className?: string;
}

/**
 * Real public-site ATF capture — AVIF/WebP with explicit dimensions (no CLS).
 * Geometry uses inline styles so async Tailwind cannot expand-then-collapse the box.
 * Never invent UI; only ship captured live homepage frames.
 */
export const CaseStudyScreenshot: React.FC<Props> = ({
  shots,
  variant = 'desktop',
  loading = 'lazy',
  fetchPriority = 'auto',
  className = '',
}) => {
  const shot = shots[variant];

  return (
    <div
      className={`bg-charcoal-950 ${className}`}
      style={{
        position: 'relative',
        width: '100%',
        overflow: 'hidden',
        aspectRatio: `${shot.width} / ${shot.height}`,
      }}
    >
      <picture>
        <source srcSet={shot.avif} type="image/avif" />
        <source srcSet={shot.webp} type="image/webp" />
        <img
          src={shot.webp}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          loading={loading}
          fetchPriority={fetchPriority}
          decoding={loading === 'eager' ? 'sync' : 'async'}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'top',
          }}
        />
      </picture>
    </div>
  );
};
