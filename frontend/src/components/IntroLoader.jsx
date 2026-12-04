import { useEffect, useRef, useState } from 'react'
import { gsap } from '../hooks/useLenisGsap'
import CoffeeCupIcon from './CoffeeCupIcon'
import { siteConfig } from '../data/siteConfig'

/**
 * Short 0.95s charcoal intro curtain on initial site visit.
 * Reveals the homepage with a vertical mask transition and never blocks route changes.
 */
export default function IntroLoader({ onComplete }) {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const [done, setDone] = useState(prefersReduced)
  const overlayRef = useRef(null)
  const logoRef = useRef(null)

  useEffect(() => {
    if (prefersReduced) {
      onComplete?.()
      return
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setDone(true)
          onComplete?.()
        },
      })

      tl.fromTo(
        logoRef.current,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' }
      )
        .to(logoRef.current, {
          opacity: 0,
          y: -12,
          duration: 0.3,
          delay: 0.2,
          ease: 'power2.in',
        })
        .to(
          overlayRef.current,
          {
            clipPath: 'inset(0% 0% 100% 0%)',
            duration: 0.55,
            ease: 'expo.inOut',
          },
          '-=0.1'
        )
    }, overlayRef)

    return () => ctx.revert()
  }, [onComplete, prefersReduced])

  if (done) return null

  return (
    <div
      ref={overlayRef}
      style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#171612] text-[#F4EFE6]"
      aria-hidden="true"
    >
      <div ref={logoRef} className="flex flex-col items-center gap-3">
        <CoffeeCupIcon className="h-9 w-9 text-[#B28A62]" />
        <span className="font-serif text-2xl tracking-wide text-[#FAF7F2]">
          {siteConfig.name}
        </span>
      </div>
    </div>
  )
}
