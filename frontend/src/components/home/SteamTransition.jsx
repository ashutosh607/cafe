import { useEffect, useRef } from 'react'
import { gsap } from '../../hooks/useLenisGsap'

/**
 * Signature Coffee Steam Transition between Hero and Our Story.
 * Uses multi-layered soft wispy steam on a lightweight offscreen-pausing canvas
 * plus scroll-scrubbed opacity/drift. Automatically simplifies on reduced motion.
 */
export default function SteamTransition() {
  const containerRef = useRef(null)
  const canvasRef = useRef(null)
  const layer1Ref = useRef(null)
  const layer2Ref = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas) return

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    if (prefersReduced) return

    // GSAP scroll-scrubbed steam drift
    const ctx = gsap.context(() => {
      gsap.fromTo(
        layer1Ref.current,
        { yPercent: 18, opacity: 0.25, scale: 0.96 },
        {
          yPercent: -22,
          opacity: 0.85,
          scale: 1.08,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.9,
          },
        }
      )

      gsap.fromTo(
        layer2Ref.current,
        { yPercent: 28, opacity: 0.15, scale: 1 },
        {
          yPercent: -35,
          opacity: 0.7,
          scale: 1.14,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.2,
          },
        }
      )
    }, containerRef)

    // Lightweight organic steam particles on canvas (pauses when offscreen)
    const c = canvas.getContext('2d')
    let rafId = null
    let isVisible = false

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = container.offsetWidth * dpr
      canvas.height = container.offsetHeight * dpr
      c.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const puffs = Array.from({ length: 16 }, (_, i) => ({
      x: (i / 16) * container.offsetWidth + Math.random() * 80,
      y: container.offsetHeight * (0.4 + Math.random() * 0.6),
      r: 70 + Math.random() * 110,
      vy: 0.25 + Math.random() * 0.35,
      vx: (Math.random() - 0.5) * 0.25,
      alpha: 0.04 + Math.random() * 0.05,
      phase: Math.random() * Math.PI * 2,
    }))

    const render = () => {
      if (!isVisible) return
      const w = container.offsetWidth
      const h = container.offsetHeight
      c.clearRect(0, 0, w, h)

      for (const p of puffs) {
        p.y -= p.vy
        p.x += p.vx + Math.sin(p.y * 0.015 + p.phase) * 0.3
        if (p.y < -p.r) {
          p.y = h + p.r * 0.6
          p.x = Math.random() * w
        }

        const grad = c.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r)
        grad.addColorStop(0, `rgba(244, 239, 230, ${p.alpha})`)
        grad.addColorStop(0.55, `rgba(244, 239, 230, ${p.alpha * 0.45})`)
        grad.addColorStop(1, 'rgba(244, 239, 230, 0)')

        c.fillStyle = grad
        c.beginPath()
        c.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        c.fill()
      }

      rafId = requestAnimationFrame(render)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting
        if (isVisible && !rafId) {
          rafId = requestAnimationFrame(render)
        } else if (!isVisible && rafId) {
          cancelAnimationFrame(rafId)
          rafId = null
        }
      },
      { threshold: 0.01 }
    )
    observer.observe(container)

    return () => {
      ctx.revert()
      observer.disconnect()
      window.removeEventListener('resize', resize)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none relative -mt-20 h-36 w-full overflow-hidden bg-gradient-to-b from-[#171612] via-[#2A231C]/70 to-[#F4EFE6] sm:-mt-28 sm:h-48"
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Soft CSS Steam Wisps */}
      <div
        ref={layer1Ref}
        className="absolute -bottom-10 left-[8%] h-48 w-[42%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(250,247,242,0.42)_0%,rgba(244,239,230,0)_72%)] blur-2xl will-change-transform"
      />
      <div
        ref={layer2Ref}
        className="absolute -bottom-12 right-[10%] h-52 w-[45%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(250,247,242,0.38)_0%,rgba(244,239,230,0)_70%)] blur-2xl will-change-transform"
      />
    </div>
  )
}
