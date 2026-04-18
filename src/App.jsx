import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react'
import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

import { NavBar } from './components/ui/NavBar'
import { Footer } from './components/sections/Footer'
import { SmoothScrollProvider } from './context/SmoothScrollContext'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const HomePage        = lazy(() => import('./pages/HomePage.jsx'))
const BlogPage        = lazy(() => import('./pages/BlogPage.jsx'))
const BlogPostTemplate = lazy(() => import('./pages/BlogPostTemplate.jsx'))
const AboutPage       = lazy(() => import('./pages/AboutPage.jsx'))
const ResourcesPage   = lazy(() => import('./pages/ResourcesPage.jsx'))
const OptInPage       = lazy(() => import('./pages/OptInPage.jsx'))

function PageFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="h-10 w-10 animate-pulse rounded-full bg-accent/20" />
    </div>
  )
}

/**
 * Inner layout that has access to useLocation so it can kill
 * ScrollTrigger instances on every route change.
 */
function AppLayout({ navScrolled }) {
  const location = useLocation()

  useEffect(() => {
    /** Kill all ScrollTrigger instances whenever the page changes */
    ScrollTrigger.getAll().forEach((t) => t.kill())
    /** Scroll to top of new page */
    window.scrollTo({ top: 0, behavior: 'instant' })
    /** Refresh after a frame so new sections have mounted */
    const raf = requestAnimationFrame(() => {
      ScrollTrigger.refresh()
    })
    return () => cancelAnimationFrame(raf)
  }, [location.pathname])

  /** /free is a standalone conversion page — no NavBar or Footer chrome */
  const isOptIn = location.pathname === '/free'

  return (
    <div className="flex min-h-screen flex-col bg-primary">
      {!isOptIn && (
        <NavBar scrolled={navScrolled} logoSrc="/logo.svg" logoAlt="Fintexx" />
      )}
      <div className="flex flex-1 flex-col">
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path="/"            element={<HomePage />} />
            <Route path="/blog"        element={<BlogPage />} />
            <Route path="/blog/:slug"  element={<BlogPostTemplate />} />
            <Route path="/about"       element={<AboutPage />} />
            <Route path="/resources"   element={<ResourcesPage />} />
            <Route path="/free"        element={<OptInPage />} />
            {/* Fallback */}
            <Route path="*"            element={<HomePage />} />
          </Routes>
        </Suspense>
      </div>
      {!isOptIn && <Footer />}
    </div>
  )
}

function App() {
  const lenisRef = useRef(null)
  const refreshTimer = useRef(null)
  const [navScrolled, setNavScrolled] = useState(false)

  const scrollToHash = useCallback((hash) => {
    const id = hash.startsWith('#') ? hash.slice(1) : hash
    const el = document.getElementById(id)
    if (!el) return
    const lenis = lenisRef.current
    if (lenis) {
      lenis.scrollTo(el, { offset: -88, duration: 1.05 })
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const lenis = new Lenis({
      autoRaf: false,
      smoothWheel: !reduced,
      lerp: reduced ? 1 : 0.1,
      anchors: !reduced,
    })
    lenisRef.current = lenis

    lenis.on('scroll', ScrollTrigger.update)

    const debouncedRefresh = () => {
      if (refreshTimer.current) clearTimeout(refreshTimer.current)
      refreshTimer.current = window.setTimeout(() => {
        ScrollTrigger.refresh()
        refreshTimer.current = null
      }, 280)
    }
    lenis.on('scroll', debouncedRefresh)
    lenis.on('scroll', () => setNavScrolled(lenis.scroll > 80))

    const ticker = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(ticker)
    gsap.ticker.lagSmoothing(0)

    ScrollTrigger.refresh()

    const onResize = () => ScrollTrigger.refresh()
    window.addEventListener('resize', onResize)

    return () => {
      window.removeEventListener('resize', onResize)
      if (refreshTimer.current) clearTimeout(refreshTimer.current)
      gsap.ticker.remove(ticker)
      lenis.destroy()
      lenisRef.current = null
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

  return (
    <SmoothScrollProvider value={{ scrollToHash }}>
      <BrowserRouter>
        <AppLayout navScrolled={navScrolled} scrollToHash={scrollToHash} />
      </BrowserRouter>
    </SmoothScrollProvider>
  )
}

export default App
