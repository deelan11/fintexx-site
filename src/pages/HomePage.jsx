import { Suspense, lazy } from 'react'
import { TrustStrip } from '../components/sections/TrustStrip'
import { FeaturedPosts } from '../components/sections/FeaturedPosts'
import { EmailCTABanner } from '../components/sections/EmailCTABanner'

const Hero = lazy(() =>
  import('../components/sections/Hero.jsx').then((m) => ({ default: m.Hero })),
)

const FAQ = lazy(() =>
  import('../components/sections/FAQ.jsx').then((m) => ({ default: m.FAQ })),
)

function SectionFallback() {
  return (
    <div
      className="flex min-h-[30vh] items-center justify-center border-b border-white/5 bg-primary"
      aria-hidden
    >
      <div className="h-10 w-10 animate-pulse rounded-full bg-accent/20" />
    </div>
  )
}

export default function HomePage() {
  return (
    <>
      {/* 1. Hero */}
      <Suspense fallback={<SectionFallback />}>
        <Hero />
      </Suspense>

      {/* 2. Trust Strip — stat counters */}
      <TrustStrip />

      {/* 3. Featured Blog Posts */}
      <FeaturedPosts />

      {/* 4. FAQ — affiliate-marketing specific */}
      <Suspense fallback={<SectionFallback />}>
        <FAQ />
      </Suspense>

      {/* 5. Email CTA Banner */}
      <EmailCTABanner />
    </>
  )
}
