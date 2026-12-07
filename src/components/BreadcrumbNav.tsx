import React from 'react';
import { Link } from 'react-router-dom';
import { Head } from 'vite-react-ssg';
import { ChevronRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

const SITE_ORIGIN = siteConfig.domain;

export interface BreadcrumbItem {
  name: string;
  href?: string;
}

interface BreadcrumbNavProps {
  items: BreadcrumbItem[];
  className?: string;
  /**
   * Canonical URL (absolute or site-relative) for the current page.
   * Ensures the last BreadcrumbList ListItem always has an `item` URL.
   */
  currentHref?: string;
}

function absoluteUrl(href: string): string {
  if (href.startsWith('http://') || href.startsWith('https://')) return href;
  if (href === '/') return `${SITE_ORIGIN}/`;
  return `${SITE_ORIGIN}${href.startsWith('/') ? href : `/${href}`}`;
}

/**
 * Build BreadcrumbList JSON-LD. Every ListItem must include an absolute `item` URL.
 * Intermediate crumbs without an href stay in the visual nav but are omitted from schema
 * (there is no /guides index; inventing a URL fails Search Console).
 */
export function buildBreadcrumbListSchema(
  items: BreadcrumbItem[],
  currentHref?: string,
): {
  '@context': 'https://schema.org';
  '@type': 'BreadcrumbList';
  itemListElement: Array<{
    '@type': 'ListItem';
    position: number;
    name: string;
    item: string;
  }>;
} {
  const crumbs: BreadcrumbItem[] =
    items[0]?.name === 'Home'
      ? [{ name: 'Home', href: items[0].href ?? '/' }, ...items.slice(1)]
      : [{ name: 'Home', href: '/' }, ...items];

  const schemaCrumbs: Array<{ name: string; item: string }> = [];

  crumbs.forEach((item, index) => {
    const isLast = index === crumbs.length - 1;
    const href = item.href ?? (isLast ? currentHref : undefined);
    if (!href) return;
    schemaCrumbs.push({ name: item.name, item: absoluteUrl(href) });
  });

  // Last crumb must always resolve (callers pass currentHref / last href).
  if (schemaCrumbs.length === 0 && currentHref) {
    const last = crumbs[crumbs.length - 1];
    schemaCrumbs.push({
      name: last?.name ?? 'Page',
      item: absoluteUrl(currentHref),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: schemaCrumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: crumb.item,
    })),
  };
}

export const BreadcrumbNav: React.FC<BreadcrumbNavProps> = ({
  items,
  className = '',
  currentHref,
}) => {
  const crumbs: BreadcrumbItem[] =
    items[0]?.name === 'Home'
      ? [{ name: 'Home', href: items[0].href ?? '/' }, ...items.slice(1)]
      : [{ name: 'Home', href: '/' }, ...items];

  const breadcrumbSchema = buildBreadcrumbListSchema(items, currentHref);

  return (
    <>
      <Head>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Head>
      <nav aria-label="Breadcrumb" className={className}>
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm font-light tracking-wide">
          {crumbs.map((item, index) => {
            const isLast = index === crumbs.length - 1;
            return (
              <li key={`${item.name}-${index}`} className="inline-flex items-center gap-2">
                {index > 0 && (
                  <ChevronRight
                    className="w-3 h-3 text-gold/35 shrink-0"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                )}
                {isLast || !item.href ? (
                  <span
                    className="text-cream/75"
                    {...(isLast ? { 'aria-current': 'page' as const } : {})}
                  >
                    {item.name}
                  </span>
                ) : (
                  <Link
                    to={item.href}
                    className="text-cream/75 hover:text-gold transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold focus-visible:ring-offset-1 focus-visible:ring-offset-charcoal-950"
                  >
                    {item.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
};
