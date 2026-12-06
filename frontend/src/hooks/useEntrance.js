import { useEffect, useRef } from 'react'
import { gsap } from './useLenisGsap'

/** Content stays visible without motion; matchMedia reverts when preferences change. */
export function useEntrance({ immediate = false } = {}) {
  const ref = useRef(null)
  useEffect(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const targets = ref.current?.querySelectorAll('[data-enter]')
      if (!targets?.length) return
      gsap.from(targets, {
        y: 24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        ...(immediate ? {} : { scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true } }),
      })
    }, ref)
    return () => media.revert()
  }, [immediate])
  return ref
}
