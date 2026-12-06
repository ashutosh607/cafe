import { useEffect, useRef } from 'react'
import { gsap } from '../../hooks/useLenisGsap'

/**
 * React Bits-inspired BlurText entrance using GSAP ScrollTrigger.
 */
export default function BlurText({
  children,
  as: Tag = 'p',
  className = '',
  delay = 0,
}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 14, filter: 'blur(6px)' },
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 0.85,
          delay,
          ease: 'power3.out',
          clearProps: 'transform,opacity,filter',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        }
      )
    }, ref)

    return () => media.revert()
  }, [delay])

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  )
}
