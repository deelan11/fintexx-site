import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/* ─── Data ──────────────────────────────────────────────────────── */
const promises = [
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Honest Reviews',
    desc: "If a tool is terrible, I'll tell you — even if it pays a higher commission than the alternatives.",
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
      </svg>
    ),
    title: 'No Pay-to-Play',
    desc: 'Rankings are never for sale. I never accept money to artificially inflate a recommendation.',
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15M14.25 3.104c.251.023.501.05.75.082M19.8 15l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.607L5 14.5m14.8.5l1.196 4.783M5 14.5L3.804 19.283M5 14.5l1.196 4.783M19.804 19.283a48.02 48.02 0 00-15.608 0" />
      </svg>
    ),
    title: 'Real Testing',
    desc: 'I actually use the software, run the campaigns, and measure the results before writing a single word.',
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
    title: 'Full Disclosure',
    desc: 'Every affiliate link is clearly marked. No hidden agendas, no undisclosed partnerships — ever.',
  },
]

const tools = [
  {
    name: 'Ahrefs',
    category: 'SEO',
    desc: 'The keyword research and backlink tool I use daily to find content opportunities that convert.',
    badgeClass: 'bg-glow/15 text-glow',
  },
  {
    name: 'ConvertKit',
    category: 'Email',
    desc: 'How I manage my email list and run automated sequences that generate affiliate income on autopilot.',
    badgeClass: 'bg-accent/15 text-accent',
  },
  {
    name: 'Thirsty Affiliates',
    category: 'Tracking',
    desc: 'The link manager that cloaks, tracks, and organises every affiliate link across the entire site.',
    badgeClass: 'bg-emerald-500/15 text-emerald-400',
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
          start: 'top 88%',
          once: true,
          onEnter: () => {
            gsap.fromTo(
              el,
              { opacity: 0, y: el.dataset.y ? parseInt(el.dataset.y) : 36 },
              {
                opacity: 1,
                y: 0,
                duration: 0.72,
                delay: el.dataset.delay ? parseFloat(el.dataset.delay) : 0,
                ease: 'power3.out',
              },
            )
          },
        })
        return () => st.kill()
      })
    },
    { scope: scopeRef },
  )
}

