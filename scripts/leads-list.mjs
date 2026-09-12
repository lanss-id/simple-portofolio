import postgres from 'postgres'

const usage = 'Usage: node --env-file=.env.local scripts/leads-list.mjs [--limit 20] [--id UUID]'
const args = process.argv.slice(2)
let limit = 20
let id

for (let index = 0; index < args.length; index += 2) {
  const flag = args[index]
  const value = args[index + 1]
  if (flag === '--limit' && value && /^\d+$/.test(value) && Number(value) >= 1 && Number(value) <= 100) {
    limit = Number(value)
  } else if (flag === '--id' && value && /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value)) {
    id = value
  } else {
    console.error(usage)
    process.exit(1)
  }
}

if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL is required. Load the private environment file before running this command.')
  process.exit(1)
}

const sql = postgres(process.env.DATABASE_URL, { max: 1, connect_timeout: 5, connection: { statement_timeout: 10_000 } })
try {
  const inquiries = await sql`
    SELECT id, created_at, locale, name, email, company, problem, service, budget, timeline,
      source, medium, campaign, landing_page, referrer, consent_at
    FROM inquiries
    ${id ? sql`WHERE id = ${id}` : sql``}
    ORDER BY created_at DESC
    LIMIT ${limit}
  `
  console.log(JSON.stringify(inquiries, null, 2))
} catch {
  console.error('Could not read inquiries. Check database connectivity and apply migrations/001_inquiries.sql.')
  process.exitCode = 1
} finally {
  await sql.end({ timeout: 2 })
}
