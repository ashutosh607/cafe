import { useEffect, useRef } from 'react'
import { gsap } from '../hooks/useLenisGsap'

/**
 * Editorial heading with line-by-line masked reveal.
 * Pass lines as an array of strings for crisp masked entrance.
 */
export default function RevealHeading({
  lines = [],
  as: Tag = 'h2',
  className = '',
  delay = 0,
  immediate = false,
}) {
  const containerRef = useRef(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      const inners = el.querySelectorAll('.line-mask-inner')
      gsap.fromTo(
        inners,
        { yPercent: 108, opacity: 0.01 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          delay,
          ease: 'power3.out',
          ...(immediate
            ? {}
            : {
                scrollTrigger: {
                  trigger: el,
                  start: 'top 86%',
                  once: true,
                },
              }),
        }
      )
    }, containerRef)

    return () => ctx.revert()
  }, [delay, immediate, lines])

  return (
    <Tag ref={containerRef} className={className}>
      {lines.map((line, i) => (
        <span key={i} className="line-mask">
          <span className="line-mask-inner">{line}</span>
        </span>
      ))}
    </Tag>
  )
}
