import { useEffect, useId, useRef, useState } from 'react'

const faqs = [
  {
    q: 'How do you make money from this site?',
    a: "This site earns through affiliate commissions — when you click a link and make a purchase, I may earn a small fee at no extra cost to you. I only recommend tools and products I've personally used or thoroughly vetted. Every post discloses affiliate relationships clearly.",
  },
  {
    q: 'Are your reviews honest?',
    a: "Yes — completely. Affiliate income only works long-term if readers trust the recommendations. I cover genuine pros and cons, include alternatives where relevant, and will always say when something isn't worth your money. I've turned down sponsorships for tools I don't believe in.",
  },
  {
    q: 'How do I get started with affiliate marketing?',
    a: "Start with a niche you understand, pick one traffic channel (usually SEO or social), and join 2–3 relevant affiliate programs. Don't try to do everything at once. My free starter kit walks you through a practical 30-day roadmap — grab it at the link above.",
  },
  {
    q: 'What tools do you personally use?',
    a: "My core stack: a lightweight WordPress or Webflow site, Ahrefs for keyword research, ConvertKit for email, and a couple of niche-specific trackers for link management. The full list is on my Resources page, updated quarterly.",
  },
  {
    q: 'Is the free guide really free?',
    a: "Yes — no credit card, no hidden checkout. You enter your email and the guide lands in your inbox. You'll also get my weekly newsletter with strategy breakdowns. You can unsubscribe from the newsletter any time, but the guide is yours to keep regardless.",
  },
]

function FaqItem({ item, isOpen, onToggle }) {
  const panelId = useId()
  const contentRef = useRef(null)
  const [maxHeight, setMaxHeight] = useState('0px')

  useEffect(() => {
    const el = contentRef.current
    if (!el) return
    setMaxHeight(isOpen ? `${el.scrollHeight}px` : '0px')
  }, [isOpen])

  return (
    <div className="rounded-2xl border border-white/10 bg-surface/50 transition-colors hover:border-white/15">
      <button
        type="button"
        id={`${panelId}-trigger`}
        aria-expanded={isOpen}
        aria-controls={`${panelId}-panel`}
        className="flex w-full items-center gap-4 px-5 py-5 text-left outline-none focus-visible:ring-2 focus-visible:ring-accent/60 sm:px-6"
        onClick={onToggle}
      >
        <span className="flex-1 font-display text-base font-semibold text-white sm:text-lg">
          {item.q}
        </span>
        <span
          className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-primary/60 transition-transform duration-300 ease-out ${
            isOpen ? 'rotate-45' : ''
          }`}
          aria-hidden
        >
          <span className="absolute h-0.5 w-4 rounded-full bg-white" />
          <span className="absolute h-4 w-0.5 rounded-full bg-white" />
        </span>
      </button>
      <div
        id={`${panelId}-panel`}
        role="region"
        aria-labelledby={`${panelId}-trigger`}
        className="overflow-hidden transition-[max-height] duration-[400ms] ease-in-out"
        style={{ maxHeight }}
      >
        <div ref={contentRef} className="px-5 pb-5 sm:px-6 sm:pb-6">
          <p className="border-t border-white/5 pt-4 text-sm leading-relaxed text-muted sm:text-base">
            {item.a}
          </p>
        </div>
      </div>
    </div>
  )
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState(-1)

  return (
    <section id="faq" className="border-b border-white/5 py-24 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-3xl px-4">
        <div className="text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-glow">
            FAQ
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Questions I get asked most
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted">
            Transparency about how this site works and how to get started.
          </p>
        </div>
        <div className="mt-12 space-y-3 text-left sm:mt-14">
          {faqs.map((item, i) => (
            <FaqItem
              key={item.q}
              item={item}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
