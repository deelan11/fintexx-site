import { useEffect, useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { resources, RESOURCE_CATEGORIES, CATEGORY_COLORS } from '../data/resources'

gsap.registerPlugin(ScrollTrigger)

/* ─── Star Rating ────────────────────────────────────────────────── */
function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => {
        const filled = rating >= i + 1
        const half   = !filled && rating >= i + 0.5
        return (
          <svg
            key={i}
            className={`h-3.5 w-3.5 ${filled ? 'text-amber-400' : half ? 'text-amber-400/60' : 'text-white/15'}`}
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        )
      })}
      <span className="ml-1.5 text-xs font-medium text-muted">{rating}/5</span>
    </div>
  )
}

/* ─── "Why I Recommend" accordion ───────────────────────────────── */
function WhyAccordion({ text }) {
  const [open, setOpen] = useState(false)
  const [maxHeight, setMaxHeight] = useState('0px')
  const contentRef = useRef(null)

  useEffect(() => {
    const el = contentRef.current
    if (!el) return
    setMaxHeight(open ? `${el.scrollHeight}px` : '0px')
  }, [open])

  return (
    <div className="mt-4 border-t border-white/5 pt-4">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between gap-2 rounded text-left text-xs font-semibold uppercase tracking-wider text-muted/70 outline-none transition hover:text-muted focus-visible:ring-1 focus-visible:ring-accent/50"
        aria-expanded={open}
      >
        <span>Why I recommend this</span>
        <span
          className={`inline-block transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
          aria-hidden
        >
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </span>
      </button>
      <div
        className="overflow-hidden transition-[max-height] duration-300 ease-in-out"
        style={{ maxHeight }}
      >
        <p ref={contentRef} className="mt-3 text-xs leading-relaxed text-muted/80">
          {text}
        </p>
      </div>
    </div>
  )
}

/* ─── Logo placeholder ──────────────────────────────────────────── */
function LogoBadge({ letter, color, size = 'md' }) {
  const sz = size === 'lg'
    ? 'h-14 w-14 text-2xl'
    : 'h-10 w-10 text-lg'
  return (
    <div className={`flex shrink-0 items-center justify-center rounded-xl font-display font-bold ${sz} ${color}`}>
      {letter}
    </div>
  )
}

/* ─── Featured card ─────────────────────────────────────────────── */
function FeaturedCard({ tool }) {
  const badgeClass = CATEGORY_COLORS[tool.category] ?? 'bg-white/10 text-white'

  return (
    <article className="flex flex-col gap-6 rounded-2xl border border-accent/40 bg-surface/80 p-7 shadow-[0_0_28px_rgba(99,102,241,0.12)] transition-[border-color,box-shadow] hover:border-accent/70 hover:shadow-[0_0_40px_rgba(99,102,241,0.22)] sm:flex-row">
      {/* Left */}
      <div className="flex shrink-0 flex-col items-start gap-3">
        <LogoBadge letter={tool.logoLetter} color={tool.logoColor} size="lg" />
        {tool.badge && (
          <span className="inline-flex rounded-full border border-accent/40 bg-accent/10 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-accent">
            {tool.badge}
          </span>
        )}
      </div>

      {/* Right */}
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex flex-wrap items-center gap-2.5">
          <h3 className="font-display text-xl font-bold text-white">{tool.name}</h3>
          <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${badgeClass}`}>
            {tool.category}
          </span>
        </div>
        <StarRating rating={tool.rating} />
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
          {tool.description}
        </p>
        <WhyAccordion text={tool.whyRecommend} />
        <a
          href={tool.affiliateUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex w-fit items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_18px_rgba(99,102,241,0.35)] transition hover:bg-accent/90 hover:shadow-[0_0_26px_rgba(99,102,241,0.5)]"
        >
          Visit Site
          <span aria-hidden>→</span>
        </a>
      </div>
    </article>
  )
}

