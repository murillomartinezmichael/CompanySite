// POST /api/lead — the money path. Every TikTok click terminates here.
//
// Hardening (Rung 1, 2026-07-05):
// - 32 KB JSON / 96 KB form body cap (reject bombs before parse)
// - JSON, URL-encoded and multipart text forms supported
// - Origin allowlist (m3mm.net + localhost dev variants)
// - Per-IP rate limit 5 req / 60s with Retry-After
// - Field trim + cap + validation with structured error codes
// - Honeypot (silent 200 for bots)
// - 6s AbortSignal timeout on each Resend fetch (avoid hung workers)
// - Structured single-line log per lead (Cloudflare tail friendly)
//
// Success requires acceptance by operator email, Cockpit or n8n. A summary
// log is not a recoverable inquiry: all channels skipped/failed -> 503.

import { LIMITS, validateLead, esc, UTM_FIELDS, type Lead } from '../_lib/validate';
import { checkRate, rateKey } from '../_lib/rate';
import { sendToCockpit, leadIdempotencyKey } from '../_lib/cockpit-sink';
import { storeInCockpit, SUBMISSION_ID } from '../_lib/cockpit-inbox';
import { inquiryConfirmation, inquiryFormProblem, inquiryRequestProblem } from '../_lib/inquiry-confirmation';
import { sendToN8n } from '../_lib/n8n-sink';
import { referralOffer, referralShareUrl, REFERRAL_FIELD_LABEL } from '../_lib/referral';
import { originAllowed, corsResponseHeaders, preflightResponse } from '../_lib/cors';
import { withSecurityHeaders, secureResponse } from '../_lib/security-headers';
import { readBodyText } from '../_lib/read-body';

type Env = {
  RESEND_API_KEY?: string;
  LEAD_TO?: string;
  LEAD_FROM?: string;
  ALLOWED_ORIGINS?: string; // comma-separated; defaults below
  // Rung VI EXPAND / Rung VII EVOLVE (2026-07-07): strategic fleet bond with
  // CockpitCloud. When both are unset the sink no-ops silently — feature-flag
  // pattern so the code can ship dark and light up when Mike deploys
  // CockpitCloud + sets these env vars.
  COCKPIT_INGEST_URL?: string;
  COCKPIT_INGEST_TOKEN?: string;
  // Opt-in canonical inbox. Requires authenticated /v1/leads/ingest receipt.
  COCKPIT_LEAD_INBOX_URL?: string;
  // Unset queues both emails; empty explicitly stores only; workflow is opt-in.
  COCKPIT_NOTIFICATION_CHANNELS?: string;
  // Optional n8n Lead OS — Production webhook URL from the imported workflow.
  // Unset = skip. Secret is optional header auth for the n8n IF / Header Auth.
  N8N_LEAD_WEBHOOK_URL?: string;
  N8N_LEAD_WEBHOOK_SECRET?: string;
};

// Origin allowlist + preflight policy live in ../_lib/cors.ts so they can be
// unit-tested without a Cloudflare runtime (see that file's header for the
// reflected-Origin defect this replaced).

const RATE_MAX = 5;
const RATE_WINDOW_S = 60;
const RESEND_TIMEOUT_MS = 6_000;

// A native (no-JS) <form> POST navigates the browser to this route, so a JSON
// body is rendered to the visitor as raw text — a dead-end CTA. Every
// successful urlencoded submit answers 303 to the thank-you page instead. The
// destination is a hard-coded same-site path, never read from the request, so
// the route can't be turned into an open redirect. JSON callers (the fetch
// handlers on every page) are unaffected and still receive `{"ok":true}`.
const FORM_SUCCESS_PATH = '/thanks/';

// Different flows earn different receipts. /thanks promises a recorded video
// teardown within 24 hours, which is true of a site-review intake and false of
// someone who only asked to follow the roadmap. The destination is chosen from
// this server-side allowlist keyed on the lead's own intent -- never from a
// request field -- so the open-redirect property above is unchanged.
const INTENT_SUCCESS_PATHS: Record<string, string> = {
  'book:roadmap-subscribe': '/roadmap/thanks/',
};

