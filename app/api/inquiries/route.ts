import { randomUUID } from 'node:crypto'
import { NextResponse } from 'next/server'
import { clientIdentity, InquiryRequestError, isAllowedOrigin, readInquiryRequest } from '@/lib/leads/request'
import { inquiryStorageConfigured, saveInquiry } from '@/lib/leads/store'
import { emailDeliveryConfigured, emailRateLimited, sendInquiryEmail } from '@/lib/leads/notify'
import { validateInquiry } from '@/lib/leads/validation'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

function respond(body: object, status: number, headers: Record<string, string> = {}) {
  return NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store', ...headers } })
}

export async function POST(request: Request) {
  if (!isAllowedOrigin(request)) return respond({ ok: false, error: 'origin_not_allowed' }, 403)

  let input: unknown
  try {
    input = await readInquiryRequest(request)
  } catch (error) {
    if (error instanceof InquiryRequestError) {
      const status =
        error.code === 'body_too_large' ? 413 : error.code === 'unsupported_media_type' ? 415 : 400
      return respond({ ok: false, error: error.code }, status)
    }
    return respond({ ok: false, error: 'invalid_body' }, 400)
  }

  const validation = validateInquiry(input)
  if (validation.kind === 'spam') return respond({ ok: false, error: 'invalid_submission' }, 422)
  if (validation.kind === 'invalid') {
    return respond({ ok: false, error: 'validation_failed', fieldErrors: validation.fieldErrors }, 422)
  }

  const storage = inquiryStorageConfigured()
  const email = emailDeliveryConfigured()
  if (!storage && !email) return respond({ ok: false, error: 'inquiry_unavailable' }, 503)
  const identity = clientIdentity(request.headers)

  // Email-only mode: the email is the delivery, so it must succeed before we tell the visitor it worked.
  if (!storage) {
    if (emailRateLimited(identity)) return respond({ ok: false, error: 'too_many_inquiries' }, 429, { 'Retry-After': '600' })
    try {
      const sent = await sendInquiryEmail(validation.inquiry)
      if (sent.kind === 'sent') return respond({ ok: true, id: validation.inquiry.submissionId }, 200)
      console.error('[inquiries] Email delivery failed', { status: sent.status })
    } catch {
      console.error('[inquiries] Email delivery threw')
    }
    return respond({ ok: false, error: 'inquiry_unavailable' }, 503)
  }

  try {
    const result = await saveInquiry({ inquiry: validation.inquiry, identity })
    switch (result.kind) {
      case 'saved': {
        if (email) {
          // Stored copy is the source of truth; an email failure must not lose or fail the inquiry.
          try {
            const sent = await sendInquiryEmail(validation.inquiry)
            if (sent.kind === 'failed') console.error('[inquiries] Notification failed', { status: sent.status })
          } catch {
            console.error('[inquiries] Notification threw')
          }
        }
        return respond({ ok: true, id: result.id }, 200)
      }
      case 'conflict':
        return respond({ ok: false, error: 'submission_conflict' }, 409)
      case 'rate_limited':
        return respond({ ok: false, error: 'too_many_inquiries' }, 429, { 'Retry-After': '600' })
      default: {
        const exhaustive: never = result
        throw new Error(`Unexpected inquiry result: ${exhaustive}`)
      }
    }
  } catch {
    console.error('[inquiries] Storage failed', { requestId: randomUUID() })
    return respond({ ok: false, error: 'inquiry_unavailable' }, 503)
  }
}
