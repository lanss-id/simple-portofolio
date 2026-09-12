import { createHmac } from 'node:crypto'
import postgres from 'postgres'
import type { Inquiry } from './validation'

let database: ReturnType<typeof postgres> | undefined

export type SaveInquiryResult =
  | { kind: 'saved'; id: string }
  | { kind: 'rate_limited' }
  | { kind: 'conflict' }

export function inquiryStorageConfigured(): boolean {
  return Boolean(
    process.env.DATABASE_URL &&
      process.env.INQUIRY_HASH_SECRET &&
      process.env.INQUIRY_HASH_SECRET.length >= 32,
  )
}

function getDatabase() {
  if (!process.env.DATABASE_URL) throw new Error('Inquiry storage is not configured')
  database ??= postgres(process.env.DATABASE_URL, {
    max: 3,
    idle_timeout: 20,
    connect_timeout: 5,
    prepare: false,
    connection: { statement_timeout: 10_000 },
  })
  return database
}

function digest(value: string, secret: string): string {
  return createHmac('sha256', secret).update(value).digest('hex')
}

export async function saveInquiry({
  inquiry,
  identity,
  sql = getDatabase(),
  secret = process.env.INQUIRY_HASH_SECRET,
}: {
  inquiry: Inquiry
  identity: string
  sql?: ReturnType<typeof postgres>
  secret?: string
}): Promise<SaveInquiryResult> {
  if (!secret || secret.length < 32) throw new Error('Inquiry hashing is not configured')
  const clientHash = digest(identity, secret)
  const contentHash = digest(JSON.stringify(inquiry), secret)

  return sql.begin(async (transaction) => {
    await transaction`SELECT pg_advisory_xact_lock(hashtextextended(${inquiry.submissionId}, 0))`
    const [existing] = await transaction<{ id: string; content_hash: string }[]>`
      SELECT id, content_hash FROM inquiries WHERE id = ${inquiry.submissionId}
    `
    if (existing) {
      if (existing.content_hash !== contentHash) return { kind: 'conflict' }
      return { kind: 'saved', id: existing.id }
    }

    await transaction`DELETE FROM inquiry_rate_limits WHERE window_started_at < now() - interval '1 day'`
    const reservations = await transaction`
      INSERT INTO inquiry_rate_limits (client_hash, window_started_at, attempts)
      VALUES (${clientHash}, now(), 1)
      ON CONFLICT (client_hash) DO UPDATE SET
        window_started_at = CASE
          WHEN inquiry_rate_limits.window_started_at <= now() - interval '10 minutes' THEN now()
          ELSE inquiry_rate_limits.window_started_at END,
        attempts = CASE
          WHEN inquiry_rate_limits.window_started_at <= now() - interval '10 minutes' THEN 1
          ELSE inquiry_rate_limits.attempts + 1 END
      WHERE inquiry_rate_limits.window_started_at <= now() - interval '10 minutes'
        OR inquiry_rate_limits.attempts < 5
      RETURNING client_hash
    `
    if (reservations.length === 0) return { kind: 'rate_limited' }

    await transaction`
      INSERT INTO inquiries (
        id, locale, name, email, company, problem, service, budget, timeline,
        source, medium, campaign, landing_page, referrer, content_hash, consent_at
      ) VALUES (
        ${inquiry.submissionId}, ${inquiry.locale}, ${inquiry.name}, ${inquiry.email},
        ${inquiry.company}, ${inquiry.problem}, ${inquiry.service}, ${inquiry.budget}, ${inquiry.timeline},
        ${inquiry.attribution.source}, ${inquiry.attribution.medium}, ${inquiry.attribution.campaign},
        ${inquiry.attribution.landingPage}, ${inquiry.attribution.referrer}, ${contentHash}, now()
      )
    `
    return { kind: 'saved', id: inquiry.submissionId }
  })
}
