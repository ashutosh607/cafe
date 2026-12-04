import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { gsap } from '../../hooks/useLenisGsap'
import { menuCategories } from '../../data/menuData'
import SectionLabel from '../SectionLabel'
import RevealHeading from '../RevealHeading'

/**
 * Compact 4-card menu teaser ("Four Chapters of Everyday Comfort") for the Home page.
 */
export default function CinematicMenuShowcase() {
  const containerRef = useRef(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      const cards = el.querySelectorAll('[data-chapter-card]')
      gsap.fromTo(
        cards,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 82%',
            once: true,
          },
        }
      )
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="our-menu"
      ref={containerRef}
      className="bg-[#171612] py-16 text-[#F4EFE6] lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-10 max-w-2xl sm:mb-12">
          <SectionLabel text="CRAFTED DAILY" light />
          <RevealHeading
            lines={['Four Chapters of', 'Everyday Comfort']}
            className="mt-4 font-serif text-3xl font-normal leading-tight text-[#FAF7F2] sm:text-5xl"
          />
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {menuCategories.map((cat) => (
            <article
              key={cat.id}
              data-chapter-card
              className="group flex flex-col overflow-hidden bg-[#201D18] ring-1 ring-[#F4EFE6]/10 transition-colors duration-300 hover:ring-[#B28A62]/45"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={cat.image}
                  alt={`${cat.label} — ${cat.subtitle}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col p-5">
                <span className="text-[length:var(--text-eyebrow)] font-medium uppercase tracking-[0.2em] text-[var(--color-ink-dark-accent)]">
                  {cat.number}
                </span>

                <h3 className="mt-1.5 font-serif text-[length:var(--text-item-name)] sm:text-xl font-normal text-[var(--color-ink-dark-heading)]">
                  {cat.label}
                </h3>

                <p className="mt-2 line-clamp-2 flex-1 text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--color-ink-dark-body)]">
                  {cat.subtitle}
                </p>

                <div className="mt-5 pt-3 border-t border-[#F4EFE6]/15">
                  <Link
                    to={`/menu?category=${cat.id}`}
                    className="group/link inline-flex items-center gap-2 text-[length:var(--text-eyebrow)] font-medium uppercase tracking-[0.18em] text-[var(--color-ink-dark-heading)] transition-colors hover:text-[var(--color-ink-dark-accent)]"
                  >
                    <span>Explore</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/link:translate-x-1" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex justify-center sm:mt-12">
          <Link
            to="/menu"
            className="group inline-flex items-center gap-2.5 bg-[#795437] px-7 py-3.5 text-[length:var(--text-eyebrow)] font-medium uppercase tracking-[0.16em] text-[#FAF7F2] transition-all duration-300 hover:bg-[#8E6544] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ink-dark-accent)]"
          >
            <span>View Full Menu</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  )
}
