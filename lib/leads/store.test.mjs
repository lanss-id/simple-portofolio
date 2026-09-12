import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import postgres from 'postgres'
import { saveInquiry } from './store.ts'
import { validateInquiry } from './validation.ts'

const databaseUrl = process.env.INQUIRY_TEST_DATABASE_URL

test('PostgreSQL inquiry persistence and concurrency', { skip: !databaseUrl }, async t => {
  const schema = `inquiry_test_${randomUUID().replaceAll('-', '')}`
  const admin = postgres(databaseUrl, { max: 1, onnotice: () => {} })
  const options = { max: 8, connection: { search_path: schema }, onnotice: () => {} }
  const sql = postgres(databaseUrl, options)
  const secondProcess = postgres(databaseUrl, options)
  const secret = 'test-only-hash-secret-with-at-least-32-characters'

  function inquiry(overrides = {}) {
    const result = validateInquiry({
      submissionId: randomUUID(), locale: 'id', name: 'Test Founder', email: 'test@example.com',
      company: 'Test Company', problem: 'Help connect our inventory workflow to our order system.',
      service: 'business-systems', consent: true,
      attribution: { source: 'test', medium: 'integration', campaign: 'launch', landingPage: '/id', referrer: 'https://example.com/' },
      ...overrides,
    })
    assert.equal(result.kind, 'valid')
    return result.inquiry
  }

  const save = (value, identity, connection = sql) => saveInquiry({ inquiry: value, identity, secret, sql: connection })

  try {
    await admin`CREATE SCHEMA ${admin(schema)}`
    const migration = await readFile(new URL('../../migrations/001_inquiries.sql', import.meta.url), 'utf8')
    const migrationConnection = await sql.reserve()
    try {
      await migrationConnection.unsafe(migration).simple()
      await migrationConnection.unsafe(migration).simple()
    } finally {
      migrationConnection.release()
    }

    await t.test('saves contact, consent and source data durably', async () => {
      const value = inquiry()
      assert.deepEqual(await save(value, 'durable-test'), { kind: 'saved', id: value.submissionId })
      const [row] = await secondProcess`SELECT * FROM inquiries WHERE id = ${value.submissionId}`
      assert.equal(row.name, value.name)
      assert.equal(row.problem, value.problem)
      assert.equal(row.locale, 'id')
      assert.equal(row.source, 'test')
      assert.equal(row.medium, 'integration')
      assert.equal(row.campaign, 'launch')
      assert.equal(row.landing_page, '/id')
      assert.ok(row.consent_at instanceof Date)
      assert.ok(row.created_at instanceof Date)
    })

    await t.test('concurrent retries across connections create exactly one inquiry and quota reservation', async () => {
      const value = inquiry()
      const results = await Promise.all(Array.from({ length: 10 }, (_, index) => save(value, 'retry-test', index % 2 ? sql : secondProcess)))
      assert.ok(results.every(result => result.kind === 'saved' && result.id === value.submissionId))
      const [{ count }] = await sql`SELECT count(*)::int AS count FROM inquiries WHERE id = ${value.submissionId}`
      assert.equal(count, 1)
      const [quota] = await sql`SELECT attempts FROM inquiry_rate_limits ORDER BY window_started_at DESC LIMIT 1`
      assert.equal(quota.attempts, 1)
    })

    await t.test('reusing an ID for different content returns a conflict without replacing the lead', async () => {
      const value = inquiry()
      await save(value, 'conflict-test')
      assert.deepEqual(await save({ ...value, name: 'Changed' }, 'conflict-test'), { kind: 'conflict' })
      const [row] = await sql`SELECT name FROM inquiries WHERE id = ${value.submissionId}`
      assert.equal(row.name, value.name)
    })

    await t.test('atomically allows five submissions, blocks excess and still acknowledges saved retries', async () => {
      const values = Array.from({ length: 8 }, () => inquiry())
      const results = await Promise.all(values.map((value, index) => save(value, 'quota-test', index % 2 ? sql : secondProcess)))
      assert.equal(results.filter(result => result.kind === 'saved').length, 5)
      assert.equal(results.filter(result => result.kind === 'rate_limited').length, 3)
      const savedIndex = results.findIndex(result => result.kind === 'saved')
      assert.deepEqual(await save(values[savedIndex], 'quota-test'), { kind: 'saved', id: values[savedIndex].submissionId })
      assert.equal((await save(inquiry(), 'another-client')).kind, 'saved')
      await sql`UPDATE inquiry_rate_limits SET window_started_at = now() - interval '11 minutes'`
      assert.equal((await save(inquiry(), 'quota-test')).kind, 'saved')
    })

    await t.test('failed inserts roll back their quota reservation', async () => {
      const value = inquiry()
      await assert.rejects(save({ ...value, name: '' }, 'rollback-test'))
      const results = await Promise.all(Array.from({ length: 5 }, () => save(inquiry(), 'rollback-test')))
      assert.ok(results.every(result => result.kind === 'saved'))
      const [{ count }] = await sql`SELECT count(*)::int AS count FROM inquiries WHERE id = ${value.submissionId}`
      assert.equal(count, 0)
    })
  } finally {
    await Promise.all([sql.end({ timeout: 2 }), secondProcess.end({ timeout: 2 })])
    await admin`DROP SCHEMA IF EXISTS ${admin(schema)} CASCADE`
    await admin.end({ timeout: 2 })
  }
})
