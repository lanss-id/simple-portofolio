import assert from 'node:assert/strict'
import test from 'node:test'
import { clientIdentity, isAllowedOrigin, readInquiryRequest } from './request.ts'
import { validateInquiry } from './validation.ts'

function request(body, headers = {}) {
  return new Request('https://www.lanss.my.id/api/inquiries', {
    method: 'POST', body,
    headers: { origin: 'https://www.lanss.my.id', 'content-type': 'application/json', ...headers },
  })
}

test('only accepts the site or a verified Vercel deployment origin', () => {
  assert.equal(isAllowedOrigin(request('{}'), { NODE_ENV: 'production' }), true)
  assert.equal(isAllowedOrigin(request('{}', { origin: 'https://evil.example' }), { NODE_ENV: 'production' }), false)
  assert.equal(isAllowedOrigin(request('{}', { origin: 'null' }), { NODE_ENV: 'production' }), false)
  assert.equal(isAllowedOrigin(request('{}', { 'sec-fetch-site': 'cross-site' }), { NODE_ENV: 'production' }), false)
  assert.equal(isAllowedOrigin(request('{}', { origin: 'https://preview.vercel.app' }), { VERCEL_URL: 'preview.vercel.app' }), false)
  assert.equal(isAllowedOrigin(request('{}', { origin: 'https://preview.vercel.app' }), { VERCEL: '1', VERCEL_URL: 'preview.vercel.app' }), true)
})

test('local development accepts loopback aliases only on the same protocol and port', () => {
  const local = new Request('http://localhost:3000/api/inquiries', { headers: { origin: 'http://localhost:3000' } })
  assert.equal(isAllowedOrigin(local, { NODE_ENV: 'development' }), true)
  assert.equal(isAllowedOrigin(local, { NODE_ENV: 'production' }), false)

  for (const origin of ['http://127.0.0.1:4395', 'http://[::1]:4395']) {
    const normalized = new Request('http://localhost:4395/api/inquiries', { headers: { origin } })
    assert.equal(isAllowedOrigin(normalized, { NODE_ENV: 'development' }), true)
    assert.equal(isAllowedOrigin(normalized, { NODE_ENV: 'production' }), false)
  }
  for (const origin of ['http://127.0.0.1:4396', 'https://127.0.0.1:4395', 'http://localhost.evil.example:4395', 'http://127.0.0.1:4395/path']) {
    const normalized = new Request('http://localhost:4395/api/inquiries', { headers: { origin } })
    assert.equal(isAllowedOrigin(normalized, { NODE_ENV: 'development' }), false)
  }
  assert.equal(isAllowedOrigin(request('{}', { origin: 'http://127.0.0.1:4395' }), { NODE_ENV: 'development' }), false)
})

test('never trusts arbitrary forwarded IP headers', () => {
  const headers = new Headers({ 'x-forwarded-for': '1.2.3.4', 'x-real-ip': '1.2.3.4', 'x-vercel-forwarded-for': '5.6.7.8' })
  assert.equal(clientIdentity(headers, {}), 'unidentified-client')
  assert.equal(clientIdentity(headers, { VERCEL: '1' }), '5.6.7.8')
  headers.set('x-vercel-forwarded-for', '5.6.7.8, 1.2.3.4')
  assert.equal(clientIdentity(headers, { VERCEL: '1' }), 'unidentified-client')
})

test('parses JSON and ordinary form submissions', async () => {
  assert.deepEqual(await readInquiryRequest(request('{"name":"Test"}')), { name: 'Test' })
  const result = await readInquiryRequest(request('name=Test&consent=on&source=referral', { 'content-type': 'application/x-www-form-urlencoded' }))
  assert.equal(result.name, 'Test')
  assert.equal(result.consent, true)
  assert.equal(result.attribution.source, 'referral')
})

test('rejects malformed JSON, unsupported media and ambiguous form keys', async () => {
  await assert.rejects(readInquiryRequest(request('{')), { code: 'invalid_body' })
  await assert.rejects(readInquiryRequest(request('{}', { 'content-type': 'text/plain' })), { code: 'unsupported_media_type' })
  await assert.rejects(readInquiryRequest(request('name=One&name=Two', { 'content-type': 'application/x-www-form-urlencoded' })), { code: 'invalid_body' })
})

test('enforces the body limit with no Content-Length header', async () => {
  await assert.rejects(readInquiryRequest(request(JSON.stringify({ problem: 'x'.repeat(65_536) }))), { code: 'body_too_large' })
  await assert.rejects(readInquiryRequest(request('{}', { 'content-length': '65537' })), { code: 'body_too_large' })
})

test('accepts a valid maximum-length Unicode inquiry within the byte limit', async () => {
  const payload = {
    submissionId: '7f9949d1-3922-4196-a9d3-5fe28c676b32', locale: 'id',
    name: '界'.repeat(120), email: 'a'.repeat(242) + '@example.com', company: '界'.repeat(160),
    problem: '界'.repeat(5000), service: 'business-systems',
    budget: '界'.repeat(100), timeline: '界'.repeat(100), consent: true,
    attribution: {
      source: '界'.repeat(200), medium: '界'.repeat(200), campaign: '界'.repeat(200),
      landingPage: '界'.repeat(1000), referrer: '界'.repeat(1000),
    },
  }
  const body = JSON.stringify(payload)
  assert.ok(Buffer.byteLength(body) > 16_384)
  assert.equal(validateInquiry(await readInquiryRequest(request(body))).kind, 'valid')
})