function successPathFor(intent: string | undefined): string {
  // Own keys only: a bare index also returns inherited members, so
  // intent=constructor used to put `function Object() {...}` in Location.
  if (!intent || !Object.hasOwn(INTENT_SUCCESS_PATHS, intent)) return FORM_SUCCESS_PATH;
  return INTENT_SUCCESS_PATHS[intent];
}

/** First-submission time carried by the native retry page, so a retried
 * reply repeats its deadline instead of changing the Resend-keyed body. Only
 * a value from the last 24 h (Resend's idempotency window) is honoured; it
 * can only move the visitor's own reply deadline, never past now + 24 h. */
function firstSubmittedAt(raw: string | null, now: number): number {
  const t = raw !== null && /^\d{13}$/.test(raw) ? Number(raw) : NaN;
  return t >= now - 24 * 60 * 60 * 1000 && t <= now ? t : now;
}

function redirectResponse(location: string, extraHeaders: Record<string, string> = {}): Response {
  return new Response(null, {
    status: 303,
    headers: withSecurityHeaders({
      Location: location,
      'Cache-Control': 'no-store',
      ...extraHeaders,
    }),
  });
}

function jsonResponse(status: number, body: unknown, extraHeaders: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    // `public/_headers` does NOT reach Pages Functions responses — see
    // ../_lib/security-headers.ts. Every reply off this route, including the
    // 4xx ones, carries the five security headers explicitly.
    headers: withSecurityHeaders({
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
      ...extraHeaders,
    }),
  });
}

/** Resend idempotency key, per email kind: the submission id (a public retry
 * UUID, not a secret) plus a 64-bit content hash of the validated lead, so an
 * edited lead never reuses a key. Synchronous on purpose: sendEmail's timeout
 * timer must start in the same turn. Never includes secrets or raw PII. */
function resendKey(kind: 'admin' | 'reply', lead: Lead, submissionId: string): string {
  const text = JSON.stringify(lead);
  let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
  for (let i = 0; i < text.length; i++) {
    const c = text.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 2654435761);
    h2 = Math.imul(h2 ^ c, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  const hex = (n: number) => (n >>> 0).toString(16).padStart(8, '0');
  return `m3mm-lead/${kind}/${submissionId}/${hex(h2)}${hex(h1)}`;
}

async function sendEmail(
  env: Env,
  to: string,
  subject: string,
  html: string,
  replyTo: string | undefined,
  idempotencyKey: string,
): Promise<{ ok: boolean; skipped?: true; status?: number; error?: string }> {
  if (!env.RESEND_API_KEY) return { ok: false, skipped: true };
  const from = env.LEAD_FROM || 'M3MM Leads <onboarding@resend.dev>';
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), RESEND_TIMEOUT_MS);
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      // A redirect is not delivery acceptance. Never forward the payload or
      // credentials to a redirected endpoint, including a login page.
      redirect: 'manual',
      signal: controller.signal,
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
        // Resend: same key + same payload within 24h returns the original
        // response without sending again (max 256 chars). A retry after a
        // timed-out but accepted send therefore cannot double-send.
        'Idempotency-Key': idempotencyKey,
      },
      body: JSON.stringify({ from, to, subject, html, ...(replyTo ? { reply_to: replyTo } : {}) }),
    });
    // Only the status is needed. Release the unread body without waiting for
    // provider cleanup or allowing cleanup failure to alter delivery acceptance.
    void res.body?.cancel().catch(() => {});
    return { ok: res.ok, status: res.status };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.name : 'unknown_error' };
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Last-resort funnel. Cloudflare answers an unhandled throw with ITS OWN error
 * page — no security headers, no CORS, no JSON shape — which is the one
 * response off this route we do not control. Wrapping the handler converts any
 * future bug into a hardened 500 the browser can actually read, and keeps the
 * "every funnel carries the headers" claim true by construction rather than by
 * inspection. Added 2026-08-12 after the Codex review found a live example
 * (a JSON `null` body).
 */
const handlePost: PagesFunction<Env> = async (ctx) => {
  const origin = ctx.request.headers.get('Origin');
  try {
    return await leadPost(ctx);
  } catch (e) {
    // Class only: an exception message can quote the inquiry, the visitor's
    // email or an upstream body (same rule as functions/api/_middleware.ts).
    console.log(JSON.stringify({
      event: 'lead_unhandled_error',
      error: e instanceof Error ? e.name : 'unknown_error',
      ts: Date.now(),
    }));
    return jsonResponse(
      500,
      { ok: false, error: 'internal_error' },
      corsResponseHeaders(ctx.env, origin),
    );
  }
};

