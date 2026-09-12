export const inquiryServices = [
  'business-systems',
  'ai-automation',
  'continuous-engineering',
  'not-sure',
] as const

export type InquiryService = (typeof inquiryServices)[number]

export type Inquiry = {
  submissionId: string
  locale: 'en' | 'id'
  name: string
  email: string
  company: string
  problem: string
  service: InquiryService
  budget: string
  timeline: string
  consent: true
  attribution: {
    source: string
    medium: string
    campaign: string
    landingPage: string
    referrer: string
  }
}

type ValidationResult =
  | { kind: 'valid'; inquiry: Inquiry }
  | { kind: 'invalid'; fieldErrors: Record<string, string> }
  | { kind: 'spam' }

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export function isSubmissionId(value: unknown): value is string {
  return (
    typeof value === 'string' &&
    /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value)
  )
}

function isService(value: unknown): value is InquiryService {
  return (
    value === 'business-systems' ||
    value === 'ai-automation' ||
    value === 'continuous-engineering' ||
    value === 'not-sure'
  )
}

export function validateInquiry(input: unknown): ValidationResult {
  if (!isRecord(input)) return { kind: 'invalid', fieldErrors: { form: 'invalid' } }

  if (typeof input.website === 'string' && input.website.trim()) return { kind: 'spam' }

  const fieldErrors: Record<string, string> = {}
  const readText = (
    record: Record<string, unknown>,
    field: string,
    max: number,
    required = false,
    errorKey = field,
  ) => {
    const value = record[field]
    if (value === undefined || value === null) {
      if (required) fieldErrors[errorKey] = 'required'
      return ''
    }
    if (typeof value !== 'string' || /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(value)) {
      fieldErrors[errorKey] = 'invalid'
      return ''
    }
    const text = value.trim()
    if (required && text.length === 0) fieldErrors[errorKey] = 'required'
    if (text.length > max) fieldErrors[errorKey] = 'too_long'
    return text
  }

  const name = readText(input, 'name', 120, true)
  const email = readText(input, 'email', 254, true).toLowerCase()
  const company = readText(input, 'company', 160)
  const problem = readText(input, 'problem', 5000, true)
  const budget = readText(input, 'budget', 100)
  const timeline = readText(input, 'timeline', 100)

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fieldErrors.email = 'invalid'
  if (problem && problem.length < 20) fieldErrors.problem = 'too_short'
  if (!isSubmissionId(input.submissionId)) fieldErrors.submissionId = 'invalid'
  if (input.locale !== 'en' && input.locale !== 'id') fieldErrors.locale = 'invalid'
  if (!isService(input.service)) fieldErrors.service = 'invalid'
  if (input.consent !== true) fieldErrors.consent = 'required'
  if (input.website !== undefined && typeof input.website !== 'string') fieldErrors.website = 'invalid'

  if (input.attribution !== undefined && !isRecord(input.attribution)) fieldErrors.attribution = 'invalid'
  const rawAttribution = isRecord(input.attribution) ? input.attribution : {}
  const attribution = {
    source: readText(rawAttribution, 'source', 200, false, 'attribution.source'),
    medium: readText(rawAttribution, 'medium', 200, false, 'attribution.medium'),
    campaign: readText(rawAttribution, 'campaign', 200, false, 'attribution.campaign'),
    landingPage: readText(rawAttribution, 'landingPage', 1000, false, 'attribution.landingPage'),
    referrer: readText(rawAttribution, 'referrer', 1000, false, 'attribution.referrer'),
  }

  if (
    Object.keys(fieldErrors).length ||
    !isSubmissionId(input.submissionId) ||
    (input.locale !== 'en' && input.locale !== 'id') ||
    !isService(input.service) ||
    input.consent !== true
  ) {
    return { kind: 'invalid', fieldErrors }
  }

  return {
    kind: 'valid',
    inquiry: {
      submissionId: input.submissionId.toLowerCase(),
      locale: input.locale,
      name,
      email,
      company,
      problem,
      service: input.service,
      budget,
      timeline,
      consent: true,
      attribution,
    },
  }
}
