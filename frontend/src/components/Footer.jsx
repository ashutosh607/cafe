import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail } from 'lucide-react'
import CoffeeCupIcon from './CoffeeCupIcon'
import { siteConfig } from '../data/siteConfig'

const CURRENT_YEAR = new Date().getFullYear()

function SocialIcon({ name }) {
  if (name === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    )
  }
  if (name === 'facebook') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
      <rect x="2" y="5" width="20" height="14" rx="4" />
      <polygon points="10 9 16 12 10 15 10 9" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer className="bg-[#171612] text-[#F4EFE6] border-t border-[#F4EFE6]/10">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-12 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5 text-[var(--color-ink-dark-heading)]">
              <CoffeeCupIcon className="h-6 w-6 text-[var(--color-ink-dark-accent)]" />
              <span className="font-serif text-xl">{siteConfig.name}</span>
            </Link>
            <p className="mt-3 text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--color-ink-dark-body)] max-w-xs">
              {siteConfig.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[length:var(--text-eyebrow)] font-medium uppercase tracking-[0.2em] text-[var(--color-ink-dark-accent)]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--color-ink-dark-body)]">
              {siteConfig.navLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="transition-colors duration-200 hover:text-[var(--color-ink-dark-heading)] hover:underline underline-offset-4"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/contact"
                  className="transition-colors duration-200 hover:text-[var(--color-ink-dark-heading)] hover:underline underline-offset-4"
                >
                  Visit Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <h3 className="text-[length:var(--text-eyebrow)] font-medium uppercase tracking-[0.2em] text-[var(--color-ink-dark-accent)]">
              Get In Touch
            </h3>
            <ul className="mt-4 space-y-3 text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--color-ink-dark-body)]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[var(--color-ink-dark-accent)]" />
                <span>{siteConfig.contact.addressLines.join(' ')}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[var(--color-ink-dark-accent)]" />
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\s+/g, '')}`}
                  className="hover:text-[var(--color-ink-dark-heading)] transition-colors"
                >
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[var(--color-ink-dark-accent)]" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="hover:text-[var(--color-ink-dark-heading)] transition-colors"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Follow Us */}
          <div>
            <h3 className="text-[length:var(--text-eyebrow)] font-medium uppercase tracking-[0.2em] text-[var(--color-ink-dark-accent)]">
              Follow Us
            </h3>
            <div className="mt-4 flex items-center gap-3">
              {siteConfig.socialLinks.map((social) => (
                <a
                  key={social.key}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="flex h-11 w-11 items-center justify-center border border-[#F4EFE6]/25 text-[var(--color-ink-dark-body)] transition-all duration-200 hover:border-[var(--color-ink-dark-accent)] hover:text-[var(--color-ink-dark-heading)]"
                >
                  <SocialIcon name={social.key} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 border-t border-[#F4EFE6]/15 pt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-[length:var(--text-eyebrow)] text-[var(--color-ink-dark-muted)]">
          <p>© {CURRENT_YEAR} {siteConfig.name}. All Rights Reserved.</p>
          <p>Coffee · Food · Good Company</p>
        </div>
      </div>
    </footer>
  )
}
