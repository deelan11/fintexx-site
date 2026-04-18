import { useEffect, useRef } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { posts, CATEGORY_COLORS } from '../data/posts'

gsap.registerPlugin(ScrollTrigger)

/* ─── Recommended Tools ─────────────────────────────────────────── */
const recommendedTools = [
  {
    name:   'Ahrefs',
    desc:   'Best-in-class keyword research and backlink analysis for affiliate SEO.',
    badge:  'SEO',
    href:   '/resources',
    badgeClass: 'bg-glow/15 text-glow',
  },
  {
    name:   'ConvertKit',
    desc:   'Email marketing built for creators. My list runs on it — great affiliate commissions too.',
    badge:  'Email',
    href:   '/resources',
    badgeClass: 'bg-accent/15 text-accent',
  },
  {
    name:   'Thirsty Affiliates',
    desc:   'Cloak and track every affiliate link in one place. Essential for any WordPress affiliate site.',
    badge:  'Tracking',
    href:   '/resources',
    badgeClass: 'bg-emerald-500/15 text-emerald-400',
  },
]

/* ─── Reading Progress Bar ─────────────────────────────────────── */
function ProgressBar({ articleRef }) {
  const barRef = useRef(null)

  useEffect(() => {
    const article = articleRef.current
    const bar = barRef.current
    if (!article || !bar) return

    const st = ScrollTrigger.create({
      trigger: article,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate(self) {
        gsap.set(bar, { width: `${self.progress * 100}%` })
      },
    })

    return () => st.kill()
  }, [articleRef])

  return (
    <div
      className="fixed left-0 top-0 z-50 h-[3px] w-full bg-white/5"
      aria-hidden
    >
      <div
        ref={barRef}
        className="h-full w-0 bg-gradient-to-r from-accent to-glow"
        style={{ willChange: 'width' }}
      />
    </div>
  )
}

