import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { galleryItems } from '../../data/galleryData'
import SectionLabel from '../SectionLabel'
import RevealHeading from '../RevealHeading'
import ParallaxImage from '../ParallaxImage'
import LightboxModal from '../LightboxModal'
import Magnet from '../animations/Magnet'

export default function GalleryPreview({ lenisRef }) {
  const [activeIndex, setActiveIndex] = useState(null)
  const previewItems = galleryItems.slice(0, 5)

  return (
    <section className="bg-[#FAF7F2] text-[#30251E] py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Editorial Intro */}
          <div className="lg:col-span-4">
            <SectionLabel text="OUR GALLERY" />
            <RevealHeading
              lines={['A Glimpse of', 'Slowhour Café']}
              className="mt-4 font-serif text-4xl font-normal leading-[1.08] text-[var(--color-ink-light-heading)] sm:text-5xl"
            />
            <p className="mt-5 text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--color-ink-light-body)]">
              Coffee, food, people, and the little moments that make our
              neighbourhood café special.
            </p>
            <div className="mt-8">
              <Magnet>
                <Link
                  to="/gallery"
                  className="group inline-flex items-center gap-2.5 bg-[#795437] px-6 py-3 text-[length:var(--text-eyebrow)] font-medium uppercase tracking-[0.16em] text-[#FAF7F2] transition-all duration-300 hover:bg-[#5E4029] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#795437]"
                >
                  <span>View Full Gallery</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Magnet>
            </div>
          </div>

          {/* Right Editorial Photo Grid */}
          <div className="lg:col-span-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
            <button
              type="button"
              onClick={() => setActiveIndex(0)}
              className="group relative col-span-2 sm:col-span-1 sm:row-span-2 overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#795437]"
            >
              <ParallaxImage
                src={previewItems[0].image}
                alt={previewItems[0].alt || `${previewItems[0].title} — ${previewItems[0].caption}`}
                className="h-56 sm:h-full w-full"
                imgClassName="transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                parallaxSpeed={8}
              />
            </button>

            {previewItems.slice(1).map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx + 1)}
                className="group relative overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#795437]"
              >
                <ParallaxImage
                  src={item.image}
                  alt={item.alt || `${item.title} — ${item.caption}`}
                  className="aspect-[4/3] w-full"
                  imgClassName="transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                  parallaxSpeed={6}
                  delay={idx * 0.08}
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      <LightboxModal
        items={previewItems}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onPrev={() =>
          setActiveIndex((prev) =>
            prev === 0 ? previewItems.length - 1 : prev - 1
          )
        }
        onNext={() =>
          setActiveIndex((prev) =>
            prev === previewItems.length - 1 ? 0 : prev + 1
          )
        }
        lenisRef={lenisRef}
      />
    </section>
  )
}
