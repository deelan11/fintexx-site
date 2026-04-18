import { useId, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function EmailCTABanner() {
  const formId = useId()
  const navigate = useNavigate()
  const sectionRef = useRef(null)
  const [email, setEmail] = useState('')
  const [focused, setFocused] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useGSAP(
    () => {
      const section = sectionRef.current
      if (!section) return undefined

      const st = ScrollTrigger.create({
        trigger: section,
        start: 'top 82%',
        once: true,
        onEnter: () => {
          gsap.fromTo(
            section.querySelectorAll('.cta-reveal'),
            { opacity: 0, y: 32 },
            { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out' },
          )
        },
      })

      return () => st.kill()
    },
    { scope: sectionRef },
  )

  const handleSubmit = (e) => {
    e.preventDefault()
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    if (!valid) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    setLoading(true)
    window.setTimeout(() => {
      navigate('/free', { state: { prefillEmail: email.trim() } })
    }, 400)
  }

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-y border-white/10 bg-white/[0.02] py-20 text-center backdrop-blur-md sm:px-6 lg:py-28"
    >
      {/* Subtle background glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(99,102,241,0.18)_0%,transparent_70%)] blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto max-w-2xl px-4">
        <p className="cta-reveal text-sm font-semibold uppercase tracking-widest text-glow opacity-0">
          Free Toolkit
        </p>
        <h2 className="cta-reveal mt-3 font-display text-3xl font-bold tracking-tight text-white opacity-0 sm:text-4xl md:text-5xl">
          Want My Exact Affiliate Toolkit?
        </h2>
        <p className="cta-reveal mx-auto mt-5 max-w-lg text-base leading-relaxed text-muted opacity-0 sm:text-lg">
          Get the tools list, starter guide, and email templates I actually use
          — delivered free, straight to your inbox.
        </p>

        <form
          id={formId}
          onSubmit={handleSubmit}
          noValidate
          className="cta-reveal mt-10 opacity-0"
          aria-label="Email sign-up form"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-center">
            <div className="relative w-full sm:max-w-sm">
              <div
                className={`absolute -inset-[2px] rounded-xl transition-all duration-300 ${
                  focused
                    ? 'bg-gradient-to-r from-accent to-glow opacity-80 blur-[2px]'
                    : 'opacity-0'
                }`}
                aria-hidden
              />
              <input
                id={`${formId}-email`}
                type="email"
                autoComplete="email"
                required
                value={email}
                placeholder="your@email.com"
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (error) setError('')
                }}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                className="relative z-[1] w-full rounded-xl border border-white/15 bg-primary/80 px-5 py-3.5 text-base text-white placeholder:text-muted/50 outline-none transition-[border-color] focus:border-accent/50"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-base font-semibold text-white shadow-[0_0_22px_rgba(99,102,241,0.4)] transition hover:bg-accent/90 hover:shadow-[0_0_32px_rgba(99,102,241,0.55)] disabled:pointer-events-none disabled:opacity-60"
            >
              {loading ? 'One moment…' : 'Send It To Me'}
            </button>
          </div>

          {error && (
            <p className="mt-2 text-sm text-red-400" role="alert">
              {error}
            </p>
          )}
          <p className="mt-4 text-xs text-muted/60">
            No spam. Unsubscribe any time.
          </p>
        </form>
      </div>
    </section>
  )
}
