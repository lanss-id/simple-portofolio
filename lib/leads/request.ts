import { isIP } from 'node:net'

const MAX_BODY_BYTES = 65_536

export class InquiryRequestError extends Error {
  readonly code: 'body_too_large' | 'invalid_body' | 'unsupported_media_type'

  constructor(code: 'body_too_large' | 'invalid_body' | 'unsupported_media_type') {
    super(code)
    this.code = code
  }
}

export function isAllowedOrigin(request: Request, environment: NodeJS.ProcessEnv = process.env): boolean {
  const origin = request.headers.get('origin')
  if (!origin || request.headers.get('sec-fetch-site') === 'cross-site') return false

  const allowed = new Set(['https://www.lanss.my.id', 'https://lanss.my.id'])
  if (environment.VERCEL === '1' && environment.VERCEL_URL) {
    allowed.add(`https://${environment.VERCEL_URL}`)
  }

  if (environment.NODE_ENV !== 'production') {
    const requestUrl = new URL(request.url)
    try {
      const originUrl = new URL(origin)
      const isLoopback = (hostname: string) =>
        hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '[::1]'
      if (
        isLoopback(requestUrl.hostname) &&
        isLoopback(originUrl.hostname) &&
        requestUrl.protocol === originUrl.protocol &&
        requestUrl.port === originUrl.port &&
        originUrl.origin === origin
      ) {
        allowed.add(origin)
      }
    } catch {
      return false
    }
  }

  return allowed.has(origin)
}

export function clientIdentity(headers: Headers, environment: NodeJS.ProcessEnv = process.env): string {
  if (environment.VERCEL === '1') {
    const forwarded = headers.get('x-vercel-forwarded-for')?.trim()
    if (forwarded && isIP(forwarded)) return forwarded
  }

  return 'unidentified-client'
}

export async function readInquiryRequest(request: Request): Promise<unknown> {
  const contentType = request.headers.get('content-type')?.split(';')[0].trim()
  if (contentType !== 'application/json' && contentType !== 'application/x-www-form-urlencoded') {
    throw new InquiryRequestError('unsupported_media_type')
  }

  const declaredLength = Number(request.headers.get('content-length'))
  if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES)
    throw new InquiryRequestError('body_too_large')
  if (!request.body) throw new InquiryRequestError('invalid_body')

  const reader = request.body.getReader()
  const chunks: Uint8Array[] = []
  let totalBytes = 0
  try {
    for (;;) {
      const { done, value } = await reader.read()
      if (done) break
      totalBytes += value.byteLength
      if (totalBytes > MAX_BODY_BYTES) {
        await reader.cancel()
        throw new InquiryRequestError('body_too_large')
      }
      chunks.push(value)
    }
  } finally {
    reader.releaseLock()
  }

  const body = Buffer.concat(chunks).toString('utf8')
  if (contentType === 'application/json') {
    try {
      return JSON.parse(body)
    } catch {
      throw new InquiryRequestError('invalid_body')
    }
  }

  const form = new URLSearchParams(body)
  if ([...form.keys()].some((key) => form.getAll(key).length !== 1))
    throw new InquiryRequestError('invalid_body')
  return {
    ...Object.fromEntries(form),
    consent: form.get('consent') === 'true' || form.get('consent') === 'on',
    attribution: {
      source: form.get('source'),
      medium: form.get('medium'),
      campaign: form.get('campaign'),
      landingPage: form.get('landingPage'),
      referrer: form.get('referrer'),
    },
  }
}
