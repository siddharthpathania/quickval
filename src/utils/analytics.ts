declare global {
  interface Window {
    gtag: (...args: any[]) => void;
    dataLayer: any[];
  }
}

export const GA_TRACKING_ID: string = (import.meta.env
  .VITE_GA4_MEASUREMENT_ID as string) || '';

export function initGA() {
  if (!GA_TRACKING_ID) return;
  if (typeof window === 'undefined') return;
  if (document.getElementById('ga4-script')) return;

  window.dataLayer = window.dataLayer || [];
  function gtag(...args: any[]) {
    window.dataLayer.push(args);
  }
  window.gtag = gtag as any;

  const scriptTag = document.createElement('script');
  scriptTag.id = 'ga4-script';
  scriptTag.async = true;
  scriptTag.src = `https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`;
  document.head.appendChild(scriptTag);

  window.gtag('js', new Date());
  window.gtag('config', GA_TRACKING_ID);
}

// Track page views
export function pageview(url: string) {
  if (!GA_TRACKING_ID || typeof window === 'undefined' || !window.gtag) return;
  window.gtag('config', GA_TRACKING_ID, { page_path: url });
}

// Track events
export function trackEvent({
  action,
  category,
  label,
  value,
}: {
  action: string;
  category?: string;
  label?: string;
  value?: number;
}) {
  if (!GA_TRACKING_ID || typeof window === 'undefined' || !window.gtag) return;
  window.gtag('event', action, {
    event_category: category,
    event_label: label,
    value,
  });
}