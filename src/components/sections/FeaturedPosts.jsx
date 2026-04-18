import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const posts = [
  {
    slug: 'affiliate-marketing-101',
    category: 'Getting Started',
    categoryColor: 'bg-accent/15 text-accent',
    title: 'Affiliate Marketing 101: How to Start Earning Online',
    excerpt:
      'A clear breakdown of how affiliate marketing works, the commission models to know, and the fastest ways to pick a niche that actually converts.',
  },
  {
    slug: 'best-affiliate-networks',
    category: 'Tools',
    categoryColor: 'bg-glow/15 text-glow',
    title: 'The 10 Best Affiliate Networks for Beginners in 2026',
    excerpt:
      'Ranked by payout reliability, niche variety, and approval speed — so you can start earning without wasting weeks on bad programs.',
  },
  {
    slug: 'email-list-building',
    category: 'Email',
    categoryColor: 'bg-emerald-500/15 text-emerald-400',
    title: 'How to Build an Email List That Actually Buys',
    excerpt:
      'Lead magnets, opt-in pages, and nurture sequences — the playbook top affiliates use to own their audience instead of renting it.',
  },
]

function PostCard({ post, index }) {
  return (
    <article
      className="post-card group flex flex-col rounded-2xl border border-white/5 bg-white/[0.02] p-7 opacity-0 shadow-lg backdrop-blur-xl transition-[border-color,box-shadow] will-change-transform hover:border-white/20 hover:shadow-[0_0_30px_rgba(255,255,255,0.05)]"
      style={{ '--index': index }}
    >
      <span
        className={`inline-flex w-fit rounded-full px-3 py-1 text-xs font-semibold ${post.categoryColor}`}
      >
        {post.category}
      </span>
      <h3 className="mt-4 font-display text-lg font-bold leading-snug text-white transition-colors group-hover:text-glow sm:text-xl">
        {post.title}
      </h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
        {post.excerpt}
      </p>
      <Link
        to="/blog"
        className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-accent transition-colors hover:text-glow"
      >
        Read More
        <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">
          →
        </span>
      </Link>
    </article>
  )
}

export function FeaturedPosts() {
  const sectionRef = useRef(null)

  useGSAP(
    () => {
      const section = sectionRef.current
      if (!section) return undefined

      const cards = section.querySelectorAll('.post-card')
      const headerEls = section.querySelectorAll('.posts-reveal')

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          once: true,
        },
      })

      tl.fromTo(
        headerEls,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.55, stagger: 0.08, ease: 'power2.out' },
      )

      tl.fromTo(
        cards,
        { opacity: 0, y: 48 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.14,
          ease: 'power3.out',
        },
        '-=0.25',
      )

      return () => {
        tl.scrollTrigger?.kill()
        tl.kill()
      }
    },
    { scope: sectionRef },
  )

  return (
    <section
      ref={sectionRef}
      id="featured-posts"
      className="border-b border-white/5 bg-primary py-24 sm:px-6 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="posts-reveal text-sm font-semibold uppercase tracking-widest text-glow opacity-0">
              The Blog
            </p>
            <h2 className="posts-reveal mt-2 font-display text-3xl font-bold tracking-tight text-white opacity-0 sm:text-4xl md:text-5xl">
              Latest From The Blog
            </h2>
          </div>
          <Link
            to="/blog"
            className="posts-reveal shrink-0 text-sm font-semibold text-accent opacity-0 transition hover:text-glow"
          >
            View all articles →
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, i) => (
            <PostCard key={post.slug} post={post} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
