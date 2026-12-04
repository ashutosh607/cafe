import { useEffect, useState } from 'react'
import { MapPin, Clock, Phone, Mail, Navigation, MessageCircle } from 'lucide-react'
import { siteConfig } from '../../data/siteConfig'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import SectionLabel from '../SectionLabel'
import RevealHeading from '../RevealHeading'
import ParallaxImage from '../ParallaxImage'

function isCafeOpenNow(date = new Date()) {
  const day = date.getDay() // 0 = Sun, 6 = Sat
  const minutes = date.getHours() * 60 + date.getMinutes()
  const isWeekend = day === 0 || day === 6
  const openMinutes = isWeekend ? 9 * 60 : 8 * 60
  const closeMinutes = isWeekend ? 23 * 60 : 22 * 60
  return minutes >= openMinutes && minutes < closeMinutes
}

export default function VisitUsSection({ headingTag = 'h2' }) {
  const { contact } = siteConfig
  const [openNow, setOpenNow] = useState(() => isCafeOpenNow())
  const revealRef = useScrollReveal(80)

  useEffect(() => {
    const id = setInterval(() => {
      setOpenNow(isCafeOpenNow())
    }, 60_000)
    return () => clearInterval(id)
  }, [])

  const telHref = `tel:${contact.phone.replace(/\s+/g, '')}`
  const waDigits = contact.phone.replace(/\D/g, '')
  const waMessage = encodeURIComponent(
    `Hi ${siteConfig.name}, I'd like to place an order!`
  )
  const waHref = `https://wa.me/${waDigits}?text=${waMessage}`

  return (
    <section
      ref={revealRef}
      aria-label="Visit Us and Contact Details"
      className="bg-[#F4EFE6] text-[#30251E] border-t border-[#30251E]/10 py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Exterior Photo */}
          <div className="lg:col-span-5">
            <ParallaxImage
              src="/images/cafe-exterior.webp"
              alt="Brick storefront exterior of Slowhour Café with warm glowing windows and outdoor café seating"
              className="aspect-[4/3] w-full shadow-[0_24px_48px_rgba(48,37,30,0.14)]"
              parallaxSpeed={10}
            />
          </div>

          {/* Middle Contact Info */}
          <div data-reveal className="reveal-item lg:col-span-4">
            <SectionLabel text={contact.eyebrow} />
            <RevealHeading
              as={headingTag}
              lines={['Come Say Hello']}
              className="mt-4 font-serif text-4xl font-normal leading-tight text-[var(--color-ink-light-heading)] sm:text-[44px]"
            />
            <p className="mt-4 text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--color-ink-light-body)]">
              {contact.intro}
            </p>

            <div className="mt-7 space-y-4 text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--color-ink-light-body)]">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[var(--color-ink-light-accent)]" aria-hidden="true" />
                <div>
                  <p className="text-[length:var(--text-eyebrow)] font-semibold uppercase tracking-wider text-[var(--color-ink-light-accent)]">
                    Address
                  </p>
                  {contact.addressLines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-1 h-4 w-4 shrink-0 text-[var(--color-ink-light-accent)]" aria-hidden="true" />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-[length:var(--text-eyebrow)] font-semibold uppercase tracking-wider text-[var(--color-ink-light-accent)]">
                      Opening Hours
                    </p>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[length:var(--text-eyebrow)] font-medium ${
                        openNow
                          ? 'bg-[#1F5132] text-[#FAF7F2]'
                          : 'bg-[#57463A] text-[#FAF7F2]'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          openNow ? 'bg-[#86EFAC]' : 'bg-[#F3CF9A]'
                        }`}
                        aria-hidden="true"
                      />
                      {openNow ? 'Open now' : 'Closed'}
                    </span>
                  </div>
                  {contact.hours.map((h) => (
                    <p key={h} className="mt-1">{h}</p>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[var(--color-ink-light-accent)]" aria-hidden="true" />
                <a
                  href={telHref}
                  className="hover:text-[var(--color-ink-light-accent)] transition-colors font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-[#795437]"
                >
                  {contact.phone}
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[var(--color-ink-light-accent)]" aria-hidden="true" />
                <a
                  href={`mailto:${contact.email}`}
                  className="hover:text-[var(--color-ink-light-accent)] transition-colors font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-[#795437]"
                >
                  {contact.email}
                </a>
              </div>
            </div>

            {/* Order / Contact Action Buttons */}
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Order on WhatsApp"
                className="inline-flex items-center gap-2 bg-[#795437] px-5 py-3 text-[length:var(--text-eyebrow)] font-medium uppercase tracking-[0.14em] text-[#FAF7F2] transition-colors duration-300 hover:bg-[#5E4029] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#795437]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Order on WhatsApp</span>
              </a>

              <a
                href={telHref}
                aria-label={`Call Us at ${contact.phone}`}
                className="inline-flex items-center gap-2 border border-[#795437] px-5 py-3 text-[length:var(--text-eyebrow)] font-medium uppercase tracking-[0.14em] text-[var(--color-ink-light-accent)] transition-colors duration-300 hover:bg-[#795437] hover:text-[#FAF7F2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#795437]"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Call Us</span>
              </a>
            </div>
          </div>

          {/* Right Map Placeholder & Get Directions */}
          <div data-reveal className="reveal-item lg:col-span-3">
            <div className="border border-[#30251E]/15 bg-[#FAF7F2] p-3">
              {/* Clean Stylised Map Placeholder */}
              <div className="relative flex h-44 w-full flex-col items-center justify-center overflow-hidden bg-[#EAE3D5] text-center p-4">
                <div
                  className="absolute inset-0 opacity-30"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, #B28A62 1px, transparent 1px), linear-gradient(to bottom, #B28A62 1px, transparent 1px)',
                    backgroundSize: '28px 28px',
                  }}
                />
                <div className="relative z-10 flex flex-col items-center">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#795437] text-[#FAF7F2] shadow-md">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="mt-2 font-serif text-base font-medium text-[var(--color-ink-light-heading)]">
                    {siteConfig.name}
                  </span>
                  <span className="mt-0.5 text-[length:var(--text-eyebrow)] uppercase tracking-wider text-[var(--color-ink-light-muted)]">
                    {contact.mapLabel}
                  </span>
                </div>
              </div>

              <a
                href={contact.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Get Directions on Google Maps"
                className="group mt-3 flex w-full items-center justify-center gap-2 bg-[#795437] px-5 py-3 text-[length:var(--text-eyebrow)] font-medium uppercase tracking-[0.16em] text-[#FAF7F2] transition-colors duration-300 hover:bg-[#5E4029] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#795437]"
              >
                <Navigation className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
