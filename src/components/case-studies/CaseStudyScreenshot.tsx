import React from 'react';
import type { CaseStudyScreenshotSet } from '../../content/caseStudies';

type Variant = 'desktop' | 'mobile';

interface Props {
  shots: CaseStudyScreenshotSet;
  variant?: Variant;
  /** Prefer eager only for a true above-fold LCP candidate; default lazy. */
  loading?: 'lazy' | 'eager';
  className?: string;
  /** Wrapper aspect; defaults match capture ratios. */
  aspectClassName?: string;
}

/**
 * Real public-site ATF capture — AVIF/WebP with explicit dimensions (no CLS).
 * Never invent UI; only ship captured live homepage frames.
 */
export const CaseStudyScreenshot: React.FC<Props> = ({
  shots,
  variant = 'desktop',
  loading = 'lazy',
  className = '',
  aspectClassName,
}) => {
  const shot = shots[variant];
  const aspect =
    aspectClassName ??
    (variant === 'desktop' ? 'aspect-[8/5]' : 'aspect-[375/812]');

  return (
    <picture className={`block overflow-hidden bg-charcoal-950 ${className}`}>
      <source srcSet={shot.avif} type="image/avif" />
      <source srcSet={shot.webp} type="image/webp" />
      <img
        src={shot.webp}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        loading={loading}
        decoding="async"
        className={`w-full h-auto object-cover object-top ${aspect}`}
      />
    </picture>
  );
};
