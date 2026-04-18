import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { Scene } from '../3d/Scene'
import { HeroShapes } from '../3d/HeroShapes'

export function Hero() {
  const containerRef = useRef(null)

  useGSAP(
    () => {
      const targets = containerRef.current?.querySelectorAll('.hero-reveal')
      if (!targets?.length) return

      gsap.fromTo(
        targets,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.14,
          ease: 'power3.out',
        },
      )

      return () => {
        if (containerRef.current) {
          gsap.killTweensOf(
            containerRef.current.querySelectorAll('.hero-reveal'),
          )
        }
      }
    },
    { scope: containerRef },
  )

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-primary pt-20 pb-16 lg:pb-0"
    >
      {/* Soft background glow */}
      <div
        className="pointer-events-none absolute left-[40%] top-[40%] z-[1] h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(99,102,241,0.15)_0%,rgba(244,114,182,0.05)_45%,transparent_70%)] blur-3xl"
        aria-hidden
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-8">
        
        {/* Left: Copy */}
        <div className="flex flex-col items-start pt-10 text-left">
          <div className="hero-reveal opacity-0">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold uppercase tracking-widest text-white backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Affiliate Marketing
            </span>
            <h1 className="mt-8 font-display text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl xl:text-[80px]">
              Find the tools that{' '}
              <br className="hidden sm:block" />
              <span className="bg-gradient-to-r from-accent via-pink-400 to-glow bg-clip-text text-transparent">
                grow your income.
              </span>
            </h1>
          </div>

          <p className="hero-reveal mt-6 max-w-[500px] text-lg leading-relaxed text-muted opacity-0">
            Honest reviews, tested strategies, and the exact resources I use —
            no fluff. Build a profitable affiliate business with confidence.
          </p>

          <div className="hero-reveal mt-10 flex flex-wrap items-center gap-4 opacity-0">
            <Link
              to="/free"
              className="inline-flex items-center gap-2 rounded-xl border-0 bg-white px-8 py-3.5 text-base font-bold text-primary shadow-[0_0_28px_rgba(255,255,255,0.2)] transition hover:scale-105 hover:bg-white/90"
            >
              Get the Free Guide
              <span aria-hidden>→</span>
            </Link>
            <Link
              to="/resources"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-8 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition hover:bg-white/10"
            >
              Browse Resources
            </Link>
          </div>
          
          {/* Trust strip inline */}
          <div className="hero-reveal mt-12 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 border-t border-white/10 pt-6 opacity-0">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <img
                  key={i}
                  src={`https://i.pravatar.cc/100?img=${i + 10}`}
                  alt=""
                  className="h-10 w-10 rounded-full border-2 border-primary object-cover"
                />
              ))}
            </div>
            <div className="text-sm">
              <div className="flex items-center gap-1 text-amber-400">
                {'★★★★★'.split('').map((star, i) => <span key={i}>{star}</span>)}
              </div>
              <p className="text-muted mt-0.5">Joined by 10,000+ readers</p>
            </div>
          </div>
        </div>

        {/* Right: 3D Scene / Bento Box */}
        <div className="hero-reveal relative flex h-[500px] w-full items-center justify-center opacity-0 lg:h-[800px]">
          {/* Abstract glass card backing */}
          <div className="absolute right-0 top-1/2 h-[90%] w-[100%] lg:w-[90%] -translate-y-1/2 rounded-[40px] border border-white/5 bg-white/[0.02] shadow-2xl backdrop-blur-2xl" />
          
          {/* 3D Canvas wrapper */}
          <div className="absolute inset-0 z-10">
            <Scene className="h-full w-full">
              <HeroShapes />
            </Scene>
          </div>

          {/* Floating UI cards */}
          <div className="absolute -left-2 sm:-left-6 top-1/4 z-20 flex animate-[bounce_6s_ease-in-out_infinite] items-center gap-4 rounded-2xl border border-white/10 bg-surface/80 p-4 shadow-xl backdrop-blur-xl">
            <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
              <svg className="h-5 w-5 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <div>
              <p className="text-[10px] sm:text-xs text-muted">Monthly Revenue</p>
              <p className="font-display text-base sm:text-lg font-bold text-white">$12,450.00</p>
            </div>
          </div>

          <div className="absolute right-0 sm:-right-4 bottom-1/4 z-20 flex animate-[bounce_7s_ease-in-out_infinite_reverse] items-center gap-4 rounded-2xl border border-white/10 bg-surface/80 p-4 shadow-xl backdrop-blur-xl">
            <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-accent/20 text-accent">
              <svg className="h-5 w-5 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </div>
            <div>
              <p className="text-[10px] sm:text-xs text-muted">Active Campaigns</p>
              <p className="font-display text-base sm:text-lg font-bold text-white">14 Running</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
