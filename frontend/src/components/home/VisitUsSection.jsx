import { MapPin, Clock, Phone, Mail, Navigation } from 'lucide-react'
import { siteConfig } from '../../data/siteConfig'
import SectionLabel from '../SectionLabel'
import RevealHeading from '../RevealHeading'
import ParallaxImage from '../ParallaxImage'

export default function VisitUsSection() {
  const { contact } = siteConfig

  return (
    <section className="bg-[#F4EFE6] text-[#30251E] border-t border-[#30251E]/10 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Exterior Photo */}
          <div className="lg:col-span-5">
            <ParallaxImage
              src="/images/cafe-exterior.png"
              alt="Slowhour Café storefront exterior"
              className="aspect-[4/3] w-full shadow-[0_24px_48px_rgba(48,37,30,0.14)]"
              parallaxSpeed={10}
            />
          </div>

          {/* Middle Contact Info */}
          <div className="lg:col-span-4">
            <SectionLabel text={contact.eyebrow} />
            <RevealHeading
              lines={['Come Say Hello']}
              className="mt-4 font-serif text-4xl font-normal leading-tight text-[#30251E] sm:text-[44px]"
            />
            <p className="mt-4 text-sm leading-relaxed text-[#30251E]/75">
              {contact.intro}
            </p>

            <div className="mt-7 space-y-4 text-xs leading-relaxed text-[#30251E]/85">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#795437]" />
                <div>
                  <p className="font-semibold uppercase tracking-wider text-[#795437]">
                    Address
                  </p>
                  {contact.addressLines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#795437]" />
                <div>
                  <p className="font-semibold uppercase tracking-wider text-[#795437]">
                    Opening Hours
                  </p>
                  {contact.hours.map((h) => (
                    <p key={h}>{h}</p>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#795437]" />
                <a
                  href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                  className="hover:text-[#795437] transition-colors font-medium"
                >
                  {contact.phone}
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#795437]" />
                <a
                  href={`mailto:${contact.email}`}
                  className="hover:text-[#795437] transition-colors font-medium"
                >
                  {contact.email}
                </a>
              </div>
            </div>
          </div>

          {/* Right Map Placeholder & Get Directions */}
          <div className="lg:col-span-3">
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
                    <MapPin className="h-5 w-5" />
                  </div>
                  <span className="mt-2 font-serif text-sm font-medium text-[#30251E]">
                    {siteConfig.name}
                  </span>
                  <span className="mt-0.5 text-[10px] uppercase tracking-wider text-[#30251E]/60">
                    Map Location Placeholder
                  </span>
                </div>
              </div>

              <a
                href={contact.directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="group mt-3 flex w-full items-center justify-center gap-2 bg-[#795437] px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#FAF7F2] transition-colors duration-300 hover:bg-[#5E4029]"
              >
                <Navigation className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
