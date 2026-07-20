import { funnelConfig } from '../config/funnel.config';

/**
 * Meta (Facebook) Pixel integration — ANALYTICS PLACEHOLDER ONLY.
 * --------------------------------------------------------------
 * This file is the single, clearly-labelled place where all Meta Pixel
 * tracking calls live. The Pixel ID is loaded from `funnelConfig.metaPixelId`
 * (no real ID is hard-coded here).
 *
 * To enable live tracking:
 *   1. Replace `YOUR_META_PIXEL_ID` in `src/config/funnel.config.ts`.
 *   2. Ensure the standard Meta Pixel base code is loaded (this module will
 *      inject it automatically when a real ID is present).
 *
 * Every event function below is a safe no-op until a valid Pixel ID is set,
 * so the funnel runs correctly during development and ad review.
 */

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: unknown;
  }
}

let initialized = false;

function isRealPixelId(id: string): boolean {
  return !!id && id !== 'YOUR_META_PIXEL_ID' && /^\d{8,}$/.test(id);
}

/** Inject the official Meta Pixel base code once, if a real ID is configured. */
export function initMetaPixel(): void {
  if (initialized || typeof window === 'undefined') return;
  const pixelId = funnelConfig.metaPixelId;
  if (!isRealPixelId(pixelId)) return;

  /* eslint-disable */
  (function (f: any, b: any, e: any, v: any, n?: any, t?: any, s?: any) {
    if (f.fbq) return;
    n = f.fbq = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
    };
    if (!f._fbq) f._fbq = n;
    n.push = n;
    n.loaded = true;
    n.version = '2.0';
    n.queue = [];
    t = b.createElement(e);
    t.async = true;
    t.src = v;
    s = b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t, s);
  })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
  /* eslint-enable */

  window.fbq?.('init', pixelId);
  initialized = true;
}

type StandardEvent =
  | 'PageView'
  | 'Lead'
  | 'ViewContent'
  | 'InitiateCheckout'
  | 'Purchase';

function track(event: StandardEvent, params?: Record<string, unknown>): void {
  if (typeof window === 'undefined') return;
  if (!isRealPixelId(funnelConfig.metaPixelId)) return;
  if (typeof window.fbq !== 'function') return;
  window.fbq('track', event, params);
}

/** Fired on every funnel page load. */
export function trackPageView(url?: string): void {
  track('PageView', url ? { url } : undefined);
}

/** Fired when the lead form on Stage 1 is submitted successfully. */
export function trackLead(params?: { content_name?: string; value?: number; currency?: string }): void {
  track('Lead', params);
}

/** Fired when the Stage 2 video/presentation page becomes visible. */
export function trackViewContent(params?: { content_name?: string; content_ids?: string[]; value?: number; currency?: string }): void {
  track('ViewContent', params);
}

/** Fired when a visitor clicks a package / starts the checkout flow. */
export function trackInitiateCheckout(params?: { content_name?: string; content_ids?: string[]; value?: number; currency?: string; num_items?: number }): void {
  track('InitiateCheckout', params);
}

/** Fired after a successful payment confirmation (called by your webhook/return page). */
export function trackPurchase(params?: { content_name?: string; content_ids?: string[]; value?: number; currency?: string; num_items?: number }): void {
  track('Purchase', params);
}