export const onRequestPost = handlePost;

const leadPost: PagesFunction<Env> = async ({ request, env }) => {
  const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
  const origin = request.headers.get('Origin');
  const contentType = request.headers.get('Content-Type') || '';

  // Every response off this handler carries Vary: Origin, and an allowlisted
  // cross-origin caller also gets a matching Access-Control-Allow-Origin — the
  // preflight now grants it, so hiding the result from it afterwards would be
  // the same mismatch in the other direction. No credentials are ever allowed.
  const cors = corsResponseHeaders(env, origin);
  const reply = (status: number, body: unknown, extraHeaders: Record<string, string> = {}) =>
    jsonResponse(status, body, { ...cors, ...extraHeaders });

  if (!originAllowed(env, origin)) {
    return reply(403, { ok: false, error: 'origin_not_allowed' });
  }

  const ct = contentType.toLowerCase();
  const isJson = ct.includes('application/json');
  const isForm = ct.includes('application/x-www-form-urlencoded') || ct.includes('multipart/form-data');
  if (!isJson && !isForm) {
    return reply(415, { ok: false, error: 'unsupported_media_type' });
  }

  // Success funnel. A fetch caller gets the JSON it parses; a native form POST
  // gets a 303 to the thank-you page so the visitor never sees raw JSON.
  // `intent` is looked up in the allowlist above, which only ever yields a
  // hard-coded same-site constant, so passing an unvalidated value here cannot
  // influence the Location header beyond picking one of our own receipts.
  const succeed = (intent?: string) =>
    isForm ? redirectResponse(successPathFor(intent), cors) : reply(200, { ok: true });

  // A native form renders the reply, so its request errors get a page too.
  const bodyLimit = isForm ? LIMITS.formBodyBytes : LIMITS.bodyBytes;
  const tooLarge = () => isForm ? inquiryRequestProblem(413, cors)
    : reply(413, { ok: false, error: 'payload_too_large', limit: bodyLimit });
  const unreadable = (error: string) => isForm ? inquiryRequestProblem(400, cors) : reply(400, { ok: false, error });

  const contentLengthRaw = request.headers.get('Content-Length');
  const contentLength = contentLengthRaw ? Number(contentLengthRaw) : NaN;
  if (Number.isFinite(contentLength) && contentLength > bodyLimit) return tooLarge();

  const rate = checkRate(rateKey('lead', ip), RATE_MAX, RATE_WINDOW_S);
  // A native form renders this response, so its 429 waits until the (capped)
  // body is parsed and can be handed back. It still returns before the
  // honeypot, validation and every outbound send below.
  if (!rate.ok && !isForm) {
    return reply(
      429,
      { ok: false, error: 'rate_limited', retryAfter: rate.retryAfter },
      { 'Retry-After': String(rate.retryAfter) },
    );
  }

  const bodyRead = await readBodyText(request, bodyLimit);
  if (!bodyRead.ok) return bodyRead.error === 'too_large' ? tooLarge() : unreadable('body_unreadable');
  const raw = bodyRead.text;

  let body: Lead;
  let nativeSubmissionId: string | null = null;
  let duplicateSubmissionId = false;
  let nativeSubmittedAt: string | null = null;
  if (isJson) {
    let parsed: unknown;
    try {
      parsed = raw ? JSON.parse(raw) : {};
    } catch {
      return reply(400, { ok: false, error: 'invalid_json' });
    }
    // `null`, `[]`, `"x"` and `1` are all VALID JSON, so they sail past the
    // catch above — and `null` then threw on the first property read below,
    // taking the whole handler down. An unhandled throw here is answered by
    // Cloudflare's own error page, which carries none of the security headers
    // this route sets and is not a funnel we control. Reject non-objects as the
    // 400 they always were. (Codex review 2026-08-12; reproduced with
    // `-d 'null' -H 'Content-Type: application/json'` before fixing.)
    if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return reply(400, { ok: false, error: 'invalid_json' });
    }
    body = parsed as Lead;
  } else {
    // Both native form encodings use the same field mapping. Parse multipart
    // only after the byte cap, retaining the original boundary's case/quotes.
    let params: URLSearchParams;
    if (ct.includes('multipart/form-data')) {
      try {
        const fields = await new Response(raw, {
          headers: { 'Content-Type': contentType },
        }).formData();
        params = new URLSearchParams();
        for (const [name, value] of fields) {
          // Intake accepts text fields, not attachments or File coercions.
          if (typeof value !== 'string') return unreadable('invalid_form');
          params.append(name, value);
        }
      } catch {
        return unreadable('invalid_form');
      }
    } else {
      params = new URLSearchParams(raw);
    }
    // Duplicate/empty references are invalid, never permission to generate a new
    // identity. The UUID identifies a public submission; it is not authorization.
    if (params.has('submissionId')) {
      if (params.getAll('submissionId').length !== 1) duplicateSubmissionId = true;
      else nativeSubmissionId = params.get('submissionId');
    }
    nativeSubmittedAt = params.get('submittedAt');
    // Match the roadmap's JS submit handler when the browser posts natively.
    // Only that exact intent may fold its optional topics into the intake note.
    const roadmapTopics = params.get('intent')?.trim() === 'book:roadmap-subscribe'
      ? params.get('topics')?.trim() : undefined;
    body = {
      name: params.get('name') || undefined,
      email: params.get('email') || undefined,
      businessType: params.get('businessType') || undefined,
      currentUrl: params.get('currentUrl') || undefined,
      frustration: roadmapTopics ? `Roadmap subscriber wants: ${roadmapTopics}` : params.get('frustration') || undefined,
      preferredStart: params.get('preferredStart') || undefined,
      source: params.get('source') || undefined,
      referredBy: params.get('referredBy') || undefined,
      company_website: params.get('company_website') || undefined,
      intent: params.get('intent') || undefined,
      utm_source: params.get('utm_source') || undefined,
      utm_medium: params.get('utm_medium') || undefined,
      utm_campaign: params.get('utm_campaign') || undefined,
      utm_content: params.get('utm_content') || undefined,
      utm_term: params.get('utm_term') || undefined,
    };
  }

  // Only a form can carry a hidden reference; its page keeps the typed text
  // and drops the bad reference (inquiryFormProblem keeps one only on 429).
  const badSubmissionId = () => isForm
    ? inquiryFormProblem(400, body, cors, { errors: [{ field: 'submissionId', code: 'invalid',
      message: 'The retry reference on this page was not valid, so nothing was sent. If you already sent this inquiry, it may be saved.' }] })
    : reply(400, { ok: false, error: 'invalid_submission_id' });
  if (duplicateSubmissionId) return badSubmissionId();

  const submittedAt = firstSubmittedAt(nativeSubmittedAt, Date.now());
  if (!rate.ok) {
    return inquiryFormProblem(429, body, cors, { retryAfter: rate.retryAfter, submissionId: nativeSubmissionId, submittedAt });
  }

  // Honeypot: bots gleefully fill the hidden field. Silent 200 so they
  // don't know they were caught.
  if (body.company_website) {
    return succeed(typeof body.intent === 'string' ? body.intent : undefined);
  }

  const result = validateLead(body);
  if (!result.ok) {
    if (isForm) return inquiryFormProblem(400, body, cors, { errors: result.errors });
    return reply(400, { ok: false, error: 'validation', errors: result.errors });
  }
  const lead = result.lead;

  // The inbox atomically stores the complete record and requested notification jobs.
  // Native forms confirm before the first inbox request, keeping a hidden UUID
  // for deliberate retries of the same POST. No JavaScript or new store needed.
  if (env.COCKPIT_LEAD_INBOX_URL !== undefined) {
    const headerId = request.headers.get('Idempotency-Key');
    if (headerId !== null && nativeSubmissionId !== null && headerId.toLowerCase() !== nativeSubmissionId.toLowerCase()) {
      return badSubmissionId();
    }
    const suppliedId = headerId ?? nativeSubmissionId;
    if (suppliedId !== null && !SUBMISSION_ID.test(suppliedId)) {
      return badSubmissionId();
    }
    if (suppliedId === null) {
      if (isForm) return inquiryConfirmation(lead, crypto.randomUUID(), 'confirm', cors);
      return reply(428, { ok: false, error: 'submission_id_required' });
    }
    const submissionId = suppliedId.toLowerCase();
    const inboxResult = await storeInCockpit(env, submissionId, lead);
    if (!inboxResult.ok) {
      console.log(JSON.stringify({ event: 'lead_inbox_unconfirmed', error: inboxResult.error, ts: Date.now() }));
      if (isForm) return inquiryConfirmation(lead, submissionId, inboxResult.error === 'conflict' ? 'conflict' : 'uncertain', cors);
      return reply(inboxResult.error === 'conflict' ? 409 : 503, {
        ok: false, error: inboxResult.error === 'conflict' ? 'submission_conflict' : 'delivery_unavailable',
      });
    }
    // Success means durable receipt, not delivered email. Only the inbox worker
    // owns notification attempts, including retries and uncertain/failed jobs.
    console.log(JSON.stringify({ event: 'lead_inbox_received', replayed: inboxResult.replayed, receiptId: inboxResult.receiptId, ts: Date.now() }));
    return succeed(lead.intent);
  }

  const to = env.LEAD_TO || 'murillomartinezmichael@gmail.com';

  // Submission identity for the Resend keys: the JS caller's Idempotency-Key
  // header or the retry page's hidden submissionId. A first native POST has
  // neither, so mint one and hand it to the retry page below.
  const offeredId = request.headers.get('Idempotency-Key') ?? nativeSubmissionId;
  const deliveryId = offeredId !== null && SUBMISSION_ID.test(offeredId) ? offeredId.toLowerCase() : crypto.randomUUID();

  // Attribution block — CONVERSION_STANDARDS.md § 4. TikTok/IG bio-link
  // UTMs + intent travel with the lead POST via Intake.astro hidden inputs
  // populated by applyUrlPrefill(). Rendered only when any attribution
  // field is set so a direct visit doesn't render an empty block.
  const utmRows = UTM_FIELDS
    .map((k) => [k, lead[k]] as const)
    .filter(([, v]) => Boolean(v))
    .map(([k, v]) => `<p style="margin:2px 0;"><b>${esc(k)}:</b> ${esc(v as string)}</p>`)
    .join('');
  // Referral row sits at the TOP of the attribution block: a named referrer
  // outranks every UTM as a reason to reply fast, and it's the row Michael
  // reads to know who gets paid.
  const referralRow = lead.referredBy
    ? `<p style="margin:2px 0;font-size:14px;"><b>${esc(REFERRAL_FIELD_LABEL)}:</b> ${esc(lead.referredBy)}</p>`
    : '';
  const attributionHtml = (lead.intent || utmRows || referralRow)
    ? `
    <div style="margin:16px 0;padding:10px 14px;background:#f4f4f0;border-left:3px solid #9AA;font-size:13px;">
      <p style="margin:0 0 6px;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#888;">Attribution</p>
      ${referralRow}
      ${lead.intent ? `<p style="margin:2px 0;"><b>Intent:</b> ${esc(lead.intent)}</p>` : ''}
      ${utmRows}
    </div>
  `
    : '';

  const adminHtml = `
    <h2 style="font-family:Georgia,serif;">New M3MM intake — ${esc(lead.source)}</h2>
    <p><b>Name:</b> ${esc(lead.name)}</p>
    <p><b>Email:</b> <a href="mailto:${esc(lead.email)}">${esc(lead.email)}</a></p>
    <p><b>Business:</b> ${esc(lead.businessType)}</p>
    <p><b>Current URL:</b> ${lead.currentUrl ? `<a href="${esc(lead.currentUrl)}">${esc(lead.currentUrl)}</a>` : '&mdash;'}</p>
    <p><b>Frustration:</b></p>
    <blockquote style="border-left:3px solid #FF3B5C;margin:0;padding:8px 14px;color:#333;">${esc(lead.frustration)}</blockquote>
    ${lead.preferredStart ? `<p><b>Preferred start:</b> ${esc(lead.preferredStart)}</p>` : ''}
    ${attributionHtml}
    <p style="color:#888;font-size:12px;">Source: ${esc(lead.source)}</p>
  `;
  // No IP or clock value in a Resend body: it is keyed by resendKey, and Resend
  // answers 409 invalid_idempotent_request when a retry (e.g. from another IP)
  // reuses the key with a changed body. The IP stays in the log line below.

  // Deadline stamp — same 24h SLA the intake promises, made concrete.
  // Uses UTC so it renders identically regardless of the visitor's TZ; the
  // "before {date}" phrasing avoids any implication of a specific hour.
  // Counted from the first submission (see firstSubmittedAt) so a retry
  // repeats the same reply body under the same Resend key.
  const deadlineDate = new Date(submittedAt + 24 * 60 * 60 * 1000);
  const deadlineStr = deadlineDate.toUTCString().replace(/^[A-Z][a-z]{2}, /, '');
  const isProjectIntake = lead.intent === 'checkout:basic-deposit';
  const isRoadmapRequest = lead.intent === 'book:roadmap-subscribe';
  const replyIntro = isProjectIntake
    ? `I have your project intake. I'll review the scope and your preferred timing, then confirm the build week before work begins.`
    : `I'll actually look at your site and reply with a 5-minute recorded video teardown &mdash; what's working, what's costing you customers, and whether it needs a rebuild or just a fix. If it turns out you don't need me, I'll tell you that too.`;
  const replySubject = isRoadmapRequest
    ? 'Your M3MM roadmap request is in'
    : isProjectIntake ? 'Your M3MM project intake is in' : 'Got your review request — M3MM';

  // Referral CTA in the closing block — every reply turns the lead into a
  // potential referrer. Terms come from one config (functions/_lib/referral.ts)
  // so the email can't promise something the site doesn't.
  const referral = referralOffer();
  // Personal share link — the referrer's name is already in the URL, so the
  // person they send never has to know it and the credit can't be lost.
  const referralLink = referralShareUrl(lead.name);

  // Match /roadmap/thanks: acknowledging a follow request does not promise a
  // teardown, reply deadline or update cadence. Those are separate services.
  const replyHtml = isRoadmapRequest ? `
    <div style="font-family:Georgia,serif;max-width:560px;color:#111;line-height:1.55;">
      <h2 style="margin:0 0 14px;font-size:22px;">Got it, ${esc(lead.name)}.</h2>
      <p style="margin:0 0 14px;">Your roadmap update request was received by M3MM.</p>
      <p style="margin:0 0 20px;font-size:14px;color:#555;">
        See current releases and previews on the
        <a href="https://m3mm.net/roadmap" style="color:#FF3B5C;">public roadmap</a>.
      </p>
      <p style="margin:24px 0 0;">&mdash; Michael<br/><span style="color:#888;font-size:13px;">M3MM &middot; Atlanta, GA &middot; m3mm.net</span></p>
    </div>
  ` : `
    <div style="font-family:Georgia,serif;max-width:560px;color:#111;line-height:1.55;">
      <h2 style="margin:0 0 14px;font-size:22px;">Got it, ${esc(lead.name)}.</h2>
      <p style="margin:0 0 14px;">${replyIntro}</p>
      <p style="margin:0 0 20px;font-size:14px;color:#555;">
        <b style="color:#111;">Deadline:</b> you'll hear back from me before ${esc(deadlineStr)}.
      </p>

      <div style="margin:22px 0;padding:14px 16px;background:#faf7f0;border-left:3px solid #FF3B5C;">
        <p style="margin:0 0 6px;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#888;">Recent client outcomes</p>
        <p style="margin:0 0 4px;font-size:14px;"><b>Aries Outdoor Living</b> &mdash; deployed and sold at handoff; first quote request 3 days later. Its official M3MM launch is next.</p>
        <p style="margin:0;font-size:14px;"><b>Big 7 Construction</b> &mdash; test deployment complete; official launch waits on real jobsite photography.</p>
      </div>

      <p style="margin:18px 0 6px;font-size:13px;color:#555;">
        ${isProjectIntake
          ? 'Keep your Stripe receipt for your records. The $100 down payment is non-refundable; all other payments are refundable before launch.'
          : 'Want to browse while you wait? <a href="https://siteguide-production.up.railway.app/demos?utm_source=m3mm&utm_medium=email&utm_campaign=downshift&utm_content=intake-reply" style="color:#FF3B5C;">See the 12 SiteGuide starter templates</a>.'}
      </p>

      <div style="margin:20px 0 0;padding-top:14px;border-top:1px solid #e8e4dc;font-size:13px;color:#555;">
        <b style="color:#111;">${esc(referral.headline)}</b><br/>
        ${esc(referral.body)}<br/>
        <a href="${esc(referralLink)}" style="color:#FF3B5C;">Your share link: ${esc(referralLink)}</a>
      </div>

      <p style="margin:24px 0 0;">&mdash; Michael<br/><span style="color:#888;font-size:13px;">M3MM &middot; Atlanta, GA &middot; m3mm.net</span></p>
    </div>
  `;

  const adminKey = resendKey('admin', lead, deliveryId);
  const replyKey = resendKey('reply', lead, deliveryId);
  const adminResult = await sendEmail(env, to, `M3MM intake · ${lead.name} (${lead.businessType})`, adminHtml, lead.email, adminKey);
  // A receipt must follow operator-channel acceptance. Preserve the normal
  // email order; if admin delivery fails, wait for a fallback before replying.
  let replyResult = adminResult.ok
    ? await sendEmail(env, lead.email, replySubject, replyHtml, undefined, replyKey)
    : { ok: false, skipped: true as const };

  // Fleet bond — forward to CockpitCloud kanban if configured. Env-gated,
  // an individual failure does not reject an otherwise accepted lead.
  // Idempotency key is deterministic on
  // stable lead fields so any Cloudflare double-invocation dedupes at the
  // CockpitCloud side.
  const cockpitId = leadIdempotencyKey(lead);
  const cockpitResult = await sendToCockpit(env, cockpitId, lead, ip);
  const n8nResult = await sendToN8n(env, cockpitId, lead, ip);
  const operatorAccepted = adminResult.ok || cockpitResult.ok || n8nResult.ok;
  if (!adminResult.ok && operatorAccepted) {
    replyResult = await sendEmail(env, lead.email, replySubject, replyHtml, undefined, replyKey);
  }

  console.log(JSON.stringify({
    event: operatorAccepted ? 'lead_received' : 'lead_delivery_failed',
    source: lead.source,
    business: lead.businessType,
    hasUrl: Boolean(lead.currentUrl),
    frustrationLength: lead.frustration.length,
    referredBy: lead.referredBy || undefined,
    intent: lead.intent || undefined,
    utm_source: lead.utm_source || undefined,
    utm_medium: lead.utm_medium || undefined,
    utm_campaign: lead.utm_campaign || undefined,
    utm_content: lead.utm_content || undefined,
    utm_term: lead.utm_term || undefined,
    resend: { admin: adminResult, reply: replyResult },
    cockpit: cockpitResult,
    n8n: n8nResult,
    cockpitId,
    ip,
    ts: Date.now(),
  }));

  if (!operatorAccepted) {
    // A native form POST renders this response to the visitor: raw JSON was a
    // dead end that also dropped what they typed. Same retry page as the inbox
    // path. A sink that answered non-2xx may still have kept it ("may already
    // be saved"). The page carries deliveryId so the retry reuses the same
    // Resend idempotency keys.
    if (isForm) return inquiryConfirmation(lead, deliveryId, 'uncertain', cors, submittedAt);
    return reply(503, { ok: false, error: 'delivery_unavailable' });
  }
  return succeed(lead.intent);
};

// Catch-all for every method except POST (Pages routes POST to onRequestPost).
// Needs `env` as well as `request`: the preflight decision reads ALLOWED_ORIGINS.
export const onRequest: PagesFunction<Env> = async ({ request, env }) => {
  if (request.method === 'OPTIONS') {
    // `secureResponse` (not `withSecurityHeaders`) because the CORS module owns
    // the preflight's construction — the grant/deny decision stays entirely in
    // cors.ts and this only layers headers on top of whatever it returned.
    return secureResponse(preflightResponse(env, request, { inquiryRetry: true }));
  }
  return new Response('Method Not Allowed', {
    status: 405,
    headers: withSecurityHeaders({ Allow: 'POST', 'Cache-Control': 'no-store' }),
  });
};
