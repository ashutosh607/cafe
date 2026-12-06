import { useEffect, useRef, useState } from 'react'
import { MapPin, Clock, ArrowUpRight, Phone, Mail } from 'lucide-react'
import { siteConfig } from '../../data/siteConfig'
import { gsap } from '../../hooks/useLenisGsap'
import { isCafeOpenNow } from '../../utils/cafeHours'
import Magnet from '../animations/Magnet'

export default function VisitUsSection({ headingTag: Heading = 'h2' }) {
  const { contact } = siteConfig
  const [openNow, setOpenNow] = useState(() => isCafeOpenNow())
  const ref = useRef(null)

  useEffect(() => {
    const timer = setInterval(() => setOpenNow(isCafeOpenNow()), 60_000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const photo = el.querySelector('.visit-photo')
      const photoImg = el.querySelector('.visit-photo img')
      const details = el.querySelectorAll('.visit-copy > *')

      if (photo) {
        gsap.fromTo(
          photo,
          { clipPath: 'inset(10% 0% 0% 0%)', opacity: 0.2 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 1.0,
            ease: 'power3.out',
            clearProps: 'clipPath,opacity',
            scrollTrigger: { trigger: el, start: 'top 82%', once: true },
          }
        )
      }

      if (photoImg) {
        gsap.fromTo(
          photoImg,
          { scale: 1.1 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.9,
            },
          }
        )
      }

      if (details.length) {
        gsap.from(details, {
          y: 20,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: el, start: 'top 80%', once: true },
        })
      }
    }, ref)
    return () => media.revert()
  }, [])

  return (
    <section
      ref={ref}
      className="visit-section section-space"
      aria-labelledby="visit-heading"
    >
      <div className="site-container visit-layout">
        <div className="visit-photo">
          <img
            src="/images/cafe-exterior.webp"
            alt="Brick café storefront with warm glowing windows and outdoor seating"
            width="900"
            height="672"
            loading="lazy"
          />
          <div className="visit-photo-caption">
            <span>SLOWHOUR CAFÉ</span>
            <p>
              Your little corner.
              <br />
              <em>Just around the corner.</em>
            </p>
          </div>
        </div>
        <div className="visit-copy">
          <p className="eyebrow">A GOOD DAY STARTS HERE</p>
          <Heading id="visit-heading" className="display-heading">
            Come for a coffee.
            <br />
            <em>Stay for a while.</em>
          </Heading>
          <p className="visit-intro">{contact.intro}</p>
          <div className="visit-detail">
            <MapPin size={19} aria-hidden="true" />
            <div>
              <h3>Find your way here</h3>
              <address>
                {contact.addressLines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </address>
              <Magnet>
                <a
                  href={contact.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                >
                  Get directions <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </Magnet>
            </div>
          </div>
          <div className="visit-detail">
            <Clock size={19} aria-hidden="true" />
            <div>
              <div className="visit-hours-heading">
                <h3>Make a little time</h3>
                <span className={`cafe-status ${openNow ? 'is-open' : ''}`}>
                  <i aria-hidden="true" />
                  {openNow ? 'Open now' : 'Closed now'}
                </span>
              </div>
              {contact.hours.map((line) => (
                <p key={line}>{line}</p>
              ))}
              <span className="visit-timezone">India Standard Time</span>
            </div>
          </div>
          <div className="visit-contact-links">
            <a href={`tel:${contact.phone.replace(/\s/g, '')}`}>
              <Phone size={16} aria-hidden="true" />
              {contact.phone}
            </a>
            <a href={`mailto:${contact.email}`}>
              <Mail size={16} aria-hidden="true" />
              {contact.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
