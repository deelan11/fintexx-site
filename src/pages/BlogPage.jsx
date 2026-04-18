import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion as Motion } from 'framer-motion'
import { posts, CATEGORIES, CATEGORY_COLORS } from '../data/posts'

/* ─── Card ─────────────────────────────────────────────────────── */
function PostCard({ post }) {
  const badgeClass =
    CATEGORY_COLORS[post.category] ?? 'bg-white/10 text-white'

  return (
    <Motion.article
      layout
      key={post.slug}
      initial={{ opacity: 0, scale: 0.94, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.92 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-surface/80 transition-colors hover:border-accent/45"
    >
      {/* Thumbnail */}
      <div className="relative aspect-[16/9] overflow-hidden bg-surface">
        <img
          src={post.thumbnail}
          alt={post.title}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Category badge overlay */}
        <span
          className={`absolute left-3 top-3 inline-flex rounded-full px-2.5 py-1 text-xs font-semibold backdrop-blur-sm ${badgeClass}`}
        >
          {post.category}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <h2 className="font-display text-lg font-bold leading-snug text-white transition-colors group-hover:text-glow line-clamp-2">
          {post.title}
        </h2>
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted line-clamp-2">
          {post.excerpt}
        </p>

        <div className="mt-5 flex items-center justify-between gap-2">
          <span className="text-xs text-muted/70">
            {post.date}&nbsp;·&nbsp;{post.readTime}
          </span>
          <Link
            to={`/blog/${post.slug}`}
            className="inline-flex items-center gap-1 text-sm font-semibold text-accent transition-colors hover:text-glow"
            aria-label={`Read ${post.title}`}
          >
            Read
            <span
              aria-hidden
              className="inline-block transition-transform group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
        </div>
      </div>
    </Motion.article>
  )
}

/* ─── Category tab ──────────────────────────────────────────────── */
function Tab({ label, active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
        active
          ? 'text-white'
          : 'text-muted hover:text-white'
      }`}
    >
      {active && (
        <Motion.span
          layoutId="tab-pill"
          className="absolute inset-0 rounded-full bg-accent/20 ring-1 ring-accent/40"
          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
        />
      )}
      <span className="relative">{label}</span>
    </button>
  )
}

/* ─── Page ──────────────────────────────────────────────────────── */
export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const cat = activeCategory === 'All' ? null : activeCategory
    const q = query.trim().toLowerCase()
    return posts.filter((p) => {
      const matchesCat = !cat || p.category === cat
      const matchesQuery = !q || p.title.toLowerCase().includes(q)
      return matchesCat && matchesQuery
    })
  }, [activeCategory, query])

  return (
    <main className="mx-auto max-w-6xl px-4 pb-28 sm:px-6">
      {/* ── Page hero ─────────────────────────────────────────────── */}
      <header className="border-b border-white/5 py-16 text-center sm:py-20">
        <p className="text-sm font-semibold uppercase tracking-widest text-glow">
          The Blog
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Affiliate marketing insights,{' '}
          <span className="bg-gradient-to-r from-accent to-glow bg-clip-text text-transparent">
            no fluff
          </span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base text-muted sm:text-lg">
          Guides, tool reviews, income reports, and strategies I actually use.
        </p>
      </header>

      {/* ── Controls ──────────────────────────────────────────────── */}
      <div className="sticky top-[72px] z-20 -mx-4 flex flex-col gap-4 border-b border-white/5 bg-primary/90 px-4 py-4 backdrop-blur-md sm:-mx-6 sm:px-6 md:flex-row md:items-center md:justify-between">
        {/* Category tabs */}
        <nav
          className="flex flex-wrap items-center gap-1"
          aria-label="Category filter"
        >
          {CATEGORIES.map((cat) => (
            <Tab
              key={cat}
              label={cat}
              active={activeCategory === cat}
              onClick={() => setActiveCategory(cat)}
            />
          ))}
        </nav>

        {/* Search */}
        <div className="relative w-full md:max-w-xs">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted/60">
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-4.35-4.35M17 11A6 6 0 111 11a6 6 0 0116 0z"
              />
            </svg>
          </span>
          <input
            type="search"
            placeholder="Search posts…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search blog posts"
            className="w-full rounded-xl border border-white/15 bg-surface/80 py-2.5 pl-9 pr-4 text-sm text-white placeholder:text-muted/50 outline-none transition focus:border-accent/50 focus:ring-1 focus:ring-accent/30"
          />
        </div>
      </div>

      {/* ── Grid ──────────────────────────────────────────────────── */}
      <div className="mt-8">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center gap-3 py-24 text-center text-muted">
            <svg
              className="h-10 w-10 opacity-40"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
              aria-hidden
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
              />
            </svg>
            <p className="text-lg font-semibold text-white">No posts found</p>
            <p className="text-sm">Try a different category or search term.</p>
          </div>
        ) : (
          <Motion.div
            layout
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </AnimatePresence>
          </Motion.div>
        )}
      </div>

      {/* ── Result count ──────────────────────────────────────────── */}
      {filtered.length > 0 && (
        <p
          className="mt-8 text-center text-sm text-muted/60"
          aria-live="polite"
          role="status"
        >
          Showing {filtered.length} of {posts.length} posts
        </p>
      )}
    </main>
  )
}
