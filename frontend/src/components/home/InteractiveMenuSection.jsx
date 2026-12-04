import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { gsap } from '../../hooks/useLenisGsap'
import { menuCategories } from '../../data/menuData'
import SectionLabel from '../SectionLabel'
import RevealHeading from '../RevealHeading'

export default function InteractiveMenuSection() {
  const [activeId, setActiveId] = useState(menuCategories[0].id)
  const contentRef = useRef(null)

  const activeCategory =
    menuCategories.find((c) => c.id === activeId) || menuCategories[0]

  useEffect(() => {
    const el = contentRef.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      const img = el.querySelector('[data-menu-img]')
      const items = el.querySelectorAll('[data-menu-item]')

      if (img) {
        gsap.fromTo(
          img,
          { clipPath: 'inset(0% 14% 0% 0%)', scale: 1.08, opacity: 0.4 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            scale: 1,
            opacity: 1,
            duration: 0.7,
            ease: 'power3.out',
          }
        )
      }

      if (items.length) {
        gsap.fromTo(
          items,
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.04,
            ease: 'power3.out',
          }
        )
      }
    }, contentRef)

    return () => ctx.revert()
  }, [activeId])

  return (
    <section id="our-menu" className="bg-[#201D18] text-[#F4EFE6]">
      {/* Dark Interactive Tabbed Panel */}
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-md">
            <SectionLabel text="OUR MENU" light />
            <RevealHeading
              lines={['The Slowhour', 'Menu']}
              className="mt-4 font-serif text-4xl font-normal leading-[1.08] text-[#FAF7F2] sm:text-5xl"
            />
            <p className="mt-4 text-sm leading-relaxed text-[#F4EFE6]/70">
              Everyday favourites, freshly brewed coffee, comforting bites, and
              sweet treats.
            </p>
          </div>

          {/* Category Tabs */}
          <div
            role="tablist"
            aria-label="Menu categories"
            className="flex flex-wrap gap-2.5"
          >
            {menuCategories.map((cat) => {
              const isActive = cat.id === activeId
              return (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(cat.id)}
                  className={`px-5 py-2.5 text-xs font-medium tracking-wide transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B28A62] ${
                    isActive
                      ? 'bg-[#795437] text-[#FAF7F2]'
                      : 'border border-[#F4EFE6]/20 text-[#F4EFE6]/75 hover:border-[#B28A62] hover:text-[#FAF7F2]'
                  }`}
                >
                  {cat.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Active Category Content */}
        <div
          ref={contentRef}
          role="tabpanel"
          className="mt-12 grid grid-cols-1 items-start gap-8 border-t border-[#F4EFE6]/10 pt-10 lg:grid-cols-12 lg:gap-10"
        >
          <div className="lg:col-span-4">
            <div className="overflow-hidden">
              <img
                data-menu-img
                src={activeCategory.image}
                alt={activeCategory.label}
                className="aspect-[4/3] w-full object-cover will-change-transform"
              />
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 gap-x-10 gap-y-5 sm:grid-cols-2">
              {activeCategory.items.map((item) => (
                <div
                  key={item.name}
                  data-menu-item
                  className="group flex items-start justify-between gap-4 border-b border-[#F4EFE6]/10 pb-4 transition-colors hover:border-[#B28A62]/45"
                >
                  <div>
                    <h3 className="font-serif text-lg text-[#FAF7F2] transition-colors group-hover:text-[#B28A62]">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#F4EFE6]/60">
                      {item.description}
                    </p>
                  </div>
                  <span className="shrink-0 text-sm font-medium text-[#B28A62]">
                    {item.price}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex justify-end">
              <Link
                to="/menu"
                className="group inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#B28A62] transition-colors hover:text-[#FAF7F2]"
              >
                <span>View Full Menu Page</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* 4-Column Quick Overview Strip (Cream Band matching UI Reference) */}
      <div className="bg-[#FAF7F2] text-[#30251E] border-y border-[#30251E]/10">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-4">
            {menuCategories.map((cat) => (
              <div key={cat.id} className="flex gap-4">
                <img
                  src={cat.image}
                  alt={cat.label}
                  loading="lazy"
                  className="h-32 w-24 shrink-0 object-cover"
                />
                <div className="min-w-0 flex-1">
                  <h4 className="border-b border-[#30251E]/20 pb-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#795437]">
                    {cat.label}
                  </h4>
                  <ul className="mt-2.5 space-y-1 text-xs">
                    {cat.items.slice(0, 6).map((item) => (
                      <li
                        key={item.name}
                        className="flex items-baseline justify-between gap-2"
                      >
                        <span className="truncate text-[#30251E]/90">
                          {item.name}
                        </span>
                        <span className="shrink-0 font-medium text-[#795437]">
                          {item.price}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
