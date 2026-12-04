import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { gsap } from '../../hooks/useLenisGsap'
import { menuCategories } from '../../data/menuData'
import SectionLabel from '../SectionLabel'
import RevealHeading from '../RevealHeading'

/**
 * Charcoal 4-category alternating 3D scroll showcase inspired by the motion reference.
 * Each food composition responds smoothly to scroll direction with vertical, horizontal,
 * scale, and gentle rotation depth.
 */
export default function CinematicMenuShowcase() {
  const containerRef = useRef(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      const rows = el.querySelectorAll('[data-showcase-row]')

      rows.forEach((row, index) => {
        const isEven = index % 2 === 1
        const primaryImg = row.querySelector('[data-showcase-primary]')
        const secondaryImg = row.querySelector('[data-showcase-secondary]')
        const textBlock = row.querySelector('[data-showcase-text]')

        if (primaryImg) {
          gsap.fromTo(
            primaryImg,
            {
              y: 65,
              x: isEven ? 40 : -40,
              scale: 0.9,
              rotation: isEven ? 4 : -4,
            },
            {
              y: -35,
              x: 0,
              scale: 1.04,
              rotation: isEven ? -1.5 : 1.5,
              ease: 'none',
              scrollTrigger: {
                trigger: row,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.9,
              },
            }
          )
        }

        if (secondaryImg) {
          gsap.fromTo(
            secondaryImg,
            {
              y: 95,
              x: isEven ? -25 : 25,
              scale: 0.88,
              rotation: isEven ? -5 : 5,
            },
            {
              y: -55,
              x: 0,
              scale: 1,
              rotation: isEven ? 2 : -2,
              ease: 'none',
              scrollTrigger: {
                trigger: row,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1.15,
              },
            }
          )
        }

        if (textBlock) {
          gsap.fromTo(
            textBlock,
            { y: 36, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: row,
                start: 'top 78%',
                once: true,
              },
            }
          )
        }
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={containerRef}
      className="bg-[#171612] text-[#F4EFE6] py-20 sm:py-28 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-16 sm:mb-24 max-w-2xl">
          <SectionLabel text="CRAFTED DAILY" light />
          <RevealHeading
            lines={['Four Chapters of', 'Everyday Comfort']}
            className="mt-4 font-serif text-3xl font-normal leading-tight text-[#FAF7F2] sm:text-5xl"
          />
        </div>

        <div className="space-y-20 sm:space-y-28">
          {menuCategories.map((cat, idx) => {
            const imageRight = idx % 2 === 1

            return (
              <div
                key={cat.id}
                data-showcase-row
                className="perspective-scene grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14"
              >
                {/* Photo Composition */}
                <div
                  className={`relative lg:col-span-6 ${
                    imageRight ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="relative mx-auto max-w-md lg:max-w-none">
                    <div
                      data-showcase-primary
                      className="overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.65)] ring-1 ring-[#F4EFE6]/10 will-change-transform"
                    >
                      <img
                        src={cat.image}
                        alt={cat.label}
                        loading="lazy"
                        className="aspect-[4/3] w-full object-cover"
                      />
                    </div>

                    {/* Floating Secondary Depth Accent */}
                    <div
                      data-showcase-secondary
                      className={`hidden sm:block absolute -bottom-8 ${
                        imageRight ? '-left-8' : '-right-8'
                      } w-36 md:w-44 overflow-hidden border-2 border-[#171612] shadow-[0_24px_48px_rgba(0,0,0,0.75)] will-change-transform`}
                    >
                      <img
                        src={cat.secondaryImage}
                        alt=""
                        loading="lazy"
                        className="aspect-square w-full object-cover"
                      />
                    </div>
                  </div>
                </div>

                {/* Editorial Copy */}
                <div
                  data-showcase-text
                  className={`lg:col-span-6 ${
                    imageRight ? 'lg:order-1 lg:pr-8' : 'lg:order-2 lg:pl-8'
                  }`}
                >
                  <span className="text-xs font-medium uppercase tracking-[0.25em] text-[#B28A62]">
                    {cat.number} — {cat.label}
                  </span>

                  <h3 className="mt-4 font-serif text-3xl font-normal leading-tight text-[#FAF7F2] sm:text-4xl">
                    {cat.showcaseTitle}
                  </h3>

                  <p className="mt-4 max-w-md text-sm leading-relaxed text-[#F4EFE6]/75 sm:text-base">
                    {cat.showcaseDescription}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-[#F4EFE6]/10 pt-5 text-xs text-[#B28A62]">
                    {cat.items.slice(0, 3).map((item) => (
                      <span key={item.name}>
                        {item.name} · {item.price}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7">
                    <Link
                      to={`/menu?category=${cat.id}`}
                      className="group inline-flex items-center gap-2 border-b border-[#B28A62]/60 pb-1 text-xs font-medium uppercase tracking-[0.18em] text-[#FAF7F2] transition-colors hover:border-[#FAF7F2] hover:text-[#B28A62]"
                    >
                      <span>Explore {cat.label}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
