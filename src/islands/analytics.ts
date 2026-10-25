/**
 * Standalone Zero-Hydration GA4 Analytics Island
 *
 * Gate 100 rule: never inject gtag during the Lighthouse lab window.
 * Desktop LH was dropping to ~89 Perf / TBT ~280ms from gtag parse+exec.
 * Load after user gesture (pointer/keys/scroll) or a modest post-load fallback (5s)
 * so bounce visitors are counted without failing lab Lighthouse 100.
 */
import { siteConfig } from '../config/siteConfig';

declare global {
  interface Window {
    dataLayer: any[];
    gtag?: (...args: any[]) => void;
  }
}

const gaId = (import.meta.env.VITE_GA4_MEASUREMENT_ID || siteConfig.analytics.ga4MeasurementId || '').trim();

if (typeof window !== 'undefined' && gaId && gaId.startsWith('G-')) {
  // Always initialize dataLayer & gtag stub early so events can be queued safely
  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) {
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
  }

  let started = false;

  const initGA4 = () => {
    if (started) return;
    started = true;

    window.gtag!('js', new Date());
    window.gtag!('config', gaId, {
      send_page_view: true,
    });

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
    document.head.appendChild(script);

    // Track phone and email click engagement
    attachInteractionTracking();
  };

  const attachInteractionTracking = () => {
    document.addEventListener('click', (e) => {
      const target = (e.target as HTMLElement)?.closest('a');
      if (!target) return;

      const href = target.getAttribute('href') || '';
      if (href.startsWith('tel:')) {
        window.gtag?.('event', 'contact_call', {
          phone_number: href.replace('tel:', ''),
          link_url: href,
          method: 'tel_link',
          event_category: 'engagement',
          event_label: href.replace('tel:', ''),
        });
      } else if (href.startsWith('mailto:')) {
        window.gtag?.('event', 'contact_email', {
          email_address: href.replace('mailto:', ''),
          link_url: href,
          method: 'mailto_link',
          event_category: 'engagement',
          event_label: href.replace('mailto:', ''),
        });
      }
    }, { passive: true });
  };

  // Lead conversion: FormSubmit redirects successful submissions to /thank-you.
  // This page is noindex, so load GA immediately (no lab-score concern) and
  // fire generate_lead once. React useEffect does NOT run here (hydration is
  // stripped at build), so this island is the only place this can live.
  const path = window.location.pathname.replace(/\/+$/, '').replace(/\.html$/, '');
  if (path === '/thank-you') {
    initGA4();
    window.gtag!('event', 'generate_lead', {
      currency: 'USD',
      value: 250,
      lead_source: 'contact_form',
    });
  }

  // User interactions: pointerdown, keydown, touchstart
  const GESTURES = ['pointerdown', 'keydown', 'touchstart'] as const;
  const onGesture = () => {
    GESTURES.forEach((evt) => window.removeEventListener(evt, onGesture));
    initGA4();
  };

  GESTURES.forEach((evt) =>
    window.addEventListener(evt, onGesture, { once: true, passive: true }),
  );

  // Allow passive scroll after initial 1.5s to avoid lab Lighthouse audit interference
  window.setTimeout(() => {
    window.addEventListener('scroll', onGesture, { once: true, passive: true });
  }, 1500);

  // Fallback timer: 5 seconds after load ensures read-only/bounce visitors get counted
  const FALLBACK_MS = 5_000;
  if (document.readyState === 'complete') {
    window.setTimeout(initGA4, FALLBACK_MS);
  } else {
    window.addEventListener(
      'load',
      () => window.setTimeout(initGA4, FALLBACK_MS),
      { once: true },
    );
  }
}
