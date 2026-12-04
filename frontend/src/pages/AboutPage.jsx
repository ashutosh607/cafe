import StorySection from '../components/home/StorySection'
import AtmosphereSection from '../components/home/AtmosphereSection'
import SectionLabel from '../components/SectionLabel'
import RevealHeading from '../components/RevealHeading'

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
  return (
    <main className="pt-20 bg-[#F4EFE6]">
      <StorySection />

      {/* Three Pillars */}
      <section className="bg-[#FAF7F2] text-[#30251E] border-y border-[#30251E]/10 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="max-w-xl">
            <SectionLabel text="WHAT WE BELIEVE IN" />
            <RevealHeading
              lines={['Simple Things,', 'Done Thoughtfully']}
              className="mt-4 font-serif text-3xl font-normal text-[#30251E] sm:text-4xl"
            />
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {values.map((val) => (
              <div
                key={val.number}
                className="border-t border-[#30251E]/15 pt-6"
              >
                <span className="text-xs font-medium tracking-[0.2em] text-[#795437]">
                  {val.number}
                </span>
                <h3 className="mt-3 font-serif text-2xl text-[#30251E]">
                  {val.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#30251E]/75">
                  {val.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AtmosphereSection />
    </main>
  )
}
