import { useEffect, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Coffee, CupSoda, Sandwich, Croissant, Search, X } from 'lucide-react'
import { menuCategories } from '../data/menuData'
import { gsap } from '../hooks/useLenisGsap'
import SectionLabel from '../components/SectionLabel'
import RevealHeading from '../components/RevealHeading'
import ParallaxImage from '../components/ParallaxImage'
import SeoHead from '../components/SeoHead'
import { filterMenu } from '../utils/menuFilters'

const categoryIcons = {
  coffee: Coffee,
  'tea-beverages': CupSoda,
  'quick-bites': Sandwich,
  'desserts-bakery': Croissant,
}

export default function MenuPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const requestedCategory = searchParams.get('category')
  const selected = menuCategories.some(category => category.id === requestedCategory) ? requestedCategory : 'all'
  const query = searchParams.get('q') || ''
  const resultsRef = useRef(null)

  const handleSelect = (id) => {
    const next = new URLSearchParams(searchParams)
    if (id === 'all') next.delete('category')
    else next.set('category', id)
    setSearchParams(next)
  }

  const handleSearch = value => {
    const next = new URLSearchParams(searchParams)
    if (value) next.set('q', value)
    else next.delete('q')
    setSearchParams(next, { replace: true })
  }
  const visibleCategories = filterMenu(menuCategories, selected, query)
  const resultCount = visibleCategories.reduce((count, category) => count + category.items.length, 0)

  useEffect(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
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
    }, resultsRef)
    return () => media.revert()
  }, [selected])

  return (
    <main className="bg-[#FAF7F2] text-[#30251E]">
      <SeoHead
        title="Our Menu — Slowhour Café"
        description="Explore the Slowhour Café menu: freshly brewed coffee, spiced masala chai, refreshing drinks, grilled sandwiches, burgers, and warm bakery treats."
        path="/menu"
      />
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
              as="h1"
              lines={['The Slowhour Menu']}
              immediate
              className="mt-4 font-serif text-4xl font-normal leading-tight text-[#FAF7F2] sm:text-6xl"
            />
            <p className="mt-4 text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--color-ink-dark-body)]">
              A comforting selection of coffees, teas, quick bites and sweet
              treats, made for every mood.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter Bar */}
      <div className="menu-filter-bar border-b border-[#30251E]/10 bg-[#F4EFE6]">
        <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-5 py-4 sm:px-8 lg:justify-center lg:px-12">
          <button
            type="button"
            onClick={() => handleSelect('all')}
            aria-pressed={selected === 'all'}
            className={`inline-flex min-h-[44px] shrink-0 items-center px-5 py-2.5 text-[length:var(--text-eyebrow)] font-medium tracking-wide transition-all duration-200 ${
              selected === 'all'
                ? 'bg-[#795437] text-[#FAF7F2]'
                : 'text-[var(--color-ink-light-body)] hover:bg-[#30251E]/5 hover:text-[var(--color-ink-light-heading)]'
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
                aria-pressed={isActive}
                className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 px-5 py-2.5 text-[length:var(--text-eyebrow)] font-medium tracking-wide transition-all duration-200 ${
                  isActive
                    ? 'bg-[#795437] text-[#FAF7F2]'
                    : 'text-[var(--color-ink-light-body)] hover:bg-[#30251E]/5 hover:text-[var(--color-ink-light-heading)]'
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
      <section ref={resultsRef} className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-12" aria-label="Menu items">
        <div className="menu-search-row">
          <div className="menu-search-field">
            <Search size={18} aria-hidden="true" />
            <label className="sr-only" htmlFor="menu-search">Search the menu</label>
            <input id="menu-search" type="search" value={query} onChange={event => handleSearch(event.target.value)} placeholder="Find your favourite… coffee, chai, chocolate" />
            {query && <button type="button" onClick={() => handleSearch('')} aria-label="Clear menu search"><X size={17} /></button>}
          </div>
          <p role="status" aria-live="polite">{resultCount} {resultCount === 1 ? 'item' : 'items'} to enjoy</p>
        </div>
        {resultCount === 0 && <div className="menu-empty"><Coffee size={34} strokeWidth={1.2} aria-hidden="true" /><h2>No little cravings found.</h2><p>Try a different search, or explore the full menu.</p><button type="button" onClick={() => setSearchParams({})}>Show the full menu</button></div>}
        <div
          className={`grid grid-cols-1 gap-x-12 gap-y-16 ${
            visibleCategories.length > 1 ? 'lg:grid-cols-2' : 'max-w-4xl mx-auto'
          }`}
        >
          {visibleCategories.map((cat) => (
            <article key={cat.id} data-menu-card>
              <div className="mb-6">
                <SectionLabel text={cat.eyebrow} />
                <h2 className="mt-2 font-serif text-3xl font-normal text-[var(--color-ink-light-heading)] sm:text-4xl">
                  {cat.label}
                </h2>
                <p className="mt-1.5 text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--color-ink-light-muted)]">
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
                      className="flex items-start justify-between gap-4 py-3.5"
                    >
                      <div>
                        <h3 className="text-[length:var(--text-item-name)] font-semibold text-[var(--color-ink-light-heading)]">
                          {item.name}
                        </h3>
                        <p className="mt-0.5 text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--color-ink-light-body)]">
                          {item.description}
                        </p>
                      </div>
                      <span className="shrink-0 text-[length:var(--text-price)] font-semibold text-[var(--color-ink-light-price)]">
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
