import { useEffect, useState, type FormEvent } from 'react'
import { useLocation } from 'react-router'
import { AlertCircle, CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react'
import { useContent } from '../../hooks/useContent'
import { useWhatsApp } from '../../hooks/useWhatsApp'
import { addressParts, samePhone } from '../../lib/utils'
import { BrandIcon } from '../icons/BrandIcon'
import type { ScrollState } from '../ScrollManager'
import { SectionHeading } from './HomeSections'

type Form = { name: string; phone: string; email: string; service: string; message: string }
type Errors = Partial<Record<keyof Form, string>>
const EMPTY: Form = { name: '', phone: '', email: '', service: '', message: '' }
const LABELS: Record<keyof Form, string> = { name: 'Your name', phone: 'Phone or WhatsApp', email: 'Email', service: 'What do you need?', message: 'About your project' }
const MIN_MESSAGE = 10

function check(form: Form): Errors {
  const e: Errors = {}
  if (!form.name.trim()) e.name = 'Enter your name.'
  if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email = 'Enter a valid email address, or leave it empty.'
  if (form.phone.trim() && form.phone.replace(/\D/g, '').length < 7) e.phone = 'Enter a full phone number, or leave it empty.'
  if (form.message.trim().length < MIN_MESSAGE) e.message = `Tell us a little about your project (at least ${MIN_MESSAGE} characters).`
  return e
}

function Required() {
  return (
    <>
      <span className="ml-0.5 text-danger" aria-hidden="true">
        *
      </span>
      <span className="sr-only"> (required)</span>
    </>
  )
}

export function ContactSection({ defaultService = '' }: { defaultService?: string }) {
  const { settings, services } = useContent()
  const wa = useWhatsApp()
  const location = useLocation()
  const [form, setForm] = useState<Form>({ ...EMPTY, service: defaultService })
  const [errors, setErrors] = useState<Errors>({})
  const [attempted, setAttempted] = useState(false)
  const [sent, setSent] = useState<{ via: 'whatsapp' | 'email'; link: string } | null>(null)

  // Arriving from a service card ("Ask about this service") pre-selects that service.
  const requestedService = (location.state as ScrollState)?.service
  useEffect(() => {
    if (requestedService) setForm((f) => ({ ...f, service: requestedService }))
  }, [requestedService, location.key])

  const set = (k: keyof Form) => (e: { target: { value: string } }) => {
    const next = { ...form, [k]: e.target.value }
    setForm(next)
    // After the first send attempt, fix-ups are confirmed as the visitor types.
    if (attempted) setErrors(check(next))
  }

  const compose = () =>
    [
      `Hi ${settings.companyName}, my name is ${form.name.trim()}.`,
      form.service ? `I'm interested in: ${form.service}.` : '',
      '',
      form.message.trim(),
      '',
      form.phone.trim() ? `Phone / WhatsApp: ${form.phone.trim()}` : '',
      form.email.trim() ? `Email: ${form.email.trim()}` : '',
    ]
      .join('\n')
      .replace(/\n{3,}/g, '\n\n')
      .trim()

  const validate = () => {
    const e = check(form)
    setAttempted(true)
    setErrors(e)
    const first = Object.keys(e)[0]
    if (first) document.getElementById(`c-${first}`)?.focus()
    return !first
  }

  const sendWhatsApp = (ev: FormEvent) => {
    ev.preventDefault()
    if (!validate()) return
    const link = wa.link(compose())
    window.open(link, '_blank', 'noopener,noreferrer')
    setSent({ via: 'whatsapp', link })
  }

  const sendEmail = () => {
    if (!validate()) return
    const subject = `Website enquiry from ${form.name.trim()}`
    const link = `mailto:${settings.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(compose())}`
    window.location.href = link
    setSent({ via: 'email', link })
  }

  const reset = () => {
    setForm({ ...EMPTY })
    setErrors({})
    setAttempted(false)
    setSent(null)
  }

  const field = (k: keyof Form) => ({
    id: `c-${k}`,
    'aria-invalid': !!errors[k] || undefined,
    'aria-describedby': errors[k] ? `c-${k}-err` : undefined,
  })
  const err = (k: keyof Form) =>
    errors[k] ? (
      <p id={`c-${k}-err`} className="mt-1.5 flex items-start gap-1.5 text-sm text-danger">
        <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        {errors[k]}
      </p>
    ) : null
  const errorKeys = Object.keys(errors) as Array<keyof Form>

  return (
    <section id="contact" className="section-y scroll-mt-20">
      <div className="container-x">
        <SectionHeading
          title="Let’s build your website"
          text="Tell us what you need. The form opens WhatsApp with your message ready to send, or you can email us instead."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.35fr_1fr]">
          {sent ? (
            <div className="card flex flex-col items-start gap-4 p-6 sm:p-8" role="status" aria-live="polite">
              <span className="grid size-12 place-items-center rounded-full bg-success-soft text-success">
                <CheckCircle2 className="size-6" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-xl font-bold text-ink">Your message is ready to send</h3>
                <p className="mt-2 max-w-prose text-ink-muted">
                  {sent.via === 'whatsapp'
                    ? 'WhatsApp opened in a new tab with your message filled in. Press send in WhatsApp and we’ll reply as soon as we can.'
                    : 'Your email app opened with your message filled in. Press send and we’ll reply as soon as we can.'}
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a href={sent.link} target={sent.via === 'whatsapp' ? '_blank' : undefined} rel="noopener noreferrer" className={sent.via === 'whatsapp' ? 'btn btn-whatsapp' : 'btn btn-primary'}>
                  {sent.via === 'whatsapp' ? <BrandIcon name="whatsapp" className="size-[18px]" /> : <Mail className="size-4" aria-hidden="true" />}
                  {sent.via === 'whatsapp' ? 'Didn’t open? Open WhatsApp' : 'Didn’t open? Open email'}
                </a>
                <button type="button" className="btn btn-outline" onClick={reset}>
                  Write another message
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={sendWhatsApp} noValidate className="card space-y-5 p-6 sm:p-8">
              <p className="text-sm text-ink-muted">
                Fields marked <span className="text-danger">*</span> are required.
              </p>
              {attempted && errorKeys.length > 0 && (
                <div className="flex items-start gap-3 rounded-xl border border-danger/40 bg-danger-soft px-4 py-3 text-sm text-ink" role="alert">
                  <AlertCircle className="mt-0.5 size-5 shrink-0 text-danger" aria-hidden="true" />
                  <p>
                    Please check {errorKeys.length === 1 ? 'this field' : `these ${errorKeys.length} fields`}: {errorKeys.map((k) => LABELS[k]).join(', ')}.
                  </p>
                </div>
              )}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-name" className="field-label">
                    Your name
                    <Required />
                  </label>
                  <input {...field('name')} className="input" value={form.name} onChange={set('name')} autoComplete="name" required aria-required="true" />
                  {err('name')}
                </div>
                <div>
                  <label htmlFor="c-phone" className="field-label">
                    Phone or WhatsApp <span className="font-normal text-ink-faint">(optional)</span>
                  </label>
                  <input {...field('phone')} className="input" type="tel" inputMode="tel" value={form.phone} onChange={set('phone')} autoComplete="tel" />
                  {err('phone')}
                </div>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-email" className="field-label">
                    Email <span className="font-normal text-ink-faint">(optional)</span>
                  </label>
                  <input {...field('email')} className="input" type="email" value={form.email} onChange={set('email')} autoComplete="email" />
                  {err('email')}
                </div>
                <div>
                  <label htmlFor="c-service" className="field-label">
                    What do you need? <span className="font-normal text-ink-faint">(optional)</span>
                  </label>
                  <select id="c-service" className={form.service ? 'input' : 'input text-ink-faint'} value={form.service} onChange={set('service')}>
                    <option value="">Not sure yet</option>
                    {services.map((s) => (
                      <option key={s.id} value={s.name}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="c-message" className="field-label">
                  About your project
                  <Required />
                </label>
                <textarea
                  {...field('message')}
                  className="input"
                  rows={5}
                  value={form.message}
                  onChange={set('message')}
                  required
                  aria-required="true"
                  placeholder="What kind of website do you need, who is it for, and when do you need it?"
                />
                {err('message') ?? (
                  <p className="field-hint">
                    {form.message.trim().length < MIN_MESSAGE ? `At least ${MIN_MESSAGE} characters.` : 'Looks good.'}
                  </p>
                )}
              </div>
              <div className={settings.email ? 'grid gap-3 sm:grid-cols-2' : 'grid gap-3'}>
                <button type="submit" className="btn btn-whatsapp w-full">
                  <BrandIcon name="whatsapp" className="size-[18px]" />
                  Send on WhatsApp
                </button>
                {settings.email && (
                  <button type="button" className="btn btn-outline w-full" onClick={sendEmail}>
                    <Mail className="size-4" aria-hidden="true" />
                    Send by email
                  </button>
                )}
              </div>
              <p className="text-xs text-ink-faint">Nothing is stored on this website. Your message goes straight to WhatsApp or your email app.</p>
            </form>
          )}

          <div className="space-y-4">
            <a href={wa.link()} target="_blank" rel="noopener noreferrer" className="card flex items-center gap-4 p-5 transition-colors hover:border-whatsapp">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-whatsapp text-white">
                <BrandIcon name="whatsapp" className="size-6" />
              </span>
              <span>
                <span className="block font-bold text-ink">WhatsApp</span>
                <span className="text-sm text-ink-muted">{settings.whatsappDisplay}</span>
              </span>
            </a>
            {settings.email && (
              <a href={`mailto:${settings.email}`} className="card flex items-center gap-4 p-5 transition-colors hover:border-accent">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-accent-soft text-accent-text">
                  <Mail className="size-5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block font-bold text-ink">Email</span>
                  <span className="block truncate text-sm text-ink-muted">{settings.email}</span>
                </span>
              </a>
            )}
            {settings.offices.map((o) => (
              <div key={o.city + o.address} className="card p-5">
                <h3 className="font-bold text-ink">{o.city} office</h3>
                {o.address && (
                  <p className="mt-2 flex gap-3 text-sm text-ink-muted">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-accent-text" aria-hidden="true" />
                    <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.address)}`} target="_blank" rel="noopener noreferrer" className="hover:text-accent-text">
                      {/* Lines break only at commas, never inside "St No. 2" */}
                      {addressParts(o.address).map((part, i, all) => (
                        <span key={i} className="whitespace-nowrap">
                          {part}
                          {i < all.length - 1 ? ', ' : ''}
                          {i < all.length - 1 && <wbr />}
                        </span>
                      ))}
                    </a>
                  </p>
                )}
                {o.phone && (
                  <p className="mt-2 flex gap-3 text-sm text-ink-muted">
                    <Phone className="mt-0.5 size-4 shrink-0 text-accent-text" aria-hidden="true" />
                    <a href={`tel:${o.phone.replace(/[^\d+]/g, '')}`} className="hover:text-accent-text">
                      {o.phone}
                    </a>
                    {samePhone(o.phone, settings.whatsappNumber) && <span className="text-ink-faint">(also WhatsApp)</span>}
                  </p>
                )}
                {settings.hours && (
                  <p className="mt-2 flex gap-3 text-sm text-ink-muted">
                    <Clock className="mt-0.5 size-4 shrink-0 text-accent-text" aria-hidden="true" />
                    {settings.hours}
                  </p>
                )}
              </div>
            ))}
            {settings.hours && settings.offices.length === 0 && (
              <p className="flex items-center gap-3 px-1 text-sm text-ink-muted">
                <Clock className="size-4 text-accent-text" aria-hidden="true" />
                {settings.hours}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
