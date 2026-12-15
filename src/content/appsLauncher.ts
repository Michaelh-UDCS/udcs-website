export type AppLinkStatus = 'live' | 'pending' | 'planned' | 'blocked' | 'in_progress';

export interface AppLinkCard {
  id: string;
  title: string;
  blurb: string;
  href: string | null;
  status: AppLinkStatus;
  statusNote: string;
  external: boolean;
}

/** Set when the Projx screens demo host is live (Cursor publish-app or other free host). */
export const PROJX_SCREENS_DEMO_BASE: string | null = null;

export const appsLauncherContent = {
  pageBadge: 'ChemFab · internal',
  pageHeading: 'Built screens & apps',
  pageSubhead:
    'Tommy-facing links for ChemFab work in progress. Not a public portfolio — access code required.',
  lockedHint: 'Enter the shared access code Michael gave you.',
  lockedError: 'That code did not match. Try again.',
  unlockLabel: 'Unlock',
  codeLabel: 'Access code',
  footerNote:
    'Live Projx deploy and main branch are untouched. New Projx screens stay on feature branches until server access (SSH, .env, runner) is ready. Demo hosts use fake seeded data only.',
  cards: [
    {
      id: 'fitter-guide',
      title: 'ChemFab Fitter Guide',
      blurb: 'Shop handbook — lessons, Q&A, and test. Static Firebase Hosting.',
      href: 'https://chemfab-fitter-guide.web.app/',
      status: 'live',
      statusNote: 'Live on Spark Hosting',
      external: true,
    },
    {
      id: 'ncr-interim',
      title: 'NCR Screen (interim)',
      blurb: 'Full NCR Quality app on Cursor hosting while UDCS Firebase App Hosting waits on Blaze billing.',
      href: 'https://ncr-screen.apps.grok.bot',
      status: 'live',
      statusNote: 'Live · email + access-code gate',
      external: true,
    },
    {
      id: 'ncr-firebase',
      title: 'NCR Screen (Firebase target)',
      blurb: 'Intended ChemFab-named App Hosting URL. Redeploy blocked until Blaze is open on chemfab-ncr-dashboard.',
      href: 'https://chemfab-ncr--chemfab-ncr-dashboard.us-central1.hosted.app',
      status: 'blocked',
      statusNote: 'Unavailable until Blaze + redeploy',
      external: true,
    },
    {
      id: 'projx-screens',
      title: 'Projx new screens (28+)',
      blurb: PROJX_SCREENS_DEMO_BASE
        ? 'Purchasing, Quality/NCR, Turnarounds, MTRs, invoices, QB bridge, security, and more. Seeded fake-data demo (not live ChemFab). Start at /dev-login.'
        : 'Purchasing, Quality/NCR, Turnarounds, MTRs, invoices, QB bridge, security, and more on mch/screens-local. Hosted demo pending publish confirmation.',
      href: PROJX_SCREENS_DEMO_BASE ? `${PROJX_SCREENS_DEMO_BASE}/dev-login` : null,
      status: PROJX_SCREENS_DEMO_BASE ? 'live' : 'pending',
      statusNote: PROJX_SCREENS_DEMO_BASE ? 'Seeded demo host' : 'Demo host pending Michael publish confirm',
      external: true,
    },
    {
      id: 'projx-live-core',
      title: 'Projx live (core ERP)',
      blurb: 'Screens already on main — projects, quotes, tasks, settings. Does not include the new screens-local work.',
      href: 'https://projx.chemfab.net/dashboard',
      status: 'live',
      statusNote: 'Production · Entra login',
      external: true,
    },
    {
      id: 'document-control',
      title: 'Document Control (hub)',
      blurb:
        'Engineering Document Control under /dashboard/engineering/document-control. Five workers building phases now — not ready to demo.',
      href: null,
      status: 'in_progress',
      statusNote: 'In progress · 5 workers',
      external: false,
    },
    {
      id: 'document-control-job',
      title: 'Document Control (per-job)',
      blurb:
        'Per-job Document Control at /dashboard/engineering/document-control/[projectNo]. Same in-progress build as the hub.',
      href: null,
      status: 'in_progress',
      statusNote: 'In progress · Phase 2+',
      external: false,
    },
  ] satisfies AppLinkCard[],
};