/* ─── Page ──────────────────────────────────────────────────────── */
export default function AboutPage() {
  const pageRef = useRef(null)
  useScrollReveal(pageRef)

  return (
    <main ref={pageRef} className="overflow-x-hidden pb-28">

      {/* ── Split Hero ─────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:items-center lg:gap-20">

          {/* Left: copy */}
          <div className="flex-1">
            <p className="reveal opacity-0 text-sm font-semibold uppercase tracking-widest text-glow">
              About This Site
            </p>
            <h1 className="reveal opacity-0 mt-4 font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl" data-delay="0.08">
              Most affiliate sites{' '}
              <span className="bg-gradient-to-r from-accent to-glow bg-clip-text text-transparent">
                are built on a lie.
              </span>
            </h1>
            <p className="reveal opacity-0 mt-6 text-lg leading-relaxed text-muted" data-delay="0.16">
              They recommend the product with the highest commission, regardless of
              whether it actually works. I built this site to do the exact opposite.
            </p>
            <div className="reveal opacity-0 mt-8 flex flex-wrap gap-4" data-delay="0.22">
              <Link
                to="/resources"
                className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-white shadow-[0_0_22px_rgba(99,102,241,0.4)] transition hover:bg-accent/90"
              >
                Browse Resources →
              </Link>
              <Link
                to="/free"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-transparent px-6 py-3 text-sm font-semibold text-white transition hover:border-white/35 hover:bg-white/5"
              >
                Get the Free Guide
              </Link>
            </div>
          </div>

          {/* Right: avatar */}
          <div className="reveal opacity-0 shrink-0" data-y="24">
            <div className="relative">
              {/* Glow ring */}
              <div
                className="absolute -inset-3 rounded-full bg-gradient-to-br from-accent/40 via-glow/20 to-transparent blur-2xl"
                aria-hidden
              />
              <div className="relative h-64 w-64 overflow-hidden rounded-full border-2 border-white/10 sm:h-72 sm:w-72 lg:h-80 lg:w-80">
                <img
                  src="https://ui-avatars.com/api/?name=Site+Owner&size=320&background=12121A&color=6366F1&bold=true&font-size=0.38"
                  alt="Site owner avatar"
                  className="h-full w-full object-cover"
                  decoding="async"
                />
              </div>
              {/* Floating stat badge */}
              <div className="absolute -bottom-3 -right-3 flex items-center gap-2 rounded-2xl border border-white/15 bg-surface/90 px-4 py-2.5 shadow-xl backdrop-blur-sm">
                <span className="font-display text-2xl font-bold text-white">5</span>
                <span className="text-xs leading-tight text-muted">
                  Years<br/>Testing Tools
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="border-t border-white/5" />

      {/* ── My Story ───────────────────────────────────────────── */}
      <section className="mx-auto max-w-[680px] px-4 py-20 sm:px-6 lg:py-24">
        <p className="reveal opacity-0 text-sm font-semibold uppercase tracking-widest text-glow">
          My Story
        </p>
        <h2 className="reveal opacity-0 mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl" data-delay="0.06">
          I wasted thousands before I figured out what actually works.
        </h2>
        <div className="reveal opacity-0 mt-6 space-y-5 text-base leading-[1.85] text-muted" data-delay="0.12">
          <p>
            When I started building online businesses five years ago, I wasted thousands
            of dollars on &ldquo;highly recommended&rdquo; tools that were actually garbage.
            I fell for the fake reviews and the pay-to-play rankings. I bought software
            I never needed, joined programs that paid pennies, and followed advice from
            people who hadn&rsquo;t run a real campaign in years.
          </p>
          <p>
            It wasn&rsquo;t until I stopped listening to the gurus and started rigorously
            testing software myself that my revenue actually scaled. I built a spreadsheet.
            I tracked everything. I ran split tests on my own email lists. And I started
            writing down what actually worked — for myself at first, and then for anyone
            who would read it.
          </p>
          <p>
            This is the resource I wish had existed when I started. Everything here is
            based on hands-on testing, real data, and actual experience running profitable
            campaigns — not theory, not recycled advice, and definitely not paid placements.
          </p>
        </div>

        {/* Inline stat row */}
        <dl className="reveal opacity-0 mt-12 grid grid-cols-3 gap-6 border-t border-white/5 pt-10" data-delay="0.08">
          {[
            { value: '50+',  label: 'Tools Reviewed' },
            { value: '10K+', label: 'Monthly Readers' },
            { value: '100%', label: 'Independent' },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-display text-2xl font-bold text-white sm:text-3xl">
                <span className="text-accent">{s.value}</span>
              </dd>
              <dd className="mt-1 text-xs font-medium text-muted">{s.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Divider */}
      <div className="border-t border-white/5" />

      {/* ── My Promise — 2×2 Grid ──────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
        <div className="text-center">
          <p className="reveal opacity-0 text-sm font-semibold uppercase tracking-widest text-glow">
            My Commitment
          </p>
          <h2 className="reveal opacity-0 mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl" data-delay="0.07">
            What I promise every reader
          </h2>
          <p className="reveal opacity-0 mx-auto mt-4 max-w-lg text-base text-muted" data-delay="0.13">
            Four commitments I hold myself to — publicly, on every post, with no exceptions.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {promises.map((p, i) => (
            <div
              key={p.title}
              className="reveal opacity-0 flex gap-5 rounded-2xl border border-white/10 bg-surface/70 p-7 transition-colors hover:border-accent/30"
              data-delay={`${i * 0.09}`}
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
                {p.icon}
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-white">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Divider */}
      <div className="border-t border-white/5" />

      {/* ── Recommended Tools Preview ──────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="reveal opacity-0 text-sm font-semibold uppercase tracking-widest text-glow">
              The Stack
            </p>
            <h2 className="reveal opacity-0 mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl" data-delay="0.07">
              Tools I actually use
            </h2>
          </div>
          <Link
            to="/resources"
            className="reveal opacity-0 shrink-0 text-sm font-semibold text-accent transition hover:text-glow"
          >
            See All Tools →
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {tools.map((tool, i) => (
            <Link
              key={tool.name}
              to="/resources"
              className="reveal opacity-0 group flex flex-col gap-4 rounded-2xl border border-white/10 bg-surface/80 p-6 transition-colors hover:border-accent/40"
              data-delay={`${i * 0.1}`}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-display text-lg font-bold text-white transition group-hover:text-glow">
                  {tool.name}
                </span>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${tool.badgeClass}`}>
                  {tool.category}
                </span>
              </div>
              <p className="flex-1 text-sm leading-relaxed text-muted">{tool.desc}</p>
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-accent transition group-hover:text-glow">
                View resource
                <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Closing CTA ────────────────────────────────────────── */}
      <section className="mx-auto max-w-3xl px-4 pb-4 sm:px-6">
        <div className="reveal opacity-0 rounded-2xl border border-accent/25 bg-accent/5 px-8 py-12 text-center">
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
            Stop guessing which tools actually work.
          </h2>
          <p className="mx-auto mt-4 max-w-md text-base text-muted">
            Grab my free starter guide to see the exact stack I use to run
            my business today — tested, ranked, and fully disclosed.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/free"
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(99,102,241,0.4)] transition hover:bg-accent/90 hover:shadow-[0_0_32px_rgba(99,102,241,0.55)]"
            >
              Get the Free Guide →
            </Link>
            <Link
              to="/resources"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-transparent px-7 py-3.5 text-sm font-semibold text-white transition hover:border-white/35 hover:bg-white/5"
            >
              Browse Resources
            </Link>
          </div>
        </div>
      </section>

    </main>
  )
}
