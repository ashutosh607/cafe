import { useEffect, useRef } from 'react'

/**
 * Lightweight IntersectionObserver scroll-reveal hook.
 * Staggers `[data-reveal]` children by 80ms with zero layout shift,
 * and disables motion when `prefers-reduced-motion: reduce` is active.
 */
export function useScrollReveal(staggerMs = 80) {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const items = Array.from(container.querySelectorAll('[data-reveal]'))
    if (!items.length) return

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (prefersReduced) {
      for (const item of items) {
        item.classList.add('is-visible')
      }
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          items.forEach((item, index) => {
            item.style.transitionDelay = `${index * staggerMs}ms`
            item.classList.add('is-visible')
          })
          observer.disconnect()
          break
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
    )

    observer.observe(container)

    return () => observer.disconnect()
  }, [staggerMs])

  return containerRef
}
