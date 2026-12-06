import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SectionLabel from '../SectionLabel'
import RevealHeading from '../RevealHeading'
import ParallaxImage from '../ParallaxImage'
import Magnet from '../animations/Magnet'
import { siteConfig } from '../../data/siteConfig'

export default function StorySection({ headingTag = 'h2' }) {
  return (
    <section className="bg-[#F4EFE6] text-[#30251E] py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Text */}
          <div className="lg:col-span-5">
            <SectionLabel text={siteConfig.storyPreview.eyebrow} />

            <RevealHeading
              as={headingTag}
              lines={['More Than', 'Just Coffee']}
              className="mt-5 font-serif text-4xl font-normal leading-[1.08] tracking-tight text-[var(--color-ink-light-heading)] sm:text-5xl lg:text-[54px]"
            />

            <p className="mt-6 max-w-md text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--color-ink-light-body)]">
              {siteConfig.storyPreview.body}
            </p>

            <div className="mt-8">
              <Magnet>
                <Link
                  to={siteConfig.storyPreview.ctaTo}
                  className="group inline-flex items-center gap-2.5 bg-[#795437] px-6 py-3 text-[length:var(--text-eyebrow)] font-medium uppercase tracking-[0.16em] text-[#FAF7F2] transition-all duration-300 hover:bg-[#5E4029] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#795437]"
                >
                  <span>{siteConfig.storyPreview.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Magnet>
            </div>
          </div>

          {/* Right Overlapping Photographs with Independent Parallax */}
          <div className="lg:col-span-7">
            <div className="relative grid grid-cols-12 items-center gap-4 sm:gap-6">
              <div className="col-span-12 sm:col-span-7">
                {/* TODO: Replace with a real, permitted Slowhour Café team photo when available */}
                <ParallaxImage
                  src="/images/cafe-atmosphere.webp"
                  alt="Warm wooden café interior at Slowhour Café with Edison bulbs and guests relaxing"
                  className="aspect-[4/3] w-full shadow-[0_20px_45px_rgba(48,37,30,0.12)]"
                  parallaxSpeed={10}
                />
              </div>
              <div className="col-span-10 col-start-3 -mt-8 sm:col-span-5 sm:col-start-auto sm:mt-10">
                <ParallaxImage
                  src="/images/espresso-pull.webp"
                  alt="Close-up of fresh espresso extraction pouring rich golden crema into a glass"
                  className="aspect-[4/3] w-full border-4 border-[#F4EFE6] shadow-[0_24px_50px_rgba(48,37,30,0.18)]"
                  parallaxSpeed={20}
                  delay={0.15}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
