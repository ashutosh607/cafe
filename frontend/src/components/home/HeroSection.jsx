import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { gsap, ScrollTrigger } from '../../hooks/useLenisGsap'

const TOTAL_FRAMES = 224

const CHAPTERS = [
  {
    id: 'beans',
    number: '01',
    shortLabel: 'Beans',
    kicker: '01 / THE BEGINNING',
    line1: 'Good things',
    line2: 'take ',
    line2Italic: 'time.',
    subtitle: 'From the first bean to your favourite sip.',
    start: 0,
    end: 0.17,
    focalX: 0.48,
  },
  {
    id: 'grind',
    number: '02',
    shortLabel: 'Grind',
    kicker: '02 / FRESHLY GROUND',
    line1: 'It starts with',
    line2: 'the little ',
    line2Italic: 'things.',
    subtitle: null,
    start: 0.17,
    end: 0.37,
    focalX: 0.46,
  },
  {
    id: 'brew',
    number: '03',
    shortLabel: 'Brew',
    kicker: '03 / THE PERFECT BREW',
    line1: 'Crafted',
    line2: 'with ',
    line2Italic: 'care.',
    subtitle: null,
    start: 0.37,
    end: 0.60,
    focalX: 0.50,
  },
  {
    id: 'art',
    number: '04',
    shortLabel: 'Art',
    kicker: '04 / THE FINISHING TOUCH',
    line1: 'A little',
    line2: 'everyday ',
    line2Italic: 'art.',
    subtitle: null,
    start: 0.60,
    end: 0.82,
    focalX: 0.56,
  },
  {
    id: 'enjoy',
    number: '05',
    shortLabel: 'Enjoy',
    kicker: '05 / YOUR SLOWHOUR',
    line1: 'A little pause.',
    line2: 'A better ',
    line2Italic: 'day.',
    subtitle: 'Good coffee. Comforting bites. Always a reason to stay awhile.',
    ctaLabel: 'Explore our menu',
    start: 0.82,
    end: 1.0,
    focalX: 0.64,
  },
]

function getFrameUrl(index, isMobile) {
  const num = String(Math.min(TOTAL_FRAMES, Math.max(1, index))).padStart(4, '0')
  const folder = isMobile ? 'mobile' : 'desktop'
  return `/sequences/hero-latte/${folder}/frame_${num}.webp`
}

