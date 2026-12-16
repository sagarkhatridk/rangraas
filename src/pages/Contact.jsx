import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { CalendarDays, Check, Mail, MapPin, Phone } from 'lucide-react'
import Page from '../components/layout/Page'
import { Label, PageHero } from '../components/common/Bits'
import { Mandala } from '../components/common/Ornaments'
import { SERVICES } from '../data/services'
import { CONTACT_PLACEHOLDER } from '../data/navigation'

const OCCASIONS = ['Wedding', 'Engagement', 'Festival', 'Baby shower', 'Family function', 'Other']

const today = () => new Date().toISOString().slice(0, 10)

function validate(v) {
  const e = {}
  if (!v.name.trim()) e.name = 'Please enter your full name.'
  if (!v.email.trim()) e.email = 'Please enter your email address.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) e.email = 'That email address doesn’t look right. Please check it.'
  if (!v.phone.trim()) e.phone = 'Please enter a phone number.'
  else if (v.phone.replace(/\D/g, '').length < 10) e.phone = 'Please enter at least 10 digits.'
  if (!v.occasion) e.occasion = 'Please choose an occasion.'
  if (!v.date) e.date = 'Please choose your event date.'
  else if (v.date < today()) e.date = 'The event date can’t be in the past.'
  if (!v.location.trim()) e.location = 'Please tell us where the event is.'
  if (!v.service) e.service = 'Please choose a service.'
  return e
}