/* ─── Regular card ──────────────────────────────────────────────── */
function ResourceCard({ tool }) {
  const badgeClass = CATEGORY_COLORS[tool.category] ?? 'bg-white/10 text-white'

  return (
    <article className="flex flex-col rounded-2xl border border-white/10 bg-surface/80 p-6 transition-colors hover:border-accent/35">
      <div className="flex items-start justify-between gap-3">
        <LogoBadge letter={tool.logoLetter} color={tool.logoColor} />
        <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ${badgeClass}`}>
          {tool.category}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <h3 className="font-display text-base font-bold text-white">{tool.name}</h3>
        {tool.badge && (
          <span className="rounded-full border border-white/20 bg-white/5 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-muted">
            {tool.badge}
          </span>
        )}
      </div>

      <StarRating rating={tool.rating} />

      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted line-clamp-2">
        {tool.description}
      </p>

      <WhyAccordion text={tool.whyRecommend} />

      <a
        href={tool.affiliateUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-accent transition hover:text-glow"
      >
        Visit Site
        <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">→</span>
      </a>
    </article>
  )
}

/* ─── Category Tab ──────────────────────────────────────────────── */
function Tab({ label, active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative pb-3 text-sm font-semibold transition-colors ${
        active ? 'text-white' : 'text-muted hover:text-white'
      }`}
    >
      {label}
      {active && (
        <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-gradient-to-r from-accent to-glow" />
      )}
    </button>
  )
}

/* ─── "How I Choose" step ───────────────────────────────────────── */
const selectionSteps = [
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15M14.25 3.104c.251.023.501.05.75.082M19.8 15l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.607L5 14.5m14.8.5l1.196 4.783M5 14.5L3.804 19.283" />
      </svg>
    ),
    step: '01',
    title: 'I use it first',
    desc: "I don't write about tools I haven't actually paid for and used in a real campaign. If I can't speak from experience, it doesn't make the list.",
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
      </svg>
    ),
    step: '02',
    title: 'I measure it',
    desc: "Opinions without data are just vibes. I track metrics that matter to affiliates — deliverability rates, SEO ranking improvements, conversion uplift — before forming a verdict.",
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.745 3.745 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.745 3.745 0 013.296-1.043A3.745 3.745 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.745 3.745 0 013.296 1.043 3.745 3.745 0 011.043 3.296A3.745 3.745 0 0121 12z" />
      </svg>
    ),
    step: '03',
    title: 'I rank it honestly',
    desc: "Commission rate has zero influence on my rating. A tool that pays 40% but underdelivers will get a lower rating than a tool that pays 10% and genuinely moves the needle.",
  },
]

/* ─── Scroll-reveal helper ──────────────────────────────────────── */
function useScrollReveal(scopeRef) {
  useGSAP(
    () => {
      const targets = scopeRef.current?.querySelectorAll('.reveal')
      if (!targets?.length) return undefined

      targets.forEach((el) => {
        const st = ScrollTrigger.create({
          trigger: el,
          start: 'top 90%',
          once: true,
          onEnter: () =>
            gsap.fromTo(
              el,
              { opacity: 0, y: 32 },
              {
                opacity: 1,
                y: 0,
                duration: 0.68,
                delay: el.dataset.delay ? parseFloat(el.dataset.delay) : 0,
                ease: 'power3.out',
              },
            ),
        })
        return () => st.kill()
      })
    },
    { scope: scopeRef },
  )
}

