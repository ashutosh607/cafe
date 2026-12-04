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
      className="bg-[#F4EFE6] text-[#30251E] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Heading */}
          <div className="lg:col-span-4">
            <SectionLabel text="SIGNATURE FAVOURITES" />
            <RevealHeading
              lines={['Made for Your', 'Little Cravings']}
              className="mt-4 font-serif text-4xl font-normal leading-[1.08] text-[#30251E] sm:text-5xl"
            />
            <p className="mt-5 text-sm leading-relaxed text-[#30251E]/75">
              Our most-loved picks, perfect for a coffee break, a quick bite, or
              a well-deserved treat.
            </p>
          </div>

          {/* Three Photographic Compositions */}
          <div className="lg:col-span-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {signatureFavourites.map((item) => (
              <article
                key={item.id}
                data-fav-card
                className="group relative overflow-hidden bg-[#201D18] transition-transform duration-500 hover:-translate-y-1"
              >
                <div className="aspect-[4/3] sm:aspect-[4/5] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#171612]/90 via-[#171612]/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-[#FAF7F2]">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-serif text-xl font-normal">
                      {item.name}
                    </h3>
                    <span className="text-xs font-medium text-[#B28A62]">
                      {item.price}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#F4EFE6]/75">
                    {item.caption}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
