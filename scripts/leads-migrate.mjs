import { readFile } from 'node:fs/promises'
import postgres from 'postgres'

if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL is required')
  process.exit(1)
}
const sql = postgres(process.env.DATABASE_URL, { max: 1, connect_timeout: 10, onnotice: () => {} })
try {
  const migration = await readFile(new URL('../migrations/001_inquiries.sql', import.meta.url), 'utf8')
  await sql.unsafe(migration)
  console.log('Inquiry schema is ready')
} catch {
  console.error('Migration failed, verify connectivity and database permissions')
  process.exitCode = 1
} finally {
  await sql.end({ timeout: 2 })
}
