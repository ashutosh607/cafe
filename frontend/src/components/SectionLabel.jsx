import { useEffect, useRef } from 'react'
import { gsap } from '../hooks/useLenisGsap'

/**
 * Small uppercase editorial label with animated expanding horizontal line.
 */
export default function SectionLabel({
  text,
  light = false,
  centered = false,
  className = '',
}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      const label = el.querySelector('[data-label-text]')
      const line = el.querySelector('[data-label-line]')

      gsap.fromTo(
        label,
        { opacity: 0, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        }
      )

      if (line) {
        gsap.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.8,
            delay: 0.12,
            ease: 'expo.out',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          }
        )
      }
    }, ref)

    return () => ctx.revert()
  }, [])

  const textColor = light
    ? 'text-[var(--color-ink-dark-accent)]'
    : 'text-[var(--color-ink-light-accent)]'
  const lineColor = light
    ? 'bg-[var(--color-ink-dark-accent)]/60'
    : 'bg-[var(--color-ink-light-accent)]/50'

  return (
    <div
      ref={ref}
      className={`flex items-center gap-3 ${
        centered ? 'justify-center' : ''
      } ${className}`}
    >
      {centered && (
        <span
          data-label-line
          className={`h-px w-8 origin-right ${lineColor}`}
          aria-hidden="true"
        />
      )}
      <span
        data-label-text
        className={`text-[length:var(--text-eyebrow)] font-medium uppercase tracking-[0.22em] ${textColor}`}
      >
        {text}
      </span>
      <span
        data-label-line
        className={`h-px w-10 origin-left ${lineColor}`}
        aria-hidden="true"
      />
    </div>
  )
}
