import type { Inquiry } from './validation'

// Email delivery of an inquiry through the Resend HTTP API (no SDK, no dependency).
// Server-side only. RESEND_API_KEY must never be exposed to the browser.
//   RESEND_API_KEY     required to enable email delivery
//   INQUIRY_TO_EMAIL   recipient, defaults to the site owner's inbox
//   INQUIRY_FROM_EMAIL sender, defaults to Resend's shared test sender (which can only deliver to the Resend account owner's own address)
const DEFAULT_TO = 'maulanakayyis354@gmail.com'
const DEFAULT_FROM = 'Lanss site <onboarding@resend.dev>'

export function emailDeliveryConfigured(environment: NodeJS.ProcessEnv = process.env): boolean {
  return Boolean(environment.RESEND_API_KEY)
}

export function buildInquiryEmail(inquiry: Inquiry, environment: NodeJS.ProcessEnv = process.env) {
  const line = (label: string, value: string) => (value ? `${label}: ${value}\n` : '')
  const text =
    `New inquiry from the Lanss website\n\n` +
    line('Name', inquiry.name) +
    line('Email', inquiry.email) +
    line('Company', inquiry.company) +
    line('Interest', inquiry.service) +
    line('Budget', inquiry.budget) +
    line('Timeline', inquiry.timeline) +
    line('Language', inquiry.locale) +
    `\nMessage:\n${inquiry.problem}\n\n` +
    line('Source', inquiry.attribution.source) +
    line('Landing page', inquiry.attribution.landingPage) +
    `Reference: ${inquiry.submissionId}\n`
  return {
    from: environment.INQUIRY_FROM_EMAIL || DEFAULT_FROM,
    to: [environment.INQUIRY_TO_EMAIL || DEFAULT_TO],
    reply_to: inquiry.email,
    subject: `Lanss inquiry from ${inquiry.name}`.slice(0, 120),
    text,
  }
}

export type NotifyResult = { kind: 'sent'; id: string } | { kind: 'failed'; status: number }

export async function sendInquiryEmail(
  inquiry: Inquiry,
  environment: NodeJS.ProcessEnv = process.env,
  fetchImpl: typeof fetch = fetch,
): Promise<NotifyResult> {
  const key = environment.RESEND_API_KEY
  if (!key) return { kind: 'failed', status: 0 }
  const response = await fetchImpl('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
      // The submission id makes a retry of the same form deliver once
      'Idempotency-Key': `inquiry-${inquiry.submissionId}`,
    },
    body: JSON.stringify(buildInquiryEmail(inquiry, environment)),
    signal: AbortSignal.timeout(8000),
  })
  if (!response.ok) return { kind: 'failed', status: response.status }
  const body = (await response.json().catch(() => ({}))) as { id?: string }
  return { kind: 'sent', id: body.id || '' }
}

// Best-effort per-instance limiter for the email-only path (the database limiter covers the stored path).
const recent = new Map<string, number[]>()
export function emailRateLimited(identity: string, now = Date.now()): boolean {
  const window = (recent.get(identity) || []).filter((t) => now - t < 10 * 60_000)
  if (window.length >= 5) {
    recent.set(identity, window)
    return true
  }
  window.push(now)
  recent.set(identity, window)
  if (recent.size > 500) for (const [k, v] of recent) if (v.every((t) => now - t >= 10 * 60_000)) recent.delete(k)
  return false
}
