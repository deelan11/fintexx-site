/**
 * OptInPage — /free
 *
 * Standalone conversion page. NavBar and Footer are suppressed by AppLayout
 * for this route — this component owns its full chrome.
 *
 * ─── FORM INTEGRATION TODO ───────────────────────────────────────────────────
 * To wire to ConvertKit:
 *   1. Create a form in ConvertKit → Settings → Landing Pages & Forms → New Form.
 *   2. Copy the `action` URL (looks like https://app.convertkit.com/forms/XXXXXXX/subscriptions).
 *   3. Replace the FORM_ACTION constant below with that URL.
 *   4. Set METHOD to "POST" and add the hidden `api_key` field if using the API.
 *   5. Map the `name` attribute on each input to ConvertKit's expected field names:
 *        first_name → "fields[first_name]"
 *        email      → "email_address"
 *
 * To wire to Mailchimp:
 *   1. Go to Audience → Signup Forms → Embedded Forms.
 *   2. Copy the form `action` URL from the generated HTML.
 *   3. Replace FORM_ACTION below. Keep METHOD as "POST".
 *   4. Map: name → "FNAME", email → "EMAIL", add hidden list-id field.
 *
 * In both cases, replace the handleSubmit simulation with a real fetch() POST
 * or just submit the <form> natively (remove `e.preventDefault()` and let it
 * redirect to the provider's thank-you page).
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { useId, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'

/* TODO: replace with your real ConvertKit / Mailchimp form action URL */
const FORM_ACTION = '#'

const benefits = [
  'The exact 10-tool stack I use to run a profitable affiliate site',
  'A 30-day action plan — week-by-week, no guesswork',
  'My fill-in-the-blank email welcome sequence template',
  'A curated list of the 20 highest-paying affiliate programs by niche',
]

const testimonials = [
  {
    quote:
      "I landed my first affiliate commission three weeks after going through this guide. I'd been stuck for months before that.",
    name: 'Marcus T.',
    role: 'Blogger, personal finance niche',
    initials: 'MT',
    color: 'bg-accent/20 text-accent',
  },
  {
    quote:
      "The tool stack alone was worth it. I was paying for three things I didn't need and missing two I did. Fixed that in a day.",
    name: 'Sarah K.',
    role: 'Content creator, SaaS niche',
    initials: 'SK',
    color: 'bg-glow/20 text-glow',
  },
  {
    quote:
      "Simple, honest, and actually useful. Not the tenth recycled 'start a blog' guide — real specifics I could act on immediately.",
    name: 'James R.',
    role: 'Side-income affiliate, travel niche',
    initials: 'JR',
    color: 'bg-emerald-500/20 text-emerald-400',
  },
]

const faqs = [
  {
    q: 'Is this really free?',
    a: "Yes — completely free. No credit card, no hidden checkout, no upsell waiting on the other side. You enter your email and the guide arrives in your inbox. That's it.",
  },
  {
    q: 'Will you spam me?',
    a: "No. You'll receive the guide immediately and then my weekly newsletter with affiliate marketing strategy and income updates. You can unsubscribe from the newsletter any time — the guide is yours to keep regardless.",
  },
  {
    q: "Who is this for?",
    a: "People who want to build real affiliate income online — not get-rich-quick seekers. Whether you're starting from zero or you've tried before and stalled, this kit gives you a concrete, tested starting point.",
  },
]

