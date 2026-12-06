import { useEffect, useRef } from 'react'
import { gsap } from '../hooks/useLenisGsap'

/**
 * Rectangular photographic frame with clip-path entrance, subtle scale-down (1.12 -> 1),
 * and smooth scroll-based parallax inside its container.
 */
export default function ParallaxImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  parallaxSpeed = 12,
  delay = 0,
  priority = false,
}) {
  const wrapperRef = useRef(null)
  const imgRef = useRef(null)

  useEffect(() => {
    const wrapper = wrapperRef.current
    const img = imgRef.current
    if (!wrapper || !img) return
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        wrapper,
        { clipPath: 'inset(12% 0% 0% 0%)', opacity: 0.2 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          opacity: 1,
          duration: 1.05,
          delay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: wrapper,
            start: 'top 88%',
            once: true,
          },
        }
      )

      gsap.fromTo(
        img,
        { scale: 1.12 + parallaxSpeed / 100 },
        {
          scale: 1.04 + parallaxSpeed / 100,
          duration: 1.2,
          delay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: wrapper,
            start: 'top 88%',
            once: true,
          },
        }
      )

      if (parallaxSpeed !== 0) {
        gsap.fromTo(
          img,
          { yPercent: -parallaxSpeed / 2 },
          {
            yPercent: parallaxSpeed / 2,
            ease: 'none',
            scrollTrigger: {
              trigger: wrapper,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          }
        )
      }
    }, wrapperRef)

    return () => media.revert()
  }, [delay, parallaxSpeed, src])

  return (
    <div ref={wrapperRef} className={`overflow-hidden ${className}`}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        className={`h-full w-full object-cover will-change-transform ${imgClassName}`}
      />
    </div>
  )
}
