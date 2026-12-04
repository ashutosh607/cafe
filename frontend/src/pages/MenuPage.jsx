import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Coffee, CupSoda, Sandwich, Croissant } from 'lucide-react'
import { menuCategories } from '../data/menuData'
import { gsap } from '../hooks/useLenisGsap'
import SectionLabel from '../components/SectionLabel'
import RevealHeading from '../components/RevealHeading'
import ParallaxImage from '../components/ParallaxImage'

const categoryIcons = {
  coffee: Coffee,
  'tea-beverages': CupSoda,
  'quick-bites': Sandwich,
  'desserts-bakery': Croissant,
}

export default function MenuPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const selected = searchParams.get('category') || 'all'

  const handleSelect = (id) => {
    if (id === 'all') {
      setSearchParams({})
    } else {
      setSearchParams({ category: id })
    }
  }

  const visibleCategories =
    selected === 'all'
      ? menuCategories
      : menuCategories.filter((c) => c.id === selected)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-menu-card]',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
        }
      )
    })
    return () => ctx.revert()
  }, [selected])

  return (
    <main className="bg-[#FAF7F2] text-[#30251E]">
      {/* Dark Editorial Menu Banner */}
      <section className="relative overflow-hidden bg-[#171612] pt-32 pb-16 text-[#FAF7F2] sm:pt-40 sm:pb-24">
        <div className="pointer-events-none absolute inset-0 opacity-35">
          <img
            src="/images/hero-table-bg.png"
            alt=""
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#171612] via-[#171612]/85 to-[#171612]/55" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="max-w-xl">
            <SectionLabel text="OUR MENU" light />
            <RevealHeading
              lines={['The Slowhour Menu']}
              immediate
              className="mt-4 font-serif text-4xl font-normal leading-tight text-[#FAF7F2] sm:text-6xl"
            />
            <p className="mt-4 text-sm leading-relaxed text-[#F4EFE6]/80 sm:text-base">
              A comforting selection of coffees, teas, quick bites and sweet
              treats, made for every mood.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter Bar */}
      <div className="border-b border-[#30251E]/10 bg-[#F4EFE6]">
        <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-5 py-4 sm:px-8 lg:justify-center lg:px-12">
          <button
            type="button"
            onClick={() => handleSelect('all')}
            className={`shrink-0 px-5 py-2.5 text-xs font-medium tracking-wide transition-all duration-200 ${
              selected === 'all'
                ? 'bg-[#795437] text-[#FAF7F2]'
                : 'text-[#30251E]/80 hover:bg-[#30251E]/5 hover:text-[#30251E]'
            }`}
          >
            All Categories
          </button>

          {menuCategories.map((cat) => {
            const Icon = categoryIcons[cat.id] || Coffee
            const isActive = selected === cat.id
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleSelect(cat.id)}
                className={`inline-flex shrink-0 items-center gap-2 px-5 py-2.5 text-xs font-medium tracking-wide transition-all duration-200 ${
                  isActive
                    ? 'bg-[#795437] text-[#FAF7F2]'
                    : 'text-[#30251E]/80 hover:bg-[#30251E]/5 hover:text-[#30251E]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{cat.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Editorial 2-Column Category Grid */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div
          className={`grid grid-cols-1 gap-x-12 gap-y-16 ${
            visibleCategories.length > 1 ? 'lg:grid-cols-2' : 'max-w-4xl mx-auto'
          }`}
        >
          {visibleCategories.map((cat) => (
            <article key={cat.id} data-menu-card>
              <div className="mb-6">
                <SectionLabel text={cat.eyebrow} />
                <h2 className="mt-2 font-serif text-3xl font-normal text-[#30251E] sm:text-4xl">
                  {cat.label}
                </h2>
                <p className="mt-1.5 text-xs text-[#30251E]/70">
                  {cat.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-12 sm:items-start">
                <div className="sm:col-span-5">
                  <ParallaxImage
                    src={cat.image}
                    alt={cat.label}
                    className="aspect-[4/4] w-full shadow-md"
                    parallaxSpeed={6}
                  />
                </div>

                <ul className="sm:col-span-7 divide-y divide-[#30251E]/10 border-t border-b border-[#30251E]/10">
                  {cat.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-start justify-between gap-4 py-3"
                    >
                      <div>
                        <h3 className="text-sm font-semibold text-[#30251E]">
                          {item.name}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#30251E]/65">
                          {item.description}
                        </p>
                      </div>
                      <span className="shrink-0 text-sm font-medium text-[#795437]">
                        {item.price}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
