import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const stats = [
  { value: 50,   suffix: '+', label: 'Tools Reviewed',      decimals: 0 },
  { value: 10,   suffix: 'K+', label: 'Monthly Readers',    decimals: 0 },
  { value: 5,    suffix: ' Yrs', label: 'Experience',       decimals: 0 },
  { value: 100,  suffix: '%', label: 'Independent',         decimals: 0 },
]

export function TrustStrip() {
  const sectionRef = useRef(null)

  useGSAP(
    () => {
      const section = sectionRef.current
      if (!section) return undefined

      const counterEls = section.querySelectorAll('.trust-counter')

      const st = ScrollTrigger.create({
        trigger: section,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          /** Fade the whole strip in */
          gsap.fromTo(
            section,
            { opacity: 0, y: 24 },
            { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
          )

          /** Count each number up */
          counterEls.forEach((el) => {
            const target = parseFloat(el.dataset.target)
            const proxy = { val: 0 }
            gsap.to(proxy, {
              val: target,
              duration: 1.8,
              ease: 'power2.out',
              delay: 0.3,
              onUpdate() {
                el.textContent = Math.round(proxy.val).toString()
              },
            })
          })
        },
      })

      return () => st.kill()
    },
    { scope: sectionRef },
  )

  return (
    <section
      id="trust"
      ref={sectionRef}
      className="border-y border-white/10 bg-white/[0.02] py-10 opacity-0 backdrop-blur-md sm:py-12"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <dl className="grid grid-cols-2 gap-y-8 gap-x-4 sm:grid-cols-4 sm:gap-x-8">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center gap-1 text-center"
            >
              <dt className="sr-only">{stat.label}</dt>
              <dd
                className="font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl"
                aria-label={`${stat.value}${stat.suffix} ${stat.label}`}
              >
                <span
                  className="trust-counter"
                  data-target={stat.value}
                >
                  {stat.value}
                </span>
                <span className="text-accent">{stat.suffix}</span>
              </dd>
              <dd className="text-sm font-medium text-muted">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
