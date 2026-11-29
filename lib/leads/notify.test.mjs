import assert from 'node:assert/strict'
import test from 'node:test'
import { buildInquiryEmail, emailDeliveryConfigured, emailRateLimited, sendInquiryEmail } from './notify.ts'

const inquiry = {
  submissionId: '11111111-1111-4111-8111-111111111111', locale: 'en', name: 'Test Person', email: 'test@example.com',
  company: '', problem: 'Need a thing built for my business.', service: 'not-sure', budget: '', timeline: '', consent: true,
  attribution: { source: '', medium: '', campaign: '', landingPage: '/en/consultation', referrer: '' },
}

test('email goes to the owner inbox with the visitor as reply-to', () => {
  const mail = buildInquiryEmail(inquiry, {})
  assert.deepEqual(mail.to, ['maulanakayyis354@gmail.com'])
  assert.equal(mail.reply_to, 'test@example.com')
  assert.match(mail.text, /Need a thing built/)
})
test('not configured without a key', () => assert.equal(emailDeliveryConfigured({}), false))
test('sends once with idempotency key and bearer auth', async () => {
  let seen
  const fake = async (url, init) => { seen = { url, init }; return new Response(JSON.stringify({ id: 'abc' }), { status: 200 }) }
  const result = await sendInquiryEmail(inquiry, { RESEND_API_KEY: 'k' }, fake)
  assert.deepEqual(result, { kind: 'sent', id: 'abc' })
  assert.equal(seen.url, 'https://api.resend.com/emails')
  assert.equal(seen.init.headers['Idempotency-Key'], 'inquiry-' + inquiry.submissionId)
  assert.equal(seen.init.headers.Authorization, 'Bearer k')
})
test('reports failure status', async () => {
  const fake = async () => new Response('{}', { status: 403 })
  assert.deepEqual(await sendInquiryEmail(inquiry, { RESEND_API_KEY: 'k' }, fake), { kind: 'failed', status: 403 })
})
test('rate limit blocks the sixth try in ten minutes', () => {
  const now = Date.now()
  for (let i = 0; i < 5; i++) assert.equal(emailRateLimited('ip-x', now), false)
  assert.equal(emailRateLimited('ip-x', now), true)
})