/* ─── Table of Contents ─────────────────────────────────────────── */
function TableOfContents({ headings }) {
  if (!headings?.length) return null

  return (
    <div className="rounded-2xl border border-white/10 bg-surface/60 p-5">
      <p className="text-xs font-semibold uppercase tracking-widest text-muted">
        Contents
      </p>
      <nav className="mt-4">
        <ol className="space-y-2">
          {headings.map((h, i) => (
            <li key={h.id}>
              <a
                href={`#${h.id}`}
                className="group flex items-start gap-2 text-sm text-muted transition-colors hover:text-white"
              >
                <span className="mt-px shrink-0 text-xs text-muted/40 group-hover:text-accent">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="leading-snug group-hover:text-white">
                  {h.text}
                </span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </div>
  )
}

/* ─── Affiliate Disclosure Box ──────────────────────────────────── */
function AffiliateDisclosure() {
  return (
    <div className="mt-5 rounded-2xl border border-accent/20 bg-accent/5 p-5">
      <div className="flex items-start gap-3">
        <span className="mt-0.5 shrink-0 text-accent" aria-hidden>
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M13 16h-1v-4h-1m1-4h.01M12 2a10 10 0 100 20A10 10 0 0012 2z"
            />
          </svg>
        </span>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">
            Disclosure
          </p>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            Some links on this page are affiliate links. I may earn a commission
            at no extra cost to you. I only recommend tools I personally use or
            have thoroughly tested.
          </p>
        </div>
      </div>
    </div>
  )
}

/* ─── Related Post Card ─────────────────────────────────────────── */
function RelatedCard({ post }) {
  const badgeClass = CATEGORY_COLORS[post.category] ?? 'bg-white/10 text-white'
  return (
    <Link
      to={`/blog/${post.slug}`}
      className="group flex gap-4 rounded-2xl border border-white/10 bg-surface/80 p-5 transition-colors hover:border-accent/40"
    >
      <img
        src={post.thumbnail}
        alt={post.title}
        loading="lazy"
        decoding="async"
        className="h-20 w-28 shrink-0 rounded-xl object-cover"
      />
      <div className="flex min-w-0 flex-col justify-between">
        <div>
          <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-semibold ${badgeClass}`}>
            {post.category}
          </span>
          <p className="mt-2 text-sm font-semibold leading-snug text-white transition group-hover:text-glow line-clamp-2">
            {post.title}
          </p>
        </div>
        <p className="mt-1 text-xs text-muted/70">{post.readTime}</p>
      </div>
    </Link>
  )
}

/* ─── Tool Card ─────────────────────────────────────────────────── */
function ToolCard({ tool }) {
  return (
    <Link
      to={tool.href}
      className="group flex flex-col gap-3 rounded-2xl border border-white/10 bg-surface/80 p-6 transition-colors hover:border-accent/40"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="font-display text-base font-bold text-white group-hover:text-glow transition">
          {tool.name}
        </span>
        <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${tool.badgeClass}`}>
          {tool.badge}
        </span>
      </div>
      <p className="text-sm leading-relaxed text-muted">{tool.desc}</p>
      <span className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-accent transition group-hover:text-glow">
        View Resource
        <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">→</span>
      </span>
    </Link>
  )
}

/* ─── Post Body ─────────────────────────────────────────────────── */
function PostBody({ content }) {
  return (
    <div
      className="prose-affiliate mt-10"
      dangerouslySetInnerHTML={{ __html: content }}
    />
  )
}

/* ─── Page ──────────────────────────────────────────────────────── */
export default function BlogPostTemplate() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const articleRef = useRef(null)

  const post = posts.find((p) => p.slug === slug)

  /** Redirect unknown slugs to /blog rather than rendering a broken page */
  useEffect(() => {
    if (!post) navigate('/blog', { replace: true })
  }, [post, navigate])

  if (!post) return null

  const related = posts
    .filter((p) => p.category === post.category && p.slug !== post.slug)
    .slice(0, 2)

  const badgeClass = CATEGORY_COLORS[post.category] ?? 'bg-white/10 text-white'

  return (
    <>
      <ProgressBar articleRef={articleRef} />

      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex gap-12">
          {/* ── Main column ─────────────────────────────────────── */}
          <div className="min-w-0 flex-1">
            {/* Back link */}
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-sm text-muted transition hover:text-white"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              All posts
            </Link>

            {/* Header */}
            <header className="mt-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${badgeClass}`}>
                  {post.category}
                </span>
                <span className="text-xs text-muted/70">
                  {post.date}&nbsp;·&nbsp;{post.readTime}
                </span>
              </div>
              <h1 className="mt-4 font-display text-3xl font-bold leading-snug tracking-tight text-white sm:text-4xl lg:text-[42px]">
                {post.title}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
                {post.excerpt}
              </p>
            </header>

            {/* Featured image */}
            <div className="mt-8 overflow-hidden rounded-2xl">
              <img
                src={post.thumbnail}
                alt={post.title}
                loading="eager"
                decoding="async"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>

            {/* Mobile ToC */}
            <div className="mt-8 xl:hidden">
              <TableOfContents headings={post.headings} />
              <AffiliateDisclosure />
            </div>

            {/* Post body */}
            <article ref={articleRef} className="max-w-[720px]">
              <PostBody content={post.content} />
            </article>

            {/* ── Recommended Tools ────────────────────────────── */}
            <section className="mt-16 max-w-[720px]">
              <div className="flex items-center gap-3">
                <span className="h-px flex-1 bg-white/10" aria-hidden />
                <h2 className="shrink-0 font-display text-xl font-bold text-white">
                  Recommended Tools
                </h2>
                <span className="h-px flex-1 bg-white/10" aria-hidden />
              </div>
              <p className="mt-2 text-sm text-muted">
                Tools I personally use and recommend — see the full list on{' '}
                <Link to="/resources" className="text-accent hover:text-glow">
                  Resources
                </Link>
                .
              </p>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {recommendedTools.map((tool) => (
                  <ToolCard key={tool.name} tool={tool} />
                ))}
              </div>
            </section>

            {/* ── Related Posts ─────────────────────────────────── */}
            {related.length > 0 && (
              <section className="mt-16 max-w-[720px]">
                <h2 className="font-display text-xl font-bold text-white">
                  Related Posts
                </h2>
                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {related.map((rp) => (
                    <RelatedCard key={rp.slug} post={rp} />
                  ))}
                </div>
              </section>
            )}

            {/* ── Email CTA ────────────────────────────────────── */}
            <div className="mt-16 max-w-[720px] rounded-2xl border border-accent/25 bg-accent/5 p-8 text-center">
              <p className="font-display text-xl font-bold text-white">
                Want the full affiliate toolkit?
              </p>
              <p className="mt-2 text-sm text-muted">
                Get my starter guide, spreadsheet, and recommended tools list — free.
              </p>
              <Link
                to="/free"
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-white shadow-[0_0_20px_rgba(99,102,241,0.4)] transition hover:bg-accent/90"
              >
                Get the Free Guide →
              </Link>
            </div>
          </div>

          {/* ── Sticky Sidebar (desktop only) ───────────────────── */}
          <aside className="hidden w-64 shrink-0 xl:block">
            <div className="sticky top-24 space-y-0">
              <TableOfContents headings={post.headings} />
              <AffiliateDisclosure />
            </div>
          </aside>
        </div>
      </div>
    </>
  )
}
