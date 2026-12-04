import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { gsap } from '../../hooks/useLenisGsap'
import { siteConfig } from '../../data/siteConfig'

export default function HeroSection({ introReady = true }) {
  const sectionRef = useRef(null)
  const bgRef = useRef(null)
  const contentRef = useRef(null)
  const ctaRef = useRef(null)
  const scrollIndRef = useRef(null)

  const fgLeftCupRef = useRef(null)
  const fgLeftCroissantRef = useRef(null)
  const fgRightIcedRef = useRef(null)
  const fgRightSandwichRef = useRef(null)
  const fgRightBrownieRef = useRef(null)

  // Entrance timeline + ScrollTrigger scrub
  useEffect(() => {
    if (!introReady) return
    const section = sectionRef.current
    if (!section) return

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      const lines = section.querySelectorAll('.hero-line-inner')
      const eyebrow = section.querySelector('[data-hero-eyebrow]')
      const subtitle = section.querySelector('[data-hero-subtitle]')

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.fromTo(
        bgRef.current,
        { scale: 1.1, opacity: 0.4 },
        { scale: 1.02, opacity: 1, duration: 1.3 }
      )
        .fromTo(
          [
            fgLeftCroissantRef.current,
            fgLeftCupRef.current,
            fgRightIcedRef.current,
            fgRightSandwichRef.current,
            fgRightBrownieRef.current,
          ],
          { y: 45, opacity: 0, scale: 0.94 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 1.0,
            stagger: 0.08,
            ease: 'power3.out',
          },
          '-=0.95'
        )
        .fromTo(
          eyebrow,
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
          '-=0.85'
        )
        .fromTo(
          lines,
          { yPercent: 108, opacity: 0.01 },
          { yPercent: 0, opacity: 1, duration: 0.85, stagger: 0.1 },
          '-=0.7'
        )
        .fromTo(
          subtitle,
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65 },
          '-=0.55'
        )
        .fromTo(
          ctaRef.current,
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
          '-=0.45'
        )
        .fromTo(
          scrollIndRef.current,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.5 },
          '-=0.3'
        )

      // Scroll-scrubbed 3D depth separation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.8,
        },
      })

      scrollTl
        .to(bgRef.current, { scale: 1.12, yPercent: 8, ease: 'none' }, 0)
        .to(contentRef.current, { y: -70, opacity: 0.15, ease: 'none' }, 0)
        .to(
          fgLeftCupRef.current,
          { y: -90, x: -24, rotation: -3, ease: 'none' },
          0
        )
        .to(
          fgLeftCroissantRef.current,
          { y: -55, x: -35, rotation: -2, ease: 'none' },
          0
        )
        .to(
          fgRightIcedRef.current,
          { y: -65, x: 24, rotation: 2.5, ease: 'none' },
          0
        )
        .to(
          fgRightSandwichRef.current,
          { y: -100, x: 30, rotation: 3, ease: 'none' },
          0
        )
        .to(
          fgRightBrownieRef.current,
          { y: -50, x: 18, rotation: -2, ease: 'none' },
          0
        )
    }, sectionRef)

    return () => ctx.revert()
  }, [introReady])

  // Desktop-only mouse pointer 3D parallax
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    if (!canHover || prefersReduced) return

    const bgX = gsap.quickTo(bgRef.current, 'x', { duration: 0.9, ease: 'power3.out' })
    const bgY = gsap.quickTo(bgRef.current, 'y', { duration: 0.9, ease: 'power3.out' })

    const cupX = gsap.quickTo(fgLeftCupRef.current, 'x', { duration: 0.7, ease: 'power3.out' })
    const cupY = gsap.quickTo(fgLeftCupRef.current, 'y', { duration: 0.7, ease: 'power3.out' })
    const cupRot = gsap.quickTo(fgLeftCupRef.current, 'rotation', { duration: 0.8, ease: 'power3.out' })

    const croisX = gsap.quickTo(fgLeftCroissantRef.current, 'x', { duration: 0.8, ease: 'power3.out' })
    const croisY = gsap.quickTo(fgLeftCroissantRef.current, 'y', { duration: 0.8, ease: 'power3.out' })

    const icedX = gsap.quickTo(fgRightIcedRef.current, 'x', { duration: 0.85, ease: 'power3.out' })
    const icedY = gsap.quickTo(fgRightIcedRef.current, 'y', { duration: 0.85, ease: 'power3.out' })

    const sandX = gsap.quickTo(fgRightSandwichRef.current, 'x', { duration: 0.7, ease: 'power3.out' })
    const sandY = gsap.quickTo(fgRightSandwichRef.current, 'y', { duration: 0.7, ease: 'power3.out' })
    const sandRot = gsap.quickTo(fgRightSandwichRef.current, 'rotation', { duration: 0.8, ease: 'power3.out' })

    const brownX = gsap.quickTo(fgRightBrownieRef.current, 'x', { duration: 0.75, ease: 'power3.out' })
    const brownY = gsap.quickTo(fgRightBrownieRef.current, 'y', { duration: 0.75, ease: 'power3.out' })

    const onMove = (e) => {
      const rect = section.getBoundingClientRect()
      const nx = (e.clientX - rect.left) / rect.width - 0.5
      const ny = (e.clientY - rect.top) / rect.height - 0.5

      bgX(-nx * 14)
      bgY(-ny * 10)

      croisX(nx * 20)
      croisY(ny * 14)

      cupX(nx * 36)
      cupY(ny * 22)
      cupRot(nx * 3.5)

      icedX(nx * 24)
      icedY(ny * 16)

      sandX(nx * 38)
      sandY(ny * 24)
      sandRot(-nx * 3.5)

      brownX(nx * 28)
      brownY(ny * 18)
    }

    const onLeave = () => {
      bgX(0); bgY(0)
      croisX(0); croisY(0)
      cupX(0); cupY(0); cupRot(0)
      icedX(0); icedY(0)
      sandX(0); sandY(0); sandRot(0)
      brownX(0); brownY(0)
    }

    section.addEventListener('mousemove', onMove)
    section.addEventListener('mouseleave', onLeave)
    return () => {
      section.removeEventListener('mousemove', onMove)
      section.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="perspective-scene relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-[#171612] pt-24 pb-16"
    >
      {/* Background Café Table */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          ref={bgRef}
          src="/images/hero-table-bg.png"
          alt="Warm rustic wooden café table at Slowhour Café"
          loading="eager"
          decoding="sync"
          className="h-full w-full object-cover object-center will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#171612]/70 via-[#171612]/45 to-[#171612]/85" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(23,22,18,0.25)_0%,rgba(23,22,18,0.72)_100%)]" />
      </div>

      {/* Layered Foreground Food Objects (Desktop & Tablet Composition) */}
      <div className="pointer-events-none absolute inset-0 hidden sm:block">
        {/* Far-left Croissant */}
        <div
          ref={fgLeftCroissantRef}
          className="absolute bottom-[16%] left-[2%] w-40 md:w-52 lg:left-[4%] lg:w-64 will-change-transform"
        >
          <img
            src="/images/croissant.png"
            alt=""
            className="h-auto w-full rounded-sm object-cover shadow-[0_24px_48px_rgba(0,0,0,0.65)] ring-1 ring-[#F4EFE6]/10"
          />
        </div>

        {/* Near-left Cappuccino */}
        <div
          ref={fgLeftCupRef}
          className="absolute bottom-[7%] left-[14%] w-36 md:w-44 lg:left-[18%] lg:w-52 will-change-transform"
        >
          <img
            src="/images/cappuccino.png"
            alt=""
            className="h-auto w-full rounded-sm object-cover shadow-[0_28px_55px_rgba(0,0,0,0.75)] ring-1 ring-[#F4EFE6]/15"
          />
        </div>

        {/* Back-right Iced Coffee */}
        <div
          ref={fgRightIcedRef}
          className="absolute top-[22%] right-[14%] w-28 md:w-36 lg:right-[16%] lg:w-40 will-change-transform"
        >
          <img
            src="/images/iced-coffee.png"
            alt=""
            className="h-auto w-full rounded-sm object-cover shadow-[0_24px_48px_rgba(0,0,0,0.65)] ring-1 ring-[#F4EFE6]/10"
          />
        </div>

        {/* Front-right Grilled Sandwich */}
        <div
          ref={fgRightSandwichRef}
          className="absolute bottom-[8%] right-[12%] w-44 md:w-56 lg:right-[14%] lg:w-64 will-change-transform"
        >
          <img
            src="/images/grilled-sandwich.png"
            alt=""
            className="h-auto w-full rounded-sm object-cover shadow-[0_28px_55px_rgba(0,0,0,0.75)] ring-1 ring-[#F4EFE6]/15"
          />
        </div>

        {/* Far-right Chocolate Brownie */}
        <div
          ref={fgRightBrownieRef}
          className="absolute bottom-[19%] right-[2%] w-36 md:w-44 lg:right-[3%] lg:w-52 will-change-transform"
        >
          <img
            src="/images/chocolate-brownie.png"
            alt=""
            className="h-auto w-full rounded-sm object-cover shadow-[0_24px_48px_rgba(0,0,0,0.65)] ring-1 ring-[#F4EFE6]/10"
          />
        </div>
      </div>

      {/* Center Editorial Content */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto max-w-3xl px-5 text-center will-change-transform"
      >
        <div
          data-hero-eyebrow
          className="mb-5 flex items-center justify-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em] text-[#B28A62]"
        >
          <span className="h-px w-8 bg-[#B28A62]/50" aria-hidden="true" />
          <span>{siteConfig.hero.eyebrow}</span>
          <span className="h-px w-8 bg-[#B28A62]/50" aria-hidden="true" />
        </div>

        <h1 className="font-serif text-4xl font-normal leading-[1.06] tracking-tight text-[#FAF7F2] sm:text-6xl lg:text-[72px]">
          <span className="line-mask">
            <span className="line-mask-inner hero-line-inner">
              {siteConfig.hero.headingLine1}
            </span>
          </span>
          <span className="line-mask">
            <span className="line-mask-inner hero-line-inner">
              {siteConfig.hero.headingLine2}
            </span>
          </span>
        </h1>

        <p
          data-hero-subtitle
          className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-[#F4EFE6]/85 sm:text-base"
        >
          {siteConfig.hero.subtitle}
        </p>

        {/* Mobile Food Strip (Clean, Non-Overlapping) */}
        <div className="mt-8 grid grid-cols-3 gap-2.5 sm:hidden">
          <img
            src="/images/cappuccino.png"
            alt="Cappuccino"
            className="aspect-square w-full object-cover ring-1 ring-[#F4EFE6]/15"
          />
          <img
            src="/images/grilled-sandwich.png"
            alt="Grilled Sandwich"
            className="aspect-square w-full object-cover ring-1 ring-[#F4EFE6]/15"
          />
          <img
            src="/images/chocolate-brownie.png"
            alt="Chocolate Brownie"
            className="aspect-square w-full object-cover ring-1 ring-[#F4EFE6]/15"
          />
        </div>

        <div ref={ctaRef} className="mt-8">
          <Link
            to={siteConfig.hero.ctaTo}
            className="group inline-flex items-center gap-2.5 bg-[#795437] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#FAF7F2] transition-all duration-300 hover:bg-[#8E6544] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B28A62]"
          >
            <span>{siteConfig.hero.ctaLabel}</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        ref={scrollIndRef}
        className="relative z-10 mt-10 flex flex-col items-center gap-1.5 text-[10px] uppercase tracking-[0.25em] text-[#F4EFE6]/65 sm:absolute sm:bottom-6"
      >
        <span>Scroll Down</span>
        <ChevronDown className="h-4 w-4 animate-bounce text-[#B28A62]" />
      </div>
    </section>
  )
}