function Field({ id, label, error, required, children, wide }) {
  return (
    <div className={wide ? 'sm:col-span-2' : ''}>
      <label htmlFor={id} className="label mb-2 block text-[10px] text-brown/80">
        {label} {required && <span className="text-vermilion">*</span>}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p id={`${id}-error`} initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-2 text-sm text-vermilion" role="alert">
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

const inputCls = (err) =>
  `w-full rounded-none border-0 border-b bg-transparent px-0 py-3 text-lg text-forest placeholder:text-brown/35 focus:outline-none focus-visible:outline-none focus:border-vermilion transition-colors ${
    err ? 'border-vermilion' : 'border-brown/30'
  }`

/** Contact / booking. Front end only: the form validates and shows a demo success state; nothing is sent. */
export default function Contact() {
  const [params] = useSearchParams()
  const [v, setV] = useState({
    name: '',
    email: '',
    phone: '',
    occasion: '',
    date: '',
    location: '',
    service: SERVICES.some((s) => s.slug === params.get('service')) ? params.get('service') : '',
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState(false)
  const [sent, setSent] = useState(false)

  const set = (k) => (e) => {
    const next = { ...v, [k]: e.target.value }
    setV(next)
    if (touched) setErrors(validate(next))
  }
  const submit = (e) => {
    e.preventDefault()
    const errs = validate(v)
    setErrors(errs)
    setTouched(true)
    const first = Object.keys(errs)[0]
    if (first) document.getElementById(first)?.focus()
    else setSent(true)
  }
  const aria = (k) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${k}-error` : undefined })

  return (
    <Page title="Contact & Booking">
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
        label="Contact & booking"
        hindi="आपका स्वागत है"
        title="Let’s make your celebration unforgettable."
        lead="Tell us about your occasion. We’ll reply with design ideas, availability and pricing."
      />
      <section className="bg-ivory py-20 md:py-28">
        <div className="container-x grid gap-16 lg:grid-cols-[1fr_1.6fr]">
          <aside className="space-y-10">
            <div>
              <Label>Reach us</Label>
              <p className="mt-4 text-sm text-brown/70">RANGRAAS is a concept brand, so these details are placeholders.</p>
            </div>
            <ul className="space-y-6">
              {[
                [Phone, 'Phone', CONTACT_PLACEHOLDER.phone],
                [Mail, 'Email', CONTACT_PLACEHOLDER.email],
                [MapPin, 'Studio', CONTACT_PLACEHOLDER.location],
                [CalendarDays, 'Hours', CONTACT_PLACEHOLDER.hours],
              ].map(([Icon, k, val]) => (
                <li key={k} className="flex gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-forest text-marigold">
                    <Icon size={18} />
                  </span>
                  <span>
                    <span className="label block text-[10px] text-terracotta-ink">{k}</span>
                    <span className="mt-1 block text-lg text-forest">{val}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="relative hidden overflow-hidden rounded-sm bg-forest p-8 text-ivory lg:block">
              <Mandala className="spin-slow absolute -right-20 -top-20 h-64 w-64 text-gold opacity-20" />
              <p className="relative font-serif text-2xl italic leading-snug">“Har haath mein ek kahaani.”</p>
              <p className="relative mt-2 text-sm text-ivory/60">Every hand tells a story.</p>
            </div>
          </aside>

          <div className="relative">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="relative grid min-h-[520px] place-items-center overflow-hidden rounded-sm bg-forest p-10 text-center text-ivory"
                  role="status"
                >
                  <Mandala className="spin-slow absolute h-[700px] w-[700px] text-gold opacity-15" />
                  <div className="relative">
                    <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-marigold text-forest">
                      <Check size={28} />
                    </span>
                    <h2 className="mt-8 text-[clamp(2rem,4vw,3.2rem)]">Thank you, {v.name.split(' ')[0]}.</h2>
                    <p className="mx-auto mt-4 max-w-md text-ivory/75">
                      This is a demo, so your enquiry wasn’t sent anywhere. On a live site, we’d reply within a day with ideas for your {v.occasion.toLowerCase()}.
                    </p>
                    <button type="button" onClick={() => setSent(false)} className="btn-line mt-8">
                      Send another enquiry
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={submit} noValidate exit={{ opacity: 0 }} className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
                  <Field id="name" label="Full name" required error={errors.name}>
                    <input id="name" autoComplete="name" value={v.name} onChange={set('name')} className={inputCls(errors.name)} placeholder="Your name" {...aria('name')} />
                  </Field>
                  <Field id="email" label="Email" required error={errors.email}>
                    <input id="email" type="email" autoComplete="email" value={v.email} onChange={set('email')} className={inputCls(errors.email)} placeholder="you@example.com" {...aria('email')} />
                  </Field>
                  <Field id="phone" label="Phone number" required error={errors.phone}>
                    <input id="phone" type="tel" autoComplete="tel" value={v.phone} onChange={set('phone')} className={inputCls(errors.phone)} placeholder="+91" {...aria('phone')} />
                  </Field>
                  <Field id="occasion" label="Occasion" required error={errors.occasion}>
                    <select id="occasion" value={v.occasion} onChange={set('occasion')} className={inputCls(errors.occasion)} {...aria('occasion')}>
                      <option value="">Choose an occasion</option>
                      {OCCASIONS.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  </Field>
                  <Field id="date" label="Event date" required error={errors.date}>
                    <input id="date" type="date" min={today()} value={v.date} onChange={set('date')} className={inputCls(errors.date)} {...aria('date')} />
                  </Field>
                  <Field id="location" label="Event location" required error={errors.location}>
                    <input id="location" value={v.location} onChange={set('location')} className={inputCls(errors.location)} placeholder="City or venue" {...aria('location')} />
                  </Field>
                  <Field id="service" label="Service type" required error={errors.service} wide>
                    <select id="service" value={v.service} onChange={set('service')} className={inputCls(errors.service)} {...aria('service')}>
                      <option value="">Choose a service</option>
                      {SERVICES.map((s) => (
                        <option key={s.slug} value={s.slug}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field id="message" label="Message" wide>
                    <textarea id="message" rows={4} value={v.message} onChange={set('message')} className={`${inputCls()} resize-none`} placeholder="Tell us about your design ideas, number of guests, timings…" />
                  </Field>
                  <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm text-brown/80">Demo form: nothing is sent or stored.</p>
                    <button type="submit" className="btn-dark">
                      Send enquiry
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </Page>
  )
}
