import { Link } from 'react-router-dom'

const footerLinks = [
  { to: '/',          label: 'Home' },
  { to: '/blog',      label: 'Blog' },
  { to: '/about',     label: 'About' },
  { to: '/resources', label: 'Resources' },
  { to: '/free',      label: 'Get Freebie' },
]

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-surface/50 py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <Link
            to="/"
            className="font-display text-lg font-semibold tracking-tight text-white transition hover:text-glow"
          >
            Fintexx
          </Link>
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {footerLinks.map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className={`text-sm transition ${
                      label === 'Get Freebie'
                        ? 'font-semibold text-accent hover:text-glow'
                        : 'text-muted hover:text-white'
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="mt-8 text-xs text-muted/60">
          © {new Date().getFullYear()} Fintexx. All rights reserved. · Affiliate
          disclosures apply — see individual pages for details.
        </p>
      </div>
    </footer>
  )
}