export default function HeroSection() {
  const sectionRef = useRef(null)
  const canvasRef = useRef(null)
  const chapterRefs = useRef([])
  const initialUiRef = useRef(null)
  const scrollHintRef = useRef(null)
  const progressWrapRef = useRef(null)
  const segmentFillRefs = useRef([])
  const sealRef = useRef(null)
  const [initialIdx] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 4
      : 0
  )
  const [activeChapter, setActiveChapter] = useState(initialIdx)

  // High-performance canvas frame engine + GSAP ScrollTrigger
  useEffect(() => {
    const section = sectionRef.current
    const canvas = canvasRef.current
    if (!section || !canvas) return

    const ctx2d = canvas.getContext('2d', { alpha: false })
    if (!ctx2d) return

    const isMobile = window.innerWidth < 768
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    const frames = new Array(TOTAL_FRAMES + 1).fill(null)
    const loadingSet = new Set()
    let targetFrame = prefersReduced ? 220 : 1
    let lastDrawnFrame = -1
    let lastDrawnFocalX = 0.5
    let currentFocalX = isMobile ? (prefersReduced ? 0.64 : 0.48) : 0.50
    let rafId = 0
    let disposed = false
    let activeChapterIdx = prefersReduced ? 4 : 0

    const positionSeal = (w, h) => {
      const seal = sealRef.current
      if (!seal || !w || !h) return
      const imgRatio = 16 / 9
      const canvasRatio = w / h
      const deskMode = w >= 768
      const focal = deskMode ? 0.5 : 0.64

      let drawW = w
      let drawH = h
      let offsetX = 0
      let offsetY = 0

      if (canvasRatio > imgRatio) {
        drawW = w
        drawH = w / imgRatio
        offsetY = (h - drawH) * 0.5
      } else {
        drawH = h
        drawW = h * imgRatio
        offsetX = (w - drawW) * focal
      }

      const wmX = offsetX + 0.905 * drawW
      const wmY = offsetY + 0.838 * drawH
      const compact = w < 640 || h < 520
      const badgeSize = compact
        ? 64
        : Math.round(Math.max(84, Math.min(96, drawW * 0.062)))
      const half = badgeSize / 2
      const edgePad = compact ? 16 : 20
      const bottomPad = w < 640 ? 84 : compact ? 4 : 8

      const clampedX = Math.min(w - half - edgePad, Math.max(half + 16, wmX))
      const clampedY = Math.min(h - half - bottomPad, Math.max(half + 76, wmY))

      seal.style.left = `${Math.round(clampedX - half)}px`
      seal.style.top = `${Math.round(clampedY - half)}px`
      seal.style.width = `${badgeSize}px`
      seal.style.height = `${badgeSize}px`
    }

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2)
      const w = section.clientWidth || window.innerWidth
      const h = section.clientHeight || window.innerHeight
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      positionSeal(w, h)
      lastDrawnFrame = -1
      scheduleDraw()
    }

    const drawCover = (img, focalX) => {
      const cw = canvas.width
      const ch = canvas.height
      if (!cw || !ch || !img || !img.naturalWidth) return

      const imgRatio = img.naturalWidth / img.naturalHeight
      const canvasRatio = cw / ch

      let drawW = cw
      let drawH = ch
      let offsetX = 0
      let offsetY = 0

      if (canvasRatio > imgRatio) {
        drawW = cw
        drawH = cw / imgRatio
        offsetY = (ch - drawH) * 0.5
      } else {
        drawH = ch
        drawW = ch * imgRatio
        offsetX = (cw - drawW) * focalX
      }

      ctx2d.drawImage(img, offsetX, offsetY, drawW, drawH)
    }

    const findNearestLoaded = (desired) => {
      if (frames[desired]?.complete && frames[desired]?.naturalWidth) {
        return desired
      }
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        const down = desired - offset
        if (down >= 1 && frames[down]?.complete && frames[down]?.naturalWidth) {
          return down
        }
        const up = desired + offset
        if (
          up <= TOTAL_FRAMES &&
          frames[up]?.complete &&
          frames[up]?.naturalWidth
        ) {
          return up
        }
      }
      return -1
    }

    function scheduleDraw() {
      if (disposed || rafId) return
      rafId = requestAnimationFrame(() => {
        rafId = 0
        if (disposed) return

        const readyIdx = findNearestLoaded(targetFrame)
        if (
          readyIdx !== -1 &&
          (readyIdx !== lastDrawnFrame ||
            Math.abs(currentFocalX - lastDrawnFocalX) > 0.002)
        ) {
          drawCover(frames[readyIdx], currentFocalX)
          lastDrawnFrame = readyIdx
          lastDrawnFocalX = currentFocalX
        }
      })
    }

    const loadFrame = (idx) => {
      if (
        idx < 1 ||
        idx > TOTAL_FRAMES ||
        frames[idx] ||
        loadingSet.has(idx)
      ) {
        return Promise.resolve()
      }
      loadingSet.add(idx)
      return new Promise((resolve) => {
        const img = new Image()
        img.decoding = 'async'
        img.onload = () => {
          loadingSet.delete(idx)
          frames[idx] = img
          if (Math.abs(idx - targetFrame) <= 2 || lastDrawnFrame === -1) {
            scheduleDraw()
          }
          resolve()
        }
        img.onerror = () => {
          loadingSet.delete(idx)
          resolve()
        }
        img.src = getFrameUrl(idx, isMobile)
      })
    }

    // Immediate opening frame + progressive batched preloader
    loadFrame(prefersReduced ? 220 : 1).then(() => {
      if (disposed || prefersReduced) return

      // Progressive batched queue (max 6 concurrent requests)
      let cursor = 2
      const pumpBatch = () => {
        if (disposed) return
        const batch = []

        // Prioritize frames right around current scroll target
        for (let d = 0; d <= 10 && batch.length < 6; d++) {
          const forward = Math.min(TOTAL_FRAMES, targetFrame + d)
          if (!frames[forward] && !loadingSet.has(forward)) {
            batch.push(loadFrame(forward))
          }
        }

        while (batch.length < 6 && cursor <= TOTAL_FRAMES) {
          const idx = cursor++
          if (!frames[idx] && !loadingSet.has(idx)) {
            batch.push(loadFrame(idx))
          }
        }

        if (batch.length > 0) {
          Promise.all(batch).then(() => {
            if (!disposed) setTimeout(pumpBatch, 16)
          })
        }
      }

      pumpBatch()
    })

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    if (prefersReduced) {
      return () => {
        disposed = true
        window.removeEventListener('resize', resizeCanvas)
        if (rafId) cancelAnimationFrame(rafId)
      }
    }

    // GSAP Entrance + ScrollTrigger Pinned Sequence
    const media = gsap.matchMedia()

    media.add('(prefers-reduced-motion: no-preference)', () => {
      // Initialize chapter visibility cleanly (only Chapter 01 visible at t=0)
      chapterRefs.current.forEach((el, idx) => {
        if (!el) return
        const lines = el.querySelectorAll('[data-hero-line]')
        const fades = el.querySelectorAll('[data-hero-fade]')
        gsap.killTweensOf([el, lines, fades])
        if (idx === 0) {
          gsap.set(el, {
            opacity: 1,
            visibility: 'visible',
            y: 0,
            pointerEvents: 'auto',
          })
        } else {
          gsap.set(el, {
            opacity: 0,
            visibility: 'hidden',
            y: 26,
            pointerEvents: 'none',
          })
        }
      })

      // Initial restrained entrance animation (no artificial delay)
      const ch0 = chapterRefs.current[0]
      if (ch0) {
        const lines = ch0.querySelectorAll('[data-hero-line]')
        const fadeEls = ch0.querySelectorAll('[data-hero-fade]')

        const enterTl = gsap.timeline({ defaults: { ease: 'power3.out' } })
        enterTl
          .fromTo(canvas, { opacity: 0.45 }, { opacity: 1, duration: 0.9 })
          .fromTo(
            lines,
            { yPercent: 108, opacity: 0.01 },
            { yPercent: 0, opacity: 1, duration: 1.05, stagger: 0.12 },
            '-=0.7'
          )
          .fromTo(
            fadeEls,
            { y: 24, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7, stagger: 0.09 },
            '-=0.65'
          )
          .fromTo(
            [scrollHintRef.current, progressWrapRef.current],
            { y: 16, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6, stagger: 0.08 },
            '-=0.45'
          )

        if (sealRef.current) {
          enterTl.fromTo(
            sealRef.current,
            { opacity: 0, scale: 0.88 },
            { opacity: 1, scale: 1, duration: 0.75, ease: 'power2.out' },
            '-=0.55'
          )
        }
      }

      const scrollDist = window.innerWidth < 768 ? '+=170%' : '+=260%'

      const st = ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: scrollDist,
        pin: true,
        scrub: 0.7,
        invalidateOnRefresh: true,
        onRefresh: () => {
          const w = section.clientWidth || window.innerWidth
          const h = section.clientHeight || window.innerHeight
          positionSeal(w, h)
        },
        onUpdate: (self) => {
          const p = self.progress

          // Map progress linearly to frame 1..224 (holding final latte frame slightly at 0.94..1)
          const videoProgress = Math.min(1, p / 0.94)
          const nextFrame = Math.max(
            1,
            Math.min(TOTAL_FRAMES, Math.round(1 + videoProgress * (TOTAL_FRAMES - 1)))
          )
          targetFrame = nextFrame

          // Determine active chapter & focal point
          let nextIdx = 0
          for (let i = 0; i < CHAPTERS.length; i++) {
            if (p >= CHAPTERS[i].start) nextIdx = i
          }
          currentFocalX = window.innerWidth < 768 ? CHAPTERS[nextIdx].focalX : 0.50
          scheduleDraw()

          // Update 5 progress segments smoothly without React re-renders
          CHAPTERS.forEach((ch, idx) => {
            const fillEl = segmentFillRefs.current[idx]
            if (!fillEl) return
            const segProgress = Math.max(
              0,
              Math.min(1, (p - ch.start) / (ch.end - ch.start))
            )
            fillEl.style.transform = `scaleX(${segProgress})`
          })

          // Fade scroll indicator out once scrolling starts
          if (scrollHintRef.current) {
            scrollHintRef.current.style.opacity = String(Math.max(0, 1 - p * 12))
          }

          // Fade progress bar gently near the end before releasing pin
          if (progressWrapRef.current) {
            const endFade = p > 0.93 ? Math.max(0, 1 - (p - 0.93) / 0.06) : 1
            progressWrapRef.current.style.opacity = String(endFade)
          }

          // Smoothly cross-transition chapter headings line-by-line when chapter changes
          if (nextIdx !== activeChapterIdx) {
            const goingForward = nextIdx > activeChapterIdx
            const prevEl = chapterRefs.current[activeChapterIdx]
            const nextEl = chapterRefs.current[nextIdx]
            activeChapterIdx = nextIdx
            setActiveChapter(nextIdx)

            if (prevEl) {
              const prevLines = prevEl.querySelectorAll('[data-hero-line]')
              const prevFades = prevEl.querySelectorAll('[data-hero-fade]')
              gsap.killTweensOf([prevEl, prevLines, prevFades])
              gsap.set(prevEl, { pointerEvents: 'none' })
              gsap.to(prevLines, {
                yPercent: goingForward ? -105 : 105,
                opacity: 0,
                duration: 0.36,
                stagger: 0.05,
                ease: 'power2.in',
                overwrite: 'auto',
              })
              gsap.to(prevFades, {
                opacity: 0,
                y: goingForward ? -12 : 12,
                duration: 0.26,
                ease: 'power2.in',
                overwrite: 'auto',
              })
              gsap.to(prevEl, {
                opacity: 0,
                duration: 0.34,
                ease: 'power2.in',
                overwrite: 'auto',
                onComplete: () => {
                  gsap.set(prevEl, { visibility: 'hidden' })
                },
              })
            }

            if (nextEl) {
              const nextLines = nextEl.querySelectorAll('[data-hero-line]')
              const nextFades = nextEl.querySelectorAll('[data-hero-fade]')
              gsap.killTweensOf([nextEl, nextLines, nextFades])
              gsap.set(nextEl, {
                opacity: 1,
                visibility: 'visible',
                y: 0,
                pointerEvents: 'auto',
              })
              gsap.fromTo(
                nextLines,
                { yPercent: goingForward ? 108 : -108, opacity: 0.01 },
                {
                  yPercent: 0,
                  opacity: 1,
                  duration: 0.8,
                  stagger: 0.09,
                  delay: 0.14,
                  ease: 'power3.out',
                  overwrite: 'auto',
                }
              )
              gsap.fromTo(
                nextFades,
                { opacity: 0, y: goingForward ? 18 : -18 },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.58,
                  stagger: 0.07,
                  delay: 0.16,
                  ease: 'power3.out',
                  overwrite: 'auto',
                }
              )
            }
          }
        },
      })

      return () => {
        st.kill()
      }
    }, sectionRef)

    return () => {
      disposed = true
      window.removeEventListener('resize', resizeCanvas)
      if (rafId) cancelAnimationFrame(rafId)
      media.revert()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      aria-label="Slowhour Coffee Preparation Ritual"
      className="relative h-[100svh] w-full overflow-hidden bg-[#191510] text-[#F8F1E7]"
    >
      {/* Full-Bleed Frame-by-Frame Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full block"
      />

      {/* Scene-Specific Directional Readability Gradient (Left + Subtle Top/Bottom) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#191510]/82 via-[#191510]/38 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#191510]/65 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#191510]/80 to-transparent"
      />

      {/* Chapter Typography Layers */}
      <div
        ref={initialUiRef}
        className="relative z-10 mx-auto flex h-full w-full max-w-7xl flex-col justify-end pb-28 sm:justify-center sm:pb-0 px-6 sm:px-10 lg:px-14"
      >
        <div className="grid grid-cols-1 grid-rows-1 w-full max-w-2xl lg:max-w-[min(780px,54vw)]">
          {CHAPTERS.map((ch, idx) => {
            const isFirst = idx === 0
            const isInitial = idx === initialIdx
            const HeadingTag = isFirst ? 'h1' : 'h2'

            return (
              <div
                key={ch.id}
                ref={(el) => {
                  chapterRefs.current[idx] = el
                }}
                aria-hidden={activeChapter !== idx}
                className={`col-start-1 row-start-1 flex flex-col justify-center ${
                  isInitial ? '' : 'opacity-0 invisible pointer-events-none'
                }`}
              >
                <p
                  data-hero-fade
                  className="mb-4 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.26em] text-[#D6C0A1]"
                >
                  <span className="h-px w-7 bg-[#D6C0A1]/50" aria-hidden="true" />
                  <span>{isFirst ? 'THE SLOWHOUR RITUAL' : ch.kicker}</span>
                </p>

                <HeadingTag
                  id={isFirst ? 'hero-heading' : undefined}
                  className="font-serif text-[clamp(2.45rem,5.4vw,5.75rem)] font-normal leading-[0.98] tracking-[-0.02em] text-[#F8F1E7]"
                >
                  <span className="line-mask">
                    <span data-hero-line className="line-mask-inner">
                      {ch.line1}
                    </span>
                  </span>
                  <span className="line-mask">
                    <span data-hero-line className="line-mask-inner">
                      {ch.line2}
                      <em className="italic text-[#D6C0A1] font-normal">
                        {ch.line2Italic}
                      </em>
                    </span>
                  </span>
                </HeadingTag>

                {ch.subtitle && (
                  <p
                    data-hero-fade
                    className="mt-5 max-w-md text-sm leading-relaxed text-[#F3EEE5]/85 sm:text-base"
                  >
                    {ch.subtitle}
                  </p>
                )}

                {(isFirst || ch.ctaLabel) && (
                  <div data-hero-fade className="mt-7">
                    <Link
                      to="/menu"
                      tabIndex={activeChapter === idx ? 0 : -1}
                      className="group inline-flex items-center gap-2.5 bg-[#795438] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#F8F1E7] transition-colors duration-300 hover:bg-[#5E4029] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6C0A1]"
                    >
                      <span>{ch.ctaLabel || 'Explore the menu'}</span>
                      <ArrowUpRight
                        size={16}
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </Link>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Branded Slowhour Circular Seal (covers video corner watermark cleanly) */}
      <div
        ref={sealRef}
        aria-hidden="true"
        className="pointer-events-none absolute z-20 flex h-16 w-16 sm:h-[88px] sm:w-[88px] flex-col items-center justify-center rounded-full border border-[#A98A66] bg-[#E5D5B9] text-center text-[#4A3425] shadow-[0_6px_20px_rgba(25,21,16,0.28)]"
      >
        <span className="font-serif text-[13px] sm:text-[17px] leading-none tracking-[0.14em] uppercase font-medium">
          SLOW
        </span>
        <span className="mt-1 font-serif italic text-[9px] sm:text-[11px] leading-[1.15] tracking-normal">
          is a good
          <br />
          thing.
        </span>
      </div>

      {/* Bottom Scroll Hint & Minimal 5-Segment Progress Indicator */}
      <div className="pointer-events-none absolute inset-x-0 bottom-5 z-20 mx-auto flex max-w-7xl flex-col gap-4 px-6 sm:px-10 lg:px-14">
        <div
          ref={scrollHintRef}
          className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.26em] text-[#D6C0A1]/90"
        >
          <span>SCROLL TO DISCOVER</span>
          <ArrowDown size={13} className="animate-bounce" aria-hidden="true" />
        </div>

        <div
          ref={progressWrapRef}
          aria-label="Coffee preparation progress"
          className="grid grid-cols-5 gap-2.5 pr-20 sm:gap-4 sm:pr-40"
        >
          {CHAPTERS.map((ch, idx) => {
            const isCurrent = activeChapter === idx
            return (
              <div key={ch.id} className="flex flex-col gap-1.5">
                <div className="h-[2px] w-full overflow-hidden bg-[#F8F1E7]/20">
                  <div
                    ref={(el) => {
                      segmentFillRefs.current[idx] = el
                    }}
                    className="h-full w-full origin-left bg-[#D6C0A1]"
                    style={{ transform: 'scaleX(0)' }}
                  />
                </div>
                <div className="flex items-center gap-1.5 text-[10px] tracking-[0.16em] uppercase">
                  <span
                    className={
                      isCurrent ? 'text-[#F8F1E7] font-medium' : 'text-[#F8F1E7]/50'
                    }
                  >
                    {ch.number}
                  </span>
                  <span
                    className={`hidden sm:inline ${
                      isCurrent ? 'text-[#D6C0A1]' : 'text-[#F8F1E7]/40'
                    }`}
                  >
                    — {ch.shortLabel}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
