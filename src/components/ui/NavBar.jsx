import { useEffect, useId, useState } from 'react'
import {
  AnimatePresence,
  motion as Motion,
  useReducedMotion,
} from 'framer-motion'
import { Link, NavLink, useNavigate } from 'react-router-dom'

const navLinks = [
  { to: '/',          label: 'Home',      exact: true },
  { to: '/blog',      label: 'Blog' },
  { to: '/about',     label: 'About' },
  { to: '/resources', label: 'Resources' },
]

/**
 * @param {object} props
 * @param {boolean}  props.scrolled
 * @param {string}  [props.logoSrc='/logo.svg']
 * @param {string}  [props.logoAlt='Fintexx']
 */
export function NavBar({ scrolled, logoSrc = '/logo.svg', logoAlt = 'Fintexx' }) {
  const menuId = useId()
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)
  const reduceMotion = useReducedMotion()

  /** Close mobile menu on body-overflow lock */
  useEffect(() => {
    if (!mobileOpen) return undefined
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [mobileOpen])

  const goTo = (path) => {
    setMobileOpen(false)
    navigate(path)
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[60] border-b transition-[background-color,backdrop-filter,border-color] duration-300 will-change-transform ${
          scrolled
            ? 'border-white/10 bg-primary/90 backdrop-blur-md'
            : 'border-transparent bg-transparent'
        }`}
      >
        <nav className="relative mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 sm:py-4">
          {/* Logo */}
          <Link
            to="/"
            className="flex shrink-0 items-center gap-2.5 rounded-lg"
            aria-label={`${logoAlt} — home`}
            onClick={() => setMobileOpen(false)}
          >
            <img
              src={logoSrc}
              alt=""
              width={40}
              height={40}
              decoding="async"
              className="h-9 w-9 shrink-0 rounded-lg border border-white/10 object-cover md:h-10 md:w-10"
            />
            <span className="font-display text-lg font-semibold tracking-tight text-white sm:text-xl">
              {logoAlt}
            </span>
          </Link>

          {/* Desktop centre links */}
          <ul className="pointer-events-none absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 md:flex md:items-center md:gap-8">
            {navLinks.map(({ to, label, exact }) => (
              <li key={to} className="pointer-events-auto">
                <NavLink
                  to={to}
                  end={exact}
                  className={({ isActive }) =>
                    `text-sm font-medium transition ${
                      isActive ? 'text-glow' : 'text-muted hover:text-white'
                    }`
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <div className="hidden shrink-0 md:block">
            <Link
              to="/free"
              className="inline-flex items-center gap-2 rounded-lg border-0 bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_20px_rgba(99,102,241,0.4)] transition hover:bg-accent/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-glow"
            >
              Get Freebie
              <span aria-hidden>→</span>
            </Link>
          </div>

          {/* Hamburger */}
          <button
            type="button"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white md:hidden"
            aria-expanded={mobileOpen}
            aria-controls={menuId}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileOpen((o) => !o)}
          >
            <span className="sr-only">Menu</span>
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </nav>
      </header>

      {/* Spacer so page content starts below fixed header */}
      <div className="h-[60px] sm:h-[68px]" aria-hidden />

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <Motion.div
            id={menuId}
            key="mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0.01 : 0.22 }}
            className="fixed inset-0 z-[70] bg-primary/95 backdrop-blur-md md:hidden"
          >
            <Motion.nav
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 16, opacity: 0 }}
              transition={{ duration: reduceMotion ? 0.01 : 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="flex h-full flex-col px-6 pb-10 pt-24 will-change-transform"
            >
              <ul className="flex flex-1 flex-col gap-2">
                {navLinks.map(({ to, label }, i) => (
                  <Motion.li
                    key={to}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: reduceMotion ? 0 : 0.04 * i,
                      duration: reduceMotion ? 0.01 : 0.25,
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => goTo(to)}
                      className="w-full rounded-xl px-4 py-4 text-left text-lg font-semibold text-white transition hover:bg-white/5"
                    >
                      {label}
                    </button>
                  </Motion.li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => goTo('/free')}
                className="mt-4 w-full rounded-lg bg-accent py-3.5 text-base font-semibold text-white shadow-[0_0_20px_rgba(99,102,241,0.4)] transition hover:bg-accent/90"
              >
                Get Freebie →
              </button>
            </Motion.nav>
          </Motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
