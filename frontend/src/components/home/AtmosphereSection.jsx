import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { gsap } from '../../hooks/useLenisGsap'
import { siteConfig } from '../../data/siteConfig'
import SectionLabel from '../SectionLabel'
import RevealHeading from '../RevealHeading'

/**
 * Full-bleed immersive café atmosphere scene with slow camera-like push-in
 * and gentle horizontal drift as the user scrolls.
 */
export default function AtmosphereSection() {
  const sectionRef = useRef(null)
  const bgRef = useRef(null)
  const overlayRef = useRef(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bgRef.current,
        { scale: 1.0, xPercent: -2 },
        {
          scale: 1.12,
          xPercent: 2,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        }
      )

      gsap.fromTo(
        overlayRef.current,
        { opacity: 0.72 },
        {
          opacity: 0.48,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'center center',
            scrub: 0.8,
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[540px] sm:min-h-[620px] flex items-center overflow-hidden bg-[#171612] text-[#FAF7F2]"
    >
      {/* Background Push-in Photography */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          ref={bgRef}
          src="/images/cafe-atmosphere.webp"
          alt="Cosy brick and timber interior of Slowhour Café with warm Edison bulb lighting and guests at wooden tables"
          loading="lazy"
          className="h-full w-full object-cover will-change-transform"
        />
        <div
          ref={overlayRef}
          className="absolute inset-0 bg-gradient-to-r from-[#171612] via-[#171612]/75 to-[#171612]/30"
        />
      </div>

      {/* Editorial Copy */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 py-16 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:px-12 lg:py-24">
        <div className="max-w-lg">
          <SectionLabel text={siteConfig.atmosphere.eyebrow} light />

          <RevealHeading
            lines={['Your Favourite', 'Little Corner']}
            className="mt-5 font-serif text-4xl font-normal leading-[1.08] text-[#FAF7F2] sm:text-5xl lg:text-[56px]"
          />

          <p className="mt-6 text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--color-ink-dark-body)]">
            {siteConfig.atmosphere.body}
          </p>

          <div className="mt-8">
            <Link
              to={siteConfig.atmosphere.ctaTo}
              className="group inline-flex items-center gap-2.5 bg-[#795437] px-6 py-3 text-[length:var(--text-eyebrow)] font-medium uppercase tracking-[0.16em] text-[#FAF7F2] transition-all duration-300 hover:bg-[#8E6544] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ink-dark-accent)]"
            >
              <span>{siteConfig.atmosphere.ctaLabel}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Short "slow hour" Overlay Line */}
        <div className="w-fit border border-[#E6C18E]/30 bg-[#171612]/80 px-5 py-3 backdrop-blur-sm">
          <p className="font-serif text-lg italic tracking-wide text-[var(--color-ink-dark-heading)] sm:text-xl">
            “Unhurried by design.”
          </p>
        </div>
      </div>
    </section>
  )
}
