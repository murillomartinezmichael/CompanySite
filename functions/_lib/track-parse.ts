// Pure parsing for the /api/track beacon. Extracted so the endpoint's
// two-format parse (JSON preferred, URLSearchParams fallback for
// sendBeacon) can be unit-tested without a CF runtime.

import { clean, LIMITS, UTM_FIELDS } from './validate';

export const TRACK_LIMITS = {
  bodyBytes: 4 * 1024,
  ctaName: 80,
  section: 40,
  source: 64,
  intent: 64,
  path: 256,
  referrer: 512,
  // Client clocks drift; anything further out than this is forged or broken.
  tsSkewMs: 24 * 60 * 60 * 1000,
} as const;

export type CTAEventInput = {
  name?: string;
  section?: string;
  source?: string;
  intent?: string;
  path?: string;
  referrer?: string;
  ts?: unknown;    // typed unknown so we can honour "number or drop"
  meta?: unknown;  // src/lib/track.ts puts the page's UTM tags here
};

export type CTAEventCleaned = {
  cta: string;
  section?: string;
  source?: string;
  intent?: string;
  path?: string;
  referrer?: string;
  utm?: Record<string, string>;
  ts: number;
};

/**
 * Parse a track body that could be JSON, URL-encoded (sendBeacon default
 * with Blob), or garbage. Never throws. Empty input → empty object.
 * Malformed JSON → try URLSearchParams, then empty.
 */
export function parseTrackBody(raw: string): CTAEventInput {
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw);
    return (parsed && typeof parsed === 'object' && !Array.isArray(parsed))
      ? parsed as CTAEventInput
      : {};
  } catch {
    // sendBeacon sometimes delivers URL-encoded. Try that; empty on fail.
    try {
      const p = new URLSearchParams(raw);
      return {
        name: p.get('name') || undefined,
        section: p.get('section') || undefined,
        source: p.get('source') || undefined,
        intent: p.get('intent') || undefined,
      };
    } catch {
      return {};
    }
  }
}

/**
 * Trim, cap, and shape a raw event into the log-line record. `cta` gets
 * an "unknown" default so log filters always find a name field.
 */
export function cleanTrackEvent(body: CTAEventInput, now = Date.now()): CTAEventCleaned {
  return {
    cta: clean(body.name, TRACK_LIMITS.ctaName) || 'unknown',
    section: clean(body.section, TRACK_LIMITS.section) || undefined,
    source: clean(body.source, TRACK_LIMITS.source) || undefined,
    intent: clean(body.intent, TRACK_LIMITS.intent) || undefined,
    path: clean(body.path, TRACK_LIMITS.path) || undefined,
    referrer: clean(body.referrer, TRACK_LIMITS.referrer) || undefined,
    utm: cleanUtms(body.meta),
    // Finite (JSON 1e400 parses to Infinity) and within a day of server time.
    ts: typeof body.ts === 'number' && Number.isFinite(body.ts) && Math.abs(body.ts - now) <= TRACK_LIMITS.tsSkewMs
      ? body.ts : now,
  };
}

/**
 * The five UTM keys from a beacon's `meta`, cleaned and capped like the lead
 * form's (LIMITS.utm). Anything else in meta is dropped: the log keeps traffic
 * source, never free-form client data. Undefined when none survive.
 */
export function cleanUtms(meta: unknown): Record<string, string> | undefined {
  if (!meta || typeof meta !== 'object' || Array.isArray(meta)) return undefined;
  const out: Record<string, string> = {};
  for (const key of UTM_FIELDS) {
    const raw = (meta as Record<string, unknown>)[key];
    const v = typeof raw === 'string' ? clean(raw, LIMITS.utm) : '';
    if (v) out[key] = v;
  }
  return Object.keys(out).length ? out : undefined;
}