/* ─── Page ──────────────────────────────────────────────────────── */
export default function ResourcesPage() {
  const [activeCategory, setActiveCategory] = useState('All')
  const pageRef = useRef(null)
  useScrollReveal(pageRef)

  const featured = resources.filter(
    (r) => r.featured && (activeCategory === 'All' || r.category === activeCategory),
  )
  const regular = resources.filter(
    (r) => !r.featured && (activeCategory === 'All' || r.category === activeCategory),
  )

  return (
    <main ref={pageRef} className="pb-28">

      {/* ── Header ─────────────────────────────────────────────── */}
      <header className="border-b border-white/5 bg-primary px-4 py-16 text-center sm:px-6 sm:py-20">
        {/* Disclosure badge */}
        <div className="reveal opacity-0 inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-xs font-semibold text-amber-400">
          <svg className="h-3.5 w-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2} aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M12 2a10 10 0 100 20A10 10 0 0012 2z" />
          </svg>
          Affiliate Disclosure: Some links earn me a commission at no extra cost to you
        </div>

        <h1 className="reveal opacity-0 mt-6 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl" data-delay="0.07">
          Tools I Actually Use &amp;{' '}
          <span className="bg-gradient-to-r from-accent to-glow bg-clip-text text-transparent">
            Recommend
          </span>
        </h1>
        <p className="reveal opacity-0 mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg" data-delay="0.13">
          Every tool here has been personally tested. Ratings reflect real
          experience — commission rates have zero influence on where anything ranks.
        </p>
      </header>

      {/* ── Category tabs ───────────────────────────────────────── */}
      <div className="sticky top-[72px] z-20 border-b border-white/5 bg-primary/90 px-4 backdrop-blur-md sm:px-6">
        <div className="mx-auto max-w-6xl">
          <nav
            className="flex items-center gap-6 overflow-x-auto pb-px scrollbar-none"
            aria-label="Category filter"
          >
            {RESOURCE_CATEGORIES.map((cat) => (
              <Tab
                key={cat}
                label={cat}
                active={activeCategory === cat}
                onClick={() => setActiveCategory(cat)}
              />
            ))}
          </nav>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">

        {/* ── Featured / Top Picks ──────────────────────────────── */}
        {featured.length > 0 && (
          <section className="mt-12">
            <div className="reveal opacity-0 mb-6 flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-accent">
                <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20" aria-hidden>
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                Top Picks
              </span>
              <span className="text-sm text-muted">
                {featured.length} featured tool{featured.length !== 1 ? 's' : ''}
              </span>
            </div>
            <div className="space-y-5">
              {featured.map((tool, i) => (
                <div key={tool.name} className="reveal opacity-0" data-delay={`${i * 0.08}`}>
                  <FeaturedCard tool={tool} />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ── Regular Grid ──────────────────────────────────────── */}
        {regular.length > 0 && (
          <section className={featured.length > 0 ? 'mt-14' : 'mt-12'}>
            {featured.length > 0 && (
              <h2 className="reveal opacity-0 mb-6 font-display text-xl font-bold text-white">
                More Tools
              </h2>
            )}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {regular.map((tool, i) => (
                <div key={tool.name} className="reveal opacity-0" data-delay={`${i * 0.07}`}>
                  <ResourceCard tool={tool} />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Empty state */}
        {featured.length === 0 && regular.length === 0 && (
          <div className="flex flex-col items-center gap-3 py-32 text-center text-muted">
            <p className="text-lg font-semibold text-white">No tools in this category yet</p>
            <p className="text-sm">Check back soon — or browse all tools above.</p>
          </div>
        )}

        {/* ── How I Choose ──────────────────────────────────────── */}
        <section className="mt-24 border-t border-white/5 pt-20">
          <div className="text-center">
            <p className="reveal opacity-0 text-sm font-semibold uppercase tracking-widest text-glow">
              My Process
            </p>
            <h2 className="reveal opacity-0 mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl" data-delay="0.07">
              How I choose what to recommend
            </h2>
            <p className="reveal opacity-0 mx-auto mt-4 max-w-lg text-base text-muted" data-delay="0.13">
              Three non-negotiable steps every tool goes through before it makes
              this page — no shortcuts.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {selectionSteps.map((s, i) => (
              <div
                key={s.step}
                className="reveal opacity-0 relative flex flex-col gap-5 rounded-2xl border border-white/10 bg-surface/70 p-7"
                data-delay={`${i * 0.1}`}
              >
                <span className="absolute right-6 top-6 font-display text-5xl font-bold text-white/5 select-none">
                  {s.step}
                </span>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
                  {s.icon}
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-white">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Closing disclosure */}
          <p className="reveal opacity-0 mt-10 text-center text-xs text-muted/50">
            Affiliate links are used on this page. I earn a small commission if you purchase through them, at no cost to you.
            All opinions are independent and based on personal testing.
          </p>
        </section>

      </div>
    </main>
  )
}
