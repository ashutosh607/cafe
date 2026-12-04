import { Star } from 'lucide-react'
import { testimonials } from '../../data/testimonialsData'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import SectionLabel from '../SectionLabel'
import RevealHeading from '../RevealHeading'

export default function TestimonialsSection() {
  const revealRef = useScrollReveal(80)

  return (
    <section
      ref={revealRef}
      aria-label="Guest testimonials"
      className="bg-[#171612] py-16 text-[var(--color-ink-dark-body)] lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-10 max-w-2xl sm:mb-12">
          <SectionLabel text="GUEST NOTES" light />
          <RevealHeading
            lines={['Loved by the', 'Neighbourhood']}
            className="mt-4 font-serif text-3xl font-normal leading-tight text-[var(--color-ink-dark-heading)] sm:text-5xl"
          />
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((review) => (
            <article
              key={review.id}
              data-reveal
              className="reveal-item flex h-full flex-col justify-between bg-[#201D18] p-6 ring-1 ring-[#F4EFE6]/10 transition-all duration-300 hover:-translate-y-1 hover:ring-[#E6C18E]/35"
            >
              <div>
                <div
                  role="img"
                  className="flex items-center gap-1 text-[var(--color-ink-dark-price)]"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-current"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <blockquote className="mt-4 text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--color-ink-dark-body)]">
                  “{review.quote}”
                </blockquote>
              </div>

              <footer className="mt-6 border-t border-[#F4EFE6]/10 pt-4">
                <p className="font-serif text-[length:var(--text-item-name)] text-[var(--color-ink-dark-heading)]">
                  {review.name}
                </p>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