/* ─── Stars ─────────────────────────────────────────────────────── */
function FiveStars() {
  return (
    <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} className="h-4 w-4 text-amber-400" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

/* ─── CSS Book Mockup ────────────────────────────────────────────── */
function BookMockup() {
  return (
    <div
      className="book-mockup relative mx-auto opacity-0"
      style={{ perspective: '900px', width: 220, height: 290 }}
      aria-hidden
    >
      {/* Drop shadow */}
      <div
        className="absolute bottom-0 left-1/2 h-8 w-48 -translate-x-1/2 translate-y-4 rounded-full bg-accent/30 blur-xl"
        style={{ filter: 'blur(18px)' }}
      />

      {/* Book wrapper — 3D rotate */}
      <div
        className="relative h-full w-full"
        style={{ transformStyle: 'preserve-3d', transform: 'rotateY(-20deg) rotateX(4deg)' }}
      >
        {/* Spine */}
        <div
          className="absolute left-0 top-0 h-full w-8 rounded-l-sm"
          style={{
            background: 'linear-gradient(180deg, #3730a3 0%, #1e1b4b 100%)',
            transform: 'rotateY(90deg)',
            transformOrigin: 'left center',
          }}
        />

        {/* Front cover */}
        <div
          className="absolute inset-0 flex flex-col overflow-hidden rounded-r-sm"
          style={{
            background: 'linear-gradient(145deg, #1e1b4b 0%, #0f0e1a 40%, #0A0A0F 100%)',
            boxShadow: '6px 6px 30px rgba(0,0,0,0.7), inset 0 0 0 1px rgba(99,102,241,0.25)',
          }}
        >
          {/* Cover grid overlay */}
          <div
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'radial-gradient(circle at center, rgba(99,102,241,0.25) 1px, transparent 1px)',
              backgroundSize: '18px 18px',
            }}
          />

          {/* Glow orb on cover */}
          <div
            className="absolute left-1/2 top-1/3 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background: 'radial-gradient(closest-side, rgba(99,102,241,0.5) 0%, transparent 70%)',
              filter: 'blur(12px)',
            }}
          />

          {/* Cover content */}
          <div className="relative flex flex-1 flex-col items-center justify-center gap-3 px-5 text-center">
            {/* Icon */}
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-accent/40 bg-accent/20">
              <svg className="h-6 w-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
              </svg>
            </div>
            <p
              className="font-display font-bold leading-tight text-white"
              style={{ fontSize: 13 }}
            >
              Affiliate Starter Toolkit
            </p>
            <p style={{ fontSize: 10 }} className="text-muted/70 uppercase tracking-widest">
              Free Guide
            </p>
          </div>

          {/* Bottom strip */}
          <div
            className="shrink-0 py-2.5 text-center"
            style={{
              background: 'linear-gradient(90deg, #6366F1 0%, #22D3EE 100%)',
              fontSize: 9,
              letterSpacing: '0.12em',
              color: 'white',
              fontWeight: 700,
              textTransform: 'uppercase',
            }}
          >
            fintexx.com
          </div>
        </div>
      </div>
    </div>
  )
}

