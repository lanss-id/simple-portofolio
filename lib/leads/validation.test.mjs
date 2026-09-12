import assert from 'node:assert/strict'
import test from 'node:test'
import { randomUUID } from 'node:crypto'
import { validateInquiry } from './validation.ts'

function validInput(overrides = {}) {
  return {
    submissionId: randomUUID(), locale: 'en', name: '  Test Founder  ',
    email: 'FOUNDER@EXAMPLE.COM', company: '', problem: 'We need to connect our order and inventory workflow.',
    service: 'business-systems', consent: true, website: '',
    ...overrides,
  }
}

test('accepts and normalizes a minimal inquiry in either locale', () => {
  for (const locale of ['en', 'id']) {
    const result = validateInquiry(validInput({ locale }))
    assert.equal(result.kind, 'valid')
    assert.equal(result.inquiry.name, 'Test Founder')
    assert.equal(result.inquiry.email, 'founder@example.com')
    assert.equal(result.inquiry.locale, locale)
    assert.deepEqual(result.inquiry.attribution, { source: '', medium: '', campaign: '', landingPage: '', referrer: '' })
  }
})

test('rejects invalid contact fields, forged consent, service, locale and submission IDs', () => {
  const result = validateInquiry(validInput({
    name: '', email: 'hello\n@example.com', problem: 'Help',
    submissionId: 'not-a-uuid', locale: 'fr', service: 'anything', consent: 'true',
  }))
  assert.equal(result.kind, 'invalid')
  assert.deepEqual(result.fieldErrors, {
    name: 'required', email: 'invalid', problem: 'too_short',
    submissionId: 'invalid', locale: 'invalid', service: 'invalid', consent: 'required',
  })
})

test('validates types, control characters and all persisted text bounds', () => {
  for (const field of ['name', 'email', 'company', 'problem', 'budget', 'timeline']) {
    for (const value of [false, {}, ['text'], 'hello\u0000world', 'x'.repeat(5001)]) {
      const result = validateInquiry(validInput({ [field]: value }))
      assert.equal(result.kind, 'invalid', `${field} accepted ${typeof value}`)
      assert.ok(result.fieldErrors[field])
    }
  }
})

test('treats a filled honeypot as spam without creating a lead', () => {
  assert.deepEqual(validateInquiry(validInput({ website: 'https://spam.example' })), { kind: 'spam' })
  assert.equal(validateInquiry(validInput({ website: [] })).kind, 'invalid')
})

test('rejects malformed and oversized attribution without dropping submitted values', () => {
  assert.equal(validateInquiry(validInput({ attribution: [] })).kind, 'invalid')
  const result = validateInquiry(validInput({ attribution: { campaign: 'a'.repeat(201), referrer: {} } }))
  assert.equal(result.kind, 'invalid')
  assert.deepEqual(result.fieldErrors, { 'attribution.campaign': 'too_long', 'attribution.referrer': 'invalid' })
})

test('rejects non-object request payloads', () => {
  for (const input of [null, [], true, 12, 'hello']) assert.equal(validateInquiry(input).kind, 'invalid')
})
