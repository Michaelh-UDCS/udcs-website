import React from 'react';
import { Head } from 'vite-react-ssg';
import { ExternalLink, Lock, AppWindow } from 'lucide-react';
import { routeMeta } from '../seo';
import { appsLauncherContent } from '../content/appsLauncher';

const PAGE_PATH = '/apps';

const statusClass: Record<string, string> = {
  live: 'text-emerald-400/90 border-emerald-400/30 bg-emerald-400/5',
  pending: 'text-amber-300/90 border-amber-300/30 bg-amber-300/5',
  planned: 'text-cream/50 border-cream/15 bg-cream/5',
  blocked: 'text-rose-300/90 border-rose-300/30 bg-rose-300/5',
  in_progress: 'text-sky-300/90 border-sky-300/30 bg-sky-300/5',
};

/**
 * Internal ChemFab apps index — gated via src/islands/apps-gate.ts
 * (zero-hydration: React effects do not run in production HTML).
 */
export const AppsPage: React.FC = () => {
  const meta = routeMeta[PAGE_PATH];
  const { pageBadge, pageHeading, pageSubhead, lockedHint, lockedError, unlockLabel, codeLabel, footerNote, cards } =
    appsLauncherContent;

  return (
    <main id="main-content" className="min-h-screen bg-charcoal-950 text-cream pt-32 pb-24">
      {meta && (
        <Head>
          <title>{meta.title}</title>
          <meta name="description" content={meta.description} />
          {meta.robots && <meta name="robots" content={meta.robots} />}
          <link rel="canonical" href={meta.canonical} />
          <meta property="og:url" content={meta.canonical} />
          <meta property="og:title" content={meta.title} />
          <meta property="og:description" content={meta.description} />
          <meta name="twitter:url" content={meta.canonical} />
          <meta name="twitter:title" content={meta.title} />
          <meta name="twitter:description" content={meta.description} />
        </Head>
      )}

      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <div className="mb-10 flex items-start gap-4">
          <div className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center border border-gold/30 bg-navy/30">
            <AppWindow className="h-5 w-5 text-gold" strokeWidth={1.5} aria-hidden="true" />
          </div>
          <div>
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.25em] text-gold">{pageBadge}</p>
            <h1 className="font-display text-3xl font-medium text-cream sm:text-4xl">{pageHeading}</h1>
            <p className="mt-3 max-w-2xl text-base font-light leading-relaxed text-cream/65">{pageSubhead}</p>
          </div>
        </div>

        <div
          id="apps-gate"
          className="mb-10 border border-gold/20 bg-navy/20 p-6 sm:p-8"
          data-apps-gate="locked"
        >
          <div className="mb-4 flex items-center gap-2 text-gold">
            <Lock className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Access required</span>
          </div>
          <p id="apps-gate-hint" className="mb-5 text-sm text-cream/70">
            {lockedHint}
          </p>
          <form id="apps-gate-form" className="flex flex-col gap-3 sm:flex-row sm:items-end" action="#" method="get">
            <label className="flex-1 text-left">
              <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-widest text-gold/80">
                {codeLabel}
              </span>
              <input
                id="apps-gate-code"
                name="code"
                type="password"
                autoComplete="off"
                className="w-full border border-gold/25 bg-charcoal-950/80 px-3 py-2.5 text-sm text-cream outline-none focus:border-gold"
                required
              />
            </label>
            <button
              type="submit"
              className="border border-gold/40 bg-navy px-6 py-2.5 text-xs font-sans uppercase tracking-wider text-cream hover:border-gold"
            >
              {unlockLabel}
            </button>
          </form>
          <p id="apps-gate-error" className="mt-3 hidden text-sm text-rose-300" role="alert">
            {lockedError}
          </p>
          <noscript>
            <p className="mt-4 text-sm text-cream/60">
              JavaScript is required to unlock this page. Ask Michael for the live app URLs directly if needed.
            </p>
          </noscript>
        </div>

        <div id="apps-list" className="hidden space-y-4" hidden>
          {cards.map((card) => (
            <article
              key={card.id}
              className="border border-gold/15 bg-charcoal-950/40 p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <h2 className="font-display text-xl text-cream">{card.title}</h2>
                <span
                  className={`border px-2 py-1 text-[10px] font-bold uppercase tracking-wider ${statusClass[card.status] ?? statusClass.planned}`}
                >
                  {card.statusNote}
                </span>
              </div>
              <p className="mt-2 text-sm font-light leading-relaxed text-cream/65">{card.blurb}</p>
              {card.href ? (
                <a
                  href={card.href}
                  {...(card.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="mt-4 inline-flex items-center gap-2 text-sm text-gold hover:text-cream"
                >
                  Open link
                  <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                </a>
              ) : (
                <p className="mt-4 text-sm text-cream/45">No public URL yet.</p>
              )}
            </article>
          ))}
          <p className="pt-4 text-xs leading-relaxed text-cream/45">{footerNote}</p>
        </div>
      </div>
    </main>
  );
};
