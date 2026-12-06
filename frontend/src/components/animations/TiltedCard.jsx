import { useEffect, useRef } from 'react'
import { gsap } from '../../hooks/useLenisGsap'

/**
 * React Bits-inspired 3D TiltedCard using GSAP quickTo interpolation.
 * Active on fine-pointer desktop devices; automatically disabled on touch and reduced-motion.
 */
export default function TiltedCard({
  children,
  className = '',
  maxTilt = 6,
  scaleOnHover = 1.015,
}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!canHover || reduced) return

    gsap.set(el, { transformPerspective: 950, transformStyle: 'preserve-3d' })
    const rotX = gsap.quickTo(el, 'rotationX', { duration: 0.45, ease: 'power3.out' })
    const rotY = gsap.quickTo(el, 'rotationY', { duration: 0.45, ease: 'power3.out' })
    const sc = gsap.quickTo(el, 'scale', { duration: 0.4, ease: 'power3.out' })

    const onMove = (e) => {
      const rect = el.getBoundingClientRect()
      const nx = (e.clientX - rect.left) / rect.width - 0.5
      const ny = (e.clientY - rect.top) / rect.height - 0.5
      rotX(-ny * maxTilt * 2)
      rotY(nx * maxTilt * 2)
      sc(scaleOnHover)
    }

    const onLeave = () => {
      rotX(0)
      rotY(0)
      sc(1)
    }

    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', onLeave)
    return () => {
      el.removeEventListener('mousemove', onMove)
      el.removeEventListener('mouseleave', onLeave)
    }
  }, [maxTilt, scaleOnHover])

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  )
}
