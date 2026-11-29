'use client'

import { SakugaToast } from '@/components/sakuga/SakugaToast'
import { useRef, useState, type FormEvent } from 'react'
import Link from 'next/link'
import { ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { services, type Locale } from '@/data/studio'
import { validateInquiry } from '@/lib/leads/validation'

type FormState =
  | { kind: 'idle' }
  | { kind: 'sending' }
  | { kind: 'error'; message: string; fields: Record<string, string> }
  | { kind: 'success'; id: string }

const copy = {
  id: {
    name: 'Nama',
    email: 'Email',
    company: 'Perusahaan',
    optional: 'opsional',
    problem: 'Apa yang ingin diperbaiki atau dibangun?',
    help: 'Ceritakan proses saat ini, hambatannya, dan hasil yang diharapkan, minimal 20 karakter',
    service: 'Kebutuhan utama',
    unsure: 'Belum yakin, mari diskusikan',
    budget: 'Perkiraan anggaran',
    timeline: 'Target waktu',
    budgetHint: 'Nominal + mata uang, atau belum ditentukan',
    timelineHint: 'Contoh: dalam 3 bulan',
    consent: 'Saya memahami data ini digunakan untuk meninjau dan menindaklanjuti inquiry sesuai',
    privacy: 'kebijakan privasi',
    submit: 'Kirim inquiry',
    sending: 'Menyimpan inquiry…',
    error: 'Inquiry belum dapat dikonfirmasi, coba lagi atau hubungi Lanss lewat email atau WhatsApp',
    invalid: 'Periksa kolom yang ditandai sebelum mengirim',
    rate: 'Terlalu banyak inquiry dalam waktu singkat, tunggu 10 menit atau hubungi Lanss lewat email',
    saved: 'Inquiry sudah tersimpan',
    success:
      'Terima kasih, Alan akan meninjau konteks yang Anda kirim dan menghubungi Anda melalui email untuk membahas langkah berikutnya',
    reference: 'Referensi inquiry',
    required: 'Kolom ini perlu diisi',
    invalidField: 'Periksa isi kolom ini',
    tooLong: 'Isian terlalu panjang',
    tooShort: 'Ceritakan sedikit lebih lengkap, minimal 20 karakter',
    nojs: 'Untuk mengirim form, aktifkan JavaScript atau gunakan email dan WhatsApp di halaman ini',
  },
  en: {
    name: 'Name',
    email: 'Email',
    company: 'Company',
    optional: 'optional',
    problem: 'What would you like to improve or build?',
    help: 'Describe the current process, the bottleneck, and the outcome you need, at least 20 characters',
    service: 'Main interest',
    unsure: 'Not sure yet, let us discuss it',
    budget: 'Estimated budget',
    timeline: 'Timeline',
    budgetHint: 'Amount + currency, or still to be decided',
    timelineHint: 'For example: within 3 months',
    consent:
      'I understand this information is used to review and follow up on my inquiry as described in the',
    privacy: 'privacy policy',
    submit: 'Send inquiry',
    sending: 'Saving inquiry…',
    error: 'Your inquiry could not be confirmed, please retry or contact Lanss by email or WhatsApp',
    invalid: 'Check the highlighted fields before submitting',
    rate: 'Too many inquiries in a short time, please wait 10 minutes or contact Lanss by email',
    saved: 'Your inquiry is saved',
    success: 'Thank you, Alan will review what you shared and contact you by email to discuss the next step',
    reference: 'Inquiry reference',
    required: 'This field is required',
    invalidField: 'Check this field',
    tooLong: 'This entry is too long',
    tooShort: 'Please share a little more detail, at least 20 characters',
    nojs: 'Enable JavaScript to submit the form, or use the email and WhatsApp links on this page',
  },
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function attribution() {
  let stored: unknown = {}
  try {
    stored = JSON.parse(sessionStorage.getItem('lanss-attribution') || '{}')
  } catch {
    /* Browser storage is optional */
  }
  const raw = isRecord(stored) ? stored : {}
  const text = (key: string, max: number) =>
    typeof raw[key] === 'string' ? raw[key].replace(/[\u0000-\u001f\u007f]/g, '').slice(0, max) : ''
  return {
    source: text('source', 200),
    medium: text('medium', 200),
    campaign: text('campaign', 200),
    landingPage: text('landingPage', 1000) || window.location.pathname,
    referrer: text('referrer', 1000),
  }
}

export function InquiryForm({ locale, initialService, inactive = false }: { locale: Locale; initialService: string; inactive?: boolean }) {
  const [state, setState] = useState<FormState>({ kind: 'idle' })
  const attempt = useRef<{ payload: string; id: string } | null>(null)
  const feedback = useRef<HTMLDivElement>(null)
  const c = copy[locale]
  const fields = state.kind === 'error' ? state.fields : {}
  const busy = state.kind === 'sending'
  const fieldMessage = (code: string) =>
    code === 'required'
      ? c.required
      : code === 'too_long'
        ? c.tooLong
        : code === 'too_short'
          ? c.tooShort
          : c.invalidField
  const fieldError = (field: string) =>
    fields[field] ? (
      <p id={field + '-error'} className="field-error">
        {fieldMessage(fields[field])}
      </p>
    ) : null
  const props = (field: string) => ({
    'aria-invalid': Boolean(fields[field]),
    'aria-describedby':
      [field === 'problem' ? 'problem-help' : '', fields[field] ? field + '-error' : '']
        .filter(Boolean)
        .join(' ') || undefined,
  })
  const showError = (form: HTMLFormElement, message: string, errors: Record<string, string> = {}) => {
    setState({ kind: 'error', message, fields: errors })
    const key = Object.keys(errors)[0]
    const input = key ? form.elements.namedItem(key) : null
    requestAnimationFrame(() => {
      if (input instanceof HTMLElement) input.focus()
      else feedback.current?.focus()
    })
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy) return
    const form = event.currentTarget
    const data = new FormData(form)
    const payload = {
      locale,
      name: data.get('name'),
      email: data.get('email'),
      company: data.get('company'),
      problem: data.get('problem'),
      service: data.get('service'),
      budget: data.get('budget'),
      timeline: data.get('timeline'),
      website: data.get('website'),
      consent: data.get('consent') === 'on',
      attribution: attribution(),
    }
    const serialized = JSON.stringify(payload)
    if (!attempt.current || attempt.current.payload !== serialized)
      attempt.current = { payload: serialized, id: crypto.randomUUID() }
    const request = { ...payload, submissionId: attempt.current.id }
    const checked = validateInquiry(request)
    if (checked.kind !== 'valid') {
      showError(form, c.invalid, checked.kind === 'invalid' ? checked.fieldErrors : {})
      return
    }
    setState({ kind: 'sending' })
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(request),
        signal: AbortSignal.timeout(20000),
      })
      const result: unknown = await response.json()
      if (response.ok && isRecord(result) && result.ok === true && typeof result.id === 'string') {
        setState({ kind: 'success', id: result.id })
        requestAnimationFrame(() => feedback.current?.focus())
        return
      }
      const errors: Record<string, string> = {}
      if (isRecord(result) && isRecord(result.fieldErrors))
        for (const [key, value] of Object.entries(result.fieldErrors))
          if (typeof value === 'string') errors[key] = value
      if (response.status === 409) attempt.current = null
      showError(
        form,
        response.status === 429 ? c.rate : response.status === 422 ? c.invalid : c.error,
        errors,
      )
    } catch {
      showError(form, c.error)
    }
  }

  if (state.kind === 'success')
    return (
      <div ref={feedback} tabIndex={-1} className="success-panel" role="status">
        <SakugaToast message={c.saved} />
        <CheckCircle2 size={32} />
        <h2>{c.saved}</h2>
        <p>{c.success}</p>
        <p className="success-reference">
          {c.reference}: {state.id}
        </p>
      </div>
    )

  return (
    <form
      className="form-panel"
      action="/api/inquiries"
      method="post"
      onSubmit={submit}
      noValidate
      aria-label={locale === 'id' ? 'Form inquiry proyek' : 'Project inquiry form'}
    >
      {inactive && (
        <p className="form-inactive" role="note">
          {locale === 'id' ? 'Pratinjau: pengiriman email belum aktif, gunakan email langsung di samping untuk sementara' : 'Preview: email delivery is not active yet, use direct email beside this for now'}
        </p>
      )}
      <noscript>
        <p className="note">{c.nojs}</p>
      </noscript>
      <fieldset disabled={busy} style={{ border: 0, padding: 0, margin: 0, minWidth: 0 }}>
        <legend className="sr-only">{locale === 'id' ? 'Detail inquiry' : 'Inquiry details'}</legend>
        <div className="form-row">
          <div className="form-field">
            <label htmlFor="name">{c.name} *</label>
            <input id="name" name="name" autoComplete="name" maxLength={120} required {...props('name')} />
            {fieldError('name')}
          </div>
          <div className="form-field">
            <label htmlFor="email">{c.email} *</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              maxLength={254}
              required
              {...props('email')}
            />
            {fieldError('email')}
          </div>
        </div>
        <div className="form-field">
          <label htmlFor="company">
            {c.company} <span> / {c.optional}</span>
          </label>
          <input
            id="company"
            name="company"
            autoComplete="organization"
            maxLength={160}
            {...props('company')}
          />
          {fieldError('company')}
        </div>
        <div className="form-field">
          <label htmlFor="service">{c.service}</label>
          <select id="service" name="service" defaultValue={initialService} {...props('service')}>
            <option value="not-sure">{c.unsure}</option>
            {services.map((service) => (
              <option key={service.slug} value={service.slug}>
                {service.title[locale]}
              </option>
            ))}
          </select>
          {fieldError('service')}
        </div>
        <div className="form-field">
          <label htmlFor="problem">{c.problem} *</label>
          <textarea
            id="problem"
            name="problem"
            minLength={20}
            maxLength={5000}
            rows={5}
            required
            {...props('problem')}
          />
          <p className="field-help" id="problem-help">
            {c.help}
          </p>
          {fieldError('problem')}
        </div>
        <div className="form-row">
          <div className="form-field">
            <label htmlFor="budget">
              {c.budget} <span> / {c.optional}</span>
            </label>
            <input
              id="budget"
              name="budget"
              maxLength={100}
              placeholder={c.budgetHint}
              {...props('budget')}
            />
            {fieldError('budget')}
          </div>
          <div className="form-field">
            <label htmlFor="timeline">
              {c.timeline} <span> / {c.optional}</span>
            </label>
            <input
              id="timeline"
              name="timeline"
              maxLength={100}
              placeholder={c.timelineHint}
              {...props('timeline')}
            />
            {fieldError('timeline')}
          </div>
        </div>
        <div className="honeypot" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input id="website" name="website" tabIndex={-1} autoComplete="off" />
        </div>
        <label className="consent-label" htmlFor="consent">
          <input id="consent" name="consent" type="checkbox" required {...props('consent')} />
          <span>
            {c.consent} <Link href={'/' + locale + '/privacy'}>{c.privacy}</Link>
          </span>
        </label>
        {fieldError('consent')}
        <button className="button form-submit" type="submit" disabled={busy}>
          {busy ? c.sending : c.submit}
          <ArrowUpRight size={20} />
        </button>
      </fieldset>
      {state.kind === 'error' && (
        <div ref={feedback} tabIndex={-1} className="form-status" role="alert">
          {state.message}
        </div>
      )}
    </form>
  )
}
