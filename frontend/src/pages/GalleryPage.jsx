import { useMemo, useState } from 'react'
import { galleryItems } from '../data/galleryData'
import SectionLabel from '../components/SectionLabel'
import RevealHeading from '../components/RevealHeading'
import ParallaxImage from '../components/ParallaxImage'
import LightboxModal from '../components/LightboxModal'
import SeoHead from '../components/SeoHead'
import TiltedCard from '../components/animations/TiltedCard'

export default function GalleryPage({ lenisRef }) {
  const [filter, setFilter] = useState('All')
  const [activeIndex, setActiveIndex] = useState(null)

  const categories = useMemo(
    () => ['All', ...new Set(galleryItems.map((i) => i.category))],
    []
  )

  const filteredItems = useMemo(
    () =>
      filter === 'All'
        ? galleryItems
        : galleryItems.filter((i) => i.category === filter),
    [filter]
  )

  return (
    <main className="bg-[#171612] text-[#F4EFE6] pt-28 pb-20 sm:pt-36 sm:pb-28">
      <SeoHead
        title="Gallery — Slowhour Café"
        description="A glimpse inside Slowhour Café: espresso pours, spiced chai, toasted sandwiches, fudgy brownies, and golden-hour café moments."
        path="/gallery"
      />
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="text-center max-w-2xl mx-auto">
          <SectionLabel text="GALLERY" light centered />
          <RevealHeading
            as="h1"
            lines={['A Glimpse of Slowhour']}
            immediate
            className="mt-4 font-serif text-4xl font-normal text-[#FAF7F2] sm:text-5xl"
          />
          <p className="mt-4 text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--color-ink-dark-body)]">
            Coffee, comfort food, sweet treats, and the little moments that make
            our café special.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => { setFilter(cat); setActiveIndex(null) }}
              aria-pressed={filter === cat}
              className={`inline-flex min-h-[44px] items-center px-4 py-2 text-[length:var(--text-eyebrow)] tracking-wide transition-colors ${
                filter === cat
                  ? 'bg-[#795437] text-[#FAF7F2]'
                  : 'border border-[#F4EFE6]/20 text-[var(--color-ink-dark-body)] hover:border-[var(--color-ink-dark-accent)] hover:text-[var(--color-ink-dark-heading)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry-style Editorial Grid */}
        <div className="mt-12 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
          {filteredItems.map((item, idx) => {
            const aspectClass =
              item.aspect === 'portrait'
                ? 'aspect-[3/4]'
                : item.aspect === 'square'
                  ? 'aspect-square'
                  : 'aspect-[4/3]'

            return (
              <TiltedCard
                key={item.id}
                maxTilt={4}
                scaleOnHover={1.01}
                className="break-inside-avoid"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View ${item.title}`}
                  className="gallery-tile group relative block w-full overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B28A62]"
                >
                  <ParallaxImage
                    src={item.image}
                    alt={item.title}
                    className={`${aspectClass} w-full`}
                    imgClassName="transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                    parallaxSpeed={6}
                    delay={(idx % 3) * 0.08}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171612]/85 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <span className="text-[length:var(--text-eyebrow)] uppercase tracking-[0.2em] text-[var(--color-ink-dark-accent)]">
                      {item.category}
                    </span>
                    <p className="font-serif text-[length:var(--text-item-name)] text-[var(--color-ink-dark-heading)]">
                      {item.title}
                    </p>
                  </div>
                </button>
              </TiltedCard>
            )
          })}
        </div>
      </div>

      <LightboxModal
        items={filteredItems}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onPrev={() =>
          setActiveIndex((prev) =>
            prev === 0 ? filteredItems.length - 1 : prev - 1
          )
        }
        onNext={() =>
          setActiveIndex((prev) =>
            prev === filteredItems.length - 1 ? 0 : prev + 1
          )
        }
        lenisRef={lenisRef}
      />
    </main>
  )
}
