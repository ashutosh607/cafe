import { useEffect, useRef } from 'react'
import { gsap } from '../../hooks/useLenisGsap'

/**
 * React Bits-inspired SplitText masked word/line reveal powered by GSAP ScrollTrigger.
 * Keeps content immediately visible when prefers-reduced-motion is enabled.
 */
export default function SplitTextReveal({
  text,
  as: Tag = 'h2',
  className = '',
  id,
  immediate = false,
  delay = 0,
}) {
  const ref = useRef(null)
  const words = typeof text === 'string' ? text.split(' ') : []

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const targets = el.querySelectorAll('[data-split-word]')
      if (!targets.length) return

      gsap.fromTo(
        targets,
        { yPercent: 110, opacity: 0.01, rotateZ: 1.5 },
        {
          yPercent: 0,
          opacity: 1,
          rotateZ: 0,
          duration: 0.85,
          stagger: 0.055,
          delay,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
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
    }, ref)

    return () => media.revert()
  }, [delay, immediate, text])

  return (
    <Tag ref={ref} id={id} className={className}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden align-bottom mr-[0.24em] last:mr-0"
        >
          <span data-split-word className="inline-block will-change-transform">
            {word}
          </span>
        </span>
      ))}
    </Tag>
  )
}
