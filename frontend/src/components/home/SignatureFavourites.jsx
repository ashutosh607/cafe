import { useEffect, useRef } from 'react'
import { signatureFavourites } from '../../data/menuData'
import { gsap } from '../../hooks/useLenisGsap'
import SectionLabel from '../SectionLabel'
import RevealHeading from '../RevealHeading'

export default function SignatureFavourites() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      const cards = el.querySelectorAll('[data-fav-card]')
      gsap.fromTo(
        cards,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            once: true,
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="bg-[#F4EFE6] text-[#30251E] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Heading */}
          <div className="lg:col-span-4">
            <SectionLabel text="SIGNATURE FAVOURITES" />
            <RevealHeading
              lines={['Made for Your', 'Little Cravings']}
              className="mt-4 font-serif text-4xl font-normal leading-[1.08] text-[var(--color-ink-light-heading)] sm:text-5xl"
            />
            <p className="mt-5 text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--color-ink-light-body)]">
              Our most-loved picks, perfect for a coffee break, a quick bite, or
              a well-deserved treat.
            </p>
          </div>

          {/* Three Clean Cards */}
          <div className="lg:col-span-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {signatureFavourites.map((item) => (
              <article
                key={item.id}
                data-fav-card
                className="group flex h-full flex-col overflow-hidden bg-[#FAF7F2] ring-1 ring-[#30251E]/10 shadow-[0_6px_20px_rgba(48,37,30,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_38px_rgba(48,37,30,0.14)]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={item.image}
                    alt={`${item.name} — ${item.caption}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <span className="inline-block rounded-full bg-[#795437]/12 px-2.5 py-0.5 text-[length:var(--text-eyebrow)] font-medium uppercase tracking-[0.14em] text-[var(--color-ink-light-accent)]">
                      Popular
                    </span>

                    <h3 className="mt-2.5 font-serif text-[length:var(--text-item-name)] sm:text-xl font-normal text-[var(--color-ink-light-heading)]">
                      {item.name}
                    </h3>

                    <p className="mt-1.5 text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--color-ink-light-body)]">
                      {item.caption}
                    </p>
                  </div>

                  <div className="mt-4 border-t border-[#30251E]/10 pt-3">
                    <span className="text-[length:var(--text-price)] font-semibold text-[var(--color-ink-light-price)]">
                      {item.price}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
