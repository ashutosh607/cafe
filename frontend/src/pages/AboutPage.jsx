import StorySection from '../components/home/StorySection'
import AtmosphereSection from '../components/home/AtmosphereSection'
import SectionLabel from '../components/SectionLabel'
import RevealHeading from '../components/RevealHeading'
import SeoHead from '../components/SeoHead'
import { Coffee, Croissant, Heart } from 'lucide-react'
import { useEntrance } from '../hooks/useEntrance'

const valueIcons = [Coffee, Croissant, Heart]

const values = [
  {
    number: '01',
    title: 'Freshly Brewed Daily',
    text: 'Every espresso shot, cold brew, and spiced chai is prepared to order with balanced, approachable flavours.',
  },
  {
    number: '02',
    title: 'Warm Kitchen & Bakery',
    text: 'Crisp grilled sandwiches, golden fries, fudgy brownies, and flaky croissants served warm all day.',
  },
  {
    number: '03',
    title: 'A Neighbourhood Pace',
    text: 'No rush, no pretence — just comfortable wooden tables, warm light, and space to linger.',
  },
]

export default function AboutPage() {
  const valuesRef = useEntrance()
  return (
    <main className="pt-20 bg-[#F4EFE6]">
      <SeoHead
        title="Our Story — Slowhour Café"
        description="Discover the story behind Slowhour Café — a cosy neighbourhood corner built around freshly brewed coffee, warm kitchen bakes, and an unhurried pace."
        path="/about"
      />
      <StorySection headingTag="h1" />

      {/* Three Pillars */}
      <section ref={valuesRef} className="about-values bg-[#FAF7F2] text-[#30251E] border-y border-[#30251E]/10 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="max-w-xl">
            <SectionLabel text="WHAT WE BELIEVE IN" />
            <RevealHeading
              lines={['Simple Things,', 'Done Thoughtfully']}
              className="mt-4 font-serif text-3xl font-normal text-[#30251E] sm:text-4xl"
            />
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {values.map((val, index) => {
              const Icon = valueIcons[index]
              return (
              <div
                key={val.number}
                data-enter
                className="about-value-card"
              >
                <Icon size={28} strokeWidth={1.25} aria-hidden="true" />
                <span className="text-[length:var(--text-eyebrow)] font-medium tracking-[0.2em] text-[var(--color-ink-light-accent)]">
                  {val.number}
                </span>
                <h3 className="mt-3 font-serif text-2xl text-[var(--color-ink-light-heading)]">
                  {val.title}
                </h3>
                <p className="mt-2.5 text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--color-ink-light-body)]">
                  {val.text}
                </p>
              </div>
            )})}
          </div>
        </div>
      </section>

      <AtmosphereSection />
    </main>
  )
}
