import { MapPin, MessageCircle, Phone } from 'lucide-react'
import { useId, useState } from 'react'
import type { FormEvent } from 'react'
import { Button, Container, SectionHeading } from '../components'
import { useLanguage } from '../i18n'
import { COMPANY } from '../lib/brand'

type Field = 'name' | 'email' | 'phone' | 'message'
type Errors = Partial<Record<Field, string>>

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_RE = /^\+?[0-9\s()-]{8,20}$/

export function Contact() {
  const { t, lang } = useLanguage()
  const f = t.contact.form
  const id = useId()
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')

  function validate(data: FormData): Errors {
    const e: Errors = {}
    const name = String(data.get('name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const phone = String(data.get('phone') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()
    if (!name) e.name = f.errors.required
    if (!email) e.email = f.errors.required
    else if (!EMAIL_RE.test(email)) e.email = f.errors.email
    if (phone && !PHONE_RE.test(phone)) e.phone = f.errors.phone
    if (!message) e.message = f.errors.required
    else if (message.length < 10) e.message = f.errors.minMessage
    return e
  }

  function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault()
    const form = ev.currentTarget
    const e = validate(new FormData(form))
    setErrors(e)
    const firstError = (Object.keys(e) as Field[])[0]
    if (firstError) {
      form.querySelector<HTMLElement>(`[name="${firstError}"]`)?.focus()
      return
    }
    setStatus('sending')
    // TODO: connect backend — POST the FormData to the contact endpoint here.
    window.setTimeout(() => {
      setStatus('sent')
      form.reset()
    }, 400)
  }

  const fieldCls =
    'border-navy/20 bg-white text-navy placeholder:text-slate/70 focus:border-deep mt-2 w-full rounded-md border px-4 py-3 text-base outline-none aria-[invalid=true]:border-deep'

  return (
    <section id="contact" className="scroll-mt-18 py-20 sm:py-28" aria-labelledby="contact-title">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading
            id="contact-title"
            eyebrow={t.contact.eyebrow}
            title={t.contact.title}
            intro={t.contact.intro}
          />
          <ul className="mt-10 space-y-7">
            <li className="flex gap-4">
              <Phone className="mt-1 size-5 shrink-0 text-deep" aria-hidden="true" />
              <div>
                <p className="text-sm text-slate">{t.contact.phoneLabel}</p>
                <p className="mt-1">
                  <a
                    href={`tel:${COMPANY.phoneE164}`}
                    dir="ltr"
                    className="tabular font-latin text-lg font-medium text-navy hover:text-deep"
                  >
                    {COMPANY.phoneDisplay}
                  </a>
                </p>
              </div>
            </li>
            <li className="flex gap-4">
              <MessageCircle className="mt-1 size-5 shrink-0 text-deep" aria-hidden="true" />
              <div>
                <p className="text-sm text-slate">{t.contact.whatsappLabel}</p>
                <p className="mt-2">
                  <Button
                    href={COMPANY.whatsappUrl}
                    variant="secondary"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t.contact.whatsappCta}
                  </Button>
                </p>
              </div>
            </li>
            <li className="flex gap-4">
              <MapPin className="mt-1 size-5 shrink-0 text-deep" aria-hidden="true" />
              <div>
                <p className="text-sm text-slate">{t.contact.addressLabel}</p>
                <p className="mt-1 text-lg leading-relaxed text-navy">
                  {lang === 'ar' ? COMPANY.addressAr : COMPANY.addressEn}
                </p>
              </div>
            </li>
          </ul>
        </div>

        <form
          onSubmit={onSubmit}
          noValidate
          className="rounded-lg bg-sand p-6 sm:p-8 lg:col-span-7"
          aria-labelledby={`${id}-form-title`}
        >
          <h3 id={`${id}-form-title`} className="text-2xl">
            {f.title}
          </h3>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor={`${id}-name`} className="block text-sm font-medium text-navy">
                {f.name}
              </label>
              <input
                id={`${id}-name`}
                name="name"
                type="text"
                autoComplete="name"
                required
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? `${id}-name-err` : undefined}
                className={fieldCls}
              />
              {errors.name && (
                <p id={`${id}-name-err`} className="mt-1.5 text-sm text-deep" role="alert">
                  {errors.name}
                </p>
              )}
            </div>
            <div>
              <label htmlFor={`${id}-email`} className="block text-sm font-medium text-navy">
                {f.email}
              </label>
              <input
                id={`${id}-email`}
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                dir="ltr"
                required
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? `${id}-email-err` : undefined}
                className={`${fieldCls} text-start`}
              />
              {errors.email && (
                <p id={`${id}-email-err`} className="mt-1.5 text-sm text-deep" role="alert">
                  {errors.email}
                </p>
              )}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor={`${id}-phone`} className="block text-sm font-medium text-navy">
                {f.phone} <span className="font-normal text-slate">({f.phoneOptional})</span>
              </label>
              <input
                id={`${id}-phone`}
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                dir="ltr"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? `${id}-phone-err` : undefined}
                className={`${fieldCls} text-start`}
              />
              {errors.phone && (
                <p id={`${id}-phone-err`} className="mt-1.5 text-sm text-deep" role="alert">
                  {errors.phone}
                </p>
              )}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor={`${id}-message`} className="block text-sm font-medium text-navy">
                {f.message}
              </label>
              <textarea
                id={`${id}-message`}
                name="message"
                rows={5}
                required
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? `${id}-message-err` : undefined}
                className={`${fieldCls} resize-y`}
              />
              {errors.message && (
                <p id={`${id}-message-err`} className="mt-1.5 text-sm text-deep" role="alert">
                  {errors.message}
                </p>
              )}
            </div>
          </div>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <Button type="submit" variant="primary" size="lg" disabled={status === 'sending'}>
              {status === 'sending' ? f.sending : f.submit}
            </Button>
            <p role="status" aria-live="polite" className="text-sm font-medium text-deep">
              {status === 'sent' ? f.success : ''}
            </p>
          </div>
        </form>
      </Container>
    </section>
  )
}
