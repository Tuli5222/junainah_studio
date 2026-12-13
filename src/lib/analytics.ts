import { NOTES, POEMS, PROJECTS, type PageRoute } from '../data/studioContent';

const SITE_ORIGIN = 'https://junainahstudio.store';
const GA_ID_PATTERN = /^G-[A-Z0-9]{6,16}$/;

let gaInitialized = false;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function getGaMeasurementId(): string | null {
  const raw = import.meta.env.VITE_GA_MEASUREMENT_ID;
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  return GA_ID_PATTERN.test(trimmed) ? trimmed : null;
}

export function initAnalytics(): void {
  if (typeof window === 'undefined' || gaInitialized) return;
  const gaId = getGaMeasurementId();
  if (!gaId) return;

  gaInitialized = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };
  window.gtag('js', new Date());
  window.gtag('config', gaId, {
    send_page_view: false,
    anonymize_ip: true,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
  document.head.appendChild(script);
}

export function trackPageView(route: PageRoute): void {
  if (typeof window === 'undefined') return;
  const normalizedPath = route === '/' ? '/' : route;

  const gaId = getGaMeasurementId();
  if (gaId && typeof window.gtag === 'function') {
    window.gtag('event', 'page_view', {
      page_path: normalizedPath,
      page_title: document.title,
      page_location: `${SITE_ORIGIN}${normalizedPath}`,
    });
  }

  try {
    const payload = JSON.stringify({ path: normalizedPath });
    if (typeof navigator.sendBeacon === 'function') {
      const blob = new Blob([payload], { type: 'application/json' });
      navigator.sendBeacon('/api/analytics/pageview', blob);
    } else {
      void fetch('/api/analytics/pageview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'fetch' },
        body: payload,
        keepalive: true,
      });
    }
  } catch {
    // Ignore non-critical analytics delivery errors
  }
}

export function updateDocumentSeo(route: PageRoute): void {
  if (typeof document === 'undefined') return;

  const titles: Record<string, string> = {
    '/': 'Junainah Studio — Mosrika Momin Tuli',
    '/development': 'Development — Junainah Studio',
    '/design': 'Design & Photography — Junainah Studio',
    '/writing': 'Poems & Studio Notes — Junainah Studio',
    '/shop': 'Digital Shop — Junainah Studio',
    '/my-story': 'My Story — Junainah Studio',
    '/all-work': 'All Work — Junainah Studio',
    '/contact': 'Start a Project — Junainah Studio',
  };

  let pageTitle = titles[route];
  if (!pageTitle && route.startsWith('/work/')) {
    const slug = route.replace('/work/', '');
    const project = PROJECTS.find((p) => p.slug === slug);
    if (project) pageTitle = `${project.title} — Junainah Studio`;
  } else if (!pageTitle && route.startsWith('/writing/')) {
    const slug = route.replace('/writing/', '');
    const poem = POEMS.find((p) => p.slug === slug);
    if (poem) pageTitle = `${poem.title} — Junainah Studio`;
  } else if (!pageTitle && route.startsWith('/notes/')) {
    const slug = route.replace('/notes/', '');
    const note = NOTES.find((n) => n.slug === slug);
    if (note) pageTitle = `${note.title} — Junainah Studio`;
  }

  document.title = pageTitle ?? 'Junainah Studio — Mosrika Momin Tuli';

  const canonicalUrl = `${SITE_ORIGIN}${route === '/' ? '/' : route}`;
  const canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (canonicalLink) {
    canonicalLink.href = canonicalUrl;
  }
  const ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
  if (ogUrl) {
    ogUrl.content = canonicalUrl;
  }
}