/* ─── FAQ accordion (minimal, inline) ──────────────────────────── */
function FaqItem({ item }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-white/8 last:border-0">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 py-5 text-left outline-none focus-visible:ring-1 focus-visible:ring-accent/50"
      >
        <span className="font-display text-base font-semibold text-white">{item.q}</span>
        <span
          className={`shrink-0 text-muted transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
          aria-hidden
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </span>
      </button>
      <div
        className="overflow-hidden transition-[max-height] duration-300 ease-in-out"
        style={{ maxHeight: open ? '200px' : '0px' }}
      >
        <p className="pb-5 text-sm leading-relaxed text-muted">{item.a}</p>
      </div>
    </div>
  )
}

/* ─── Page ──────────────────────────────────────────────────────── */
export default function OptInPage() {
  const formId = useId()
  const location = useLocation()

  /* Pre-fill email if navigated from the EmailCTABanner */
  const prefill = location.state?.prefillEmail ?? ''

  const [name, setName] = useState('')
  const [email, setEmail] = useState(prefill)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const heroRef = useRef(null)

  /* ── GSAP entrance ──────────────────────────────────────────── */
  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })

      tl.fromTo(
        '.optin-hero-left > *',
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.9, stagger: 0.11 },
      ).fromTo(
        '.book-mockup',
        { opacity: 0, scale: 0.88, rotateY: -30 },
        { opacity: 1, scale: 1, rotateY: 0, duration: 1.05 },
        '-=0.65',
      )
    },
    { scope: heroRef },
  )

  /* ── Form submission ────────────────────────────────────────── */
  const validate = () => {
    const e = {}
    if (!name.trim()) e.name = 'Please enter your first name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      e.email = 'Please enter a valid email address.'
    return e
  }

  const handleSubmit = (ev) => {
    ev.preventDefault()
    const e = validate()
    if (Object.keys(e).length) { setErrors(e); return }
    setErrors({})
    setLoading(true)

    /**
     * TODO: Replace this simulated delay with a real API call.
     *
     * ConvertKit example:
     *   await fetch(FORM_ACTION, {
     *     method: 'POST',
     *     headers: { 'Content-Type': 'application/json' },
     *     body: JSON.stringify({ api_key: 'YOUR_API_KEY', email, fields: { first_name: name } }),
     *   })
     *
     * Mailchimp: submit the <form> natively (remove e.preventDefault)
     * and let Mailchimp redirect to their hosted thank-you page.
     */
    window.setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 1400)
  }

  /* Hidden FORM_ACTION reference keeps linter quiet until wired up */
  void FORM_ACTION

  const dotGrid = {
    backgroundImage:
      'radial-gradient(circle at center, rgba(148,163,184,0.10) 1px, transparent 1px)',
    backgroundSize: '28px 28px',
  }

  return (
    <div className="flex min-h-screen flex-col bg-primary">

      {/* ── Minimal logo bar ────────────────────────────────────── */}
      <header className="flex items-center justify-between border-b border-white/5 px-5 py-4 sm:px-8">
        <Link to="/" className="flex items-center gap-2.5 text-white transition hover:opacity-80">
          <img
            src="/logo.svg"
            alt=""
            width={32}
            height={32}
            aria-hidden
            className="h-8 w-8 rounded-lg border border-white/10 object-cover"
            decoding="async"
          />
          <span className="font-display text-base font-semibold tracking-tight">Fintexx</span>
        </Link>
        <Link
          to="/resources"
          className="text-xs font-semibold text-muted transition hover:text-white"
        >
          Browse Resources →
        </Link>
      </header>

      <main className="flex-1">

        {/* ══════════════════════════════════════════════════════════
            ABOVE FOLD — hero
        ══════════════════════════════════════════════════════════ */}
        <section
          ref={heroRef}
          className="relative overflow-hidden py-16 sm:py-20 lg:min-h-[calc(100vh-57px)] lg:flex lg:items-center"
        >
          {/* Dot grid */}
          <div className="pointer-events-none absolute inset-0 opacity-60" style={dotGrid} aria-hidden />
          {/* Radial glow */}
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30"
            style={{ background: 'radial-gradient(closest-side, rgba(99,102,241,0.5) 0%, transparent 70%)', filter: 'blur(40px)' }}
            aria-hidden
          />

          <div className="relative mx-auto grid w-full max-w-6xl gap-16 px-5 sm:px-8 lg:grid-cols-2 lg:items-center">

            {/* Left: copy + form */}
            <div className="optin-hero-left flex flex-col">
              <span className="inline-flex w-fit rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-accent">
                Free — No credit card needed
              </span>

              <h1 className="mt-5 font-display text-4xl font-bold leading-[1.07] tracking-tight text-white sm:text-5xl xl:text-6xl">
                Get My Free{' '}
                <span className="bg-gradient-to-r from-accent to-glow bg-clip-text text-transparent">
                  Affiliate Starter Toolkit
                </span>
              </h1>

              <p className="mt-5 text-lg leading-relaxed text-muted">
                The exact tools, templates, and strategies I used to go from $0
                to my first commission — yours free.
              </p>

              {/* Benefits */}
              <ul className="mt-7 space-y-3" aria-label="What's included">
                {benefits.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-sm text-muted">
                    <svg
                      className="mt-0.5 h-5 w-5 shrink-0 text-glow"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.2}
                      aria-hidden
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              {/* Form card */}
              <div className="mt-10 rounded-2xl border border-white/10 bg-surface/70 p-7 shadow-2xl backdrop-blur-sm sm:p-8">
                {submitted ? (
                  <div className="flex flex-col items-center gap-4 py-4 text-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-glow/40 bg-glow/10">
                      <svg className="h-7 w-7 text-glow" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-display text-xl font-bold text-white">
                        Check your inbox!
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        Your toolkit is on its way. (Check spam if it doesn&apos;t appear in 5 minutes.)
                      </p>
                    </div>
                  </div>
                ) : (
                  <form
                    id={formId}
                    onSubmit={handleSubmit}
                    noValidate
                    aria-label="Free guide sign-up form"
                  >
                    <p className="font-display text-lg font-bold text-white">
                      Send me the free toolkit →
                    </p>
                    <div className="mt-5 space-y-4">
                      {/* Name */}
                      <div>
                        <label
                          htmlFor={`${formId}-name`}
                          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted"
                        >
                          First Name
                        </label>
                        <input
                          id={`${formId}-name`}
                          type="text"
                          autoComplete="given-name"
                          value={name}
                          placeholder="Your first name"
                          onChange={(e) => {
                            setName(e.target.value)
                            if (errors.name) setErrors((prev) => ({ ...prev, name: '' }))
                          }}
                          className={`w-full rounded-xl border bg-primary/60 px-4 py-3 text-sm text-white placeholder:text-muted/40 outline-none transition focus:ring-2 focus:ring-accent/30 ${
                            errors.name ? 'border-red-500/60 focus:border-red-500/60' : 'border-white/15 focus:border-accent/50'
                          }`}
                        />
                        {errors.name && (
                          <p className="mt-1.5 text-xs text-red-400" role="alert">{errors.name}</p>
                        )}
                      </div>

                      {/* Email */}
                      <div>
                        <label
                          htmlFor={`${formId}-email`}
                          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted"
                        >
                          Email Address
                        </label>
                        <input
                          id={`${formId}-email`}
                          type="email"
                          autoComplete="email"
                          required
                          value={email}
                          placeholder="you@example.com"
                          onChange={(e) => {
                            setEmail(e.target.value)
                            if (errors.email) setErrors((prev) => ({ ...prev, email: '' }))
                          }}
                          className={`w-full rounded-xl border bg-primary/60 px-4 py-3 text-sm text-white placeholder:text-muted/40 outline-none transition focus:ring-2 focus:ring-accent/30 ${
                            errors.email ? 'border-red-500/60 focus:border-red-500/60' : 'border-white/15 focus:border-accent/50'
                          }`}
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-xs text-red-400" role="alert">{errors.email}</p>
                        )}
                      </div>

                      {/* Submit */}
                      <button
                        type="submit"
                        disabled={loading}
                        className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-accent py-4 text-sm font-bold text-white shadow-[0_0_28px_rgba(99,102,241,0.45)] transition hover:bg-accent/90 hover:shadow-[0_0_40px_rgba(99,102,241,0.6)] disabled:pointer-events-none disabled:opacity-60"
                      >
                        {loading ? (
                          <>
                            <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24" aria-hidden>
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                            </svg>
                            Sending your toolkit…
                          </>
                        ) : (
                          'Send Me The Free Guide →'
                        )}
                      </button>

                      <p className="text-center text-xs text-muted/55">
                        🔒 No spam, ever. Unsubscribe anytime. Your email is safe.
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </div>

            {/* Right: Book mockup */}
            <div className="hidden items-center justify-center lg:flex">
              <div className="relative flex flex-col items-center gap-8">
                <BookMockup />
                {/* Floating trust chips */}
                <div className="flex flex-wrap justify-center gap-3">
                  {[
                    { label: '10,000+ Readers', icon: '👥' },
                    { label: 'Completely Free', icon: '🎁' },
                    { label: 'Instant Delivery', icon: '⚡' },
                  ].map((chip) => (
                    <span
                      key={chip.label}
                      className="flex items-center gap-1.5 rounded-full border border-white/10 bg-surface/80 px-3 py-1.5 text-xs font-semibold text-muted backdrop-blur-sm"
                    >
                      <span aria-hidden>{chip.icon}</span>
                      {chip.label}
                    </span>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════
            BELOW FOLD
        ══════════════════════════════════════════════════════════ */}

        {/* ── Social proof strip ──────────────────────────────── */}
        <div className="border-y border-white/5 bg-surface/40 py-8">
          <div className="mx-auto flex max-w-lg flex-col items-center gap-3 px-5 text-center">
            <FiveStars />
            <p className="font-display text-2xl font-bold text-white sm:text-3xl">
              Join 10,000+ readers
            </p>
            <p className="text-sm text-muted">
              Affiliate marketers who get honest, tested strategies every week — no filler.
            </p>
          </div>
        </div>

        {/* ── Testimonials ────────────────────────────────────── */}
        <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <p className="text-center text-sm font-semibold uppercase tracking-widest text-glow">
            What readers say
          </p>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {testimonials.map((t) => (
              <figure
                key={t.name}
                className="flex flex-col gap-5 rounded-2xl border border-white/10 bg-surface/70 p-7"
              >
                <FiveStars />
                <blockquote className="flex-1 text-sm leading-relaxed text-muted">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="flex items-center gap-3">
                  <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold ${t.color}`}>
                    {t.initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{t.name}</p>
                    <p className="text-xs text-muted/70">{t.role}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* ── FAQ ─────────────────────────────────────────────── */}
        <section className="mx-auto max-w-2xl px-5 pb-24 sm:px-8">
          <p className="text-center text-sm font-semibold uppercase tracking-widest text-glow">
            Quick answers
          </p>
          <h2 className="mt-3 text-center font-display text-2xl font-bold text-white sm:text-3xl">
            Still have questions?
          </h2>
          <div className="mt-8 divide-y divide-white/5 rounded-2xl border border-white/10 bg-surface/60 px-6 sm:px-8">
            {faqs.map((item) => (
              <FaqItem key={item.q} item={item} />
            ))}
          </div>
        </section>

        {/* ── Footer bar ──────────────────────────────────────── */}
        <footer className="border-t border-white/5 px-5 py-6 text-center sm:px-8">
          <p className="text-xs text-muted/50">
            © {new Date().getFullYear()} Fintexx. All rights reserved.{' '}
            <Link to="/" className="transition hover:text-muted">
              ← Back to site
            </Link>
          </p>
        </footer>

      </main>
    </div>
  )
}
