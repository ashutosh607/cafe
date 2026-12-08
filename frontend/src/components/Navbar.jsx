import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { MapPin, Menu, X } from 'lucide-react'
import CoffeeCupIcon from './CoffeeCupIcon'
import { siteConfig } from '../data/siteConfig'

export default function Navbar({ lenisRef }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const toggleBtnRef = useRef(null)
  const overlayRef = useRef(null)
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)')
    const closeOnDesktop = () => { if (desktop.matches) setMobileOpen(false) }
    desktop.addEventListener('change', closeOnDesktop)
    return () => desktop.removeEventListener('change', closeOnDesktop)
  }, [])

  useEffect(() => {
    const onScroll = () => {
      const threshold = isHome ? Math.max(48, window.innerHeight * 0.75) : 48
      setScrolled(window.scrollY > threshold)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [isHome])

  // Lock background scroll, trap focus inside mobile overlay, and support Escape
  useEffect(() => {
    const lenis = lenisRef?.current
    if (mobileOpen) {
      lenis?.stop()
      document.body.style.overflow = 'hidden'
      const firstLink = overlayRef.current?.querySelector('a, button')
      firstLink?.focus()
    }
    const background = [...document.querySelectorAll('#page-content, .cafe-footer, .mobile-cafe-dock')]
    const previousInert = background.map(element => element.inert)
    if (mobileOpen) background.forEach(element => { element.inert = true })

    const onKeyDown = (e) => {
      if (!mobileOpen) return

      if (e.key === 'Escape') {
        setMobileOpen(false)
        toggleBtnRef.current?.focus()
        return
      }

      if (e.key === 'Tab') {
        const overlayFocusable = Array.from(
          overlayRef.current?.querySelectorAll('a[href], button:not([disabled])') || []
        )
        const focusable = [toggleBtnRef.current, ...overlayFocusable].filter(Boolean)
        if (!focusable.length) return

        const first = focusable[0]
        const last = focusable[focusable.length - 1]

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      if (mobileOpen) {
        lenis?.start()
        document.body.style.overflow = ''
        background.forEach((element, index) => { element.inert = previousInert[index] })
      }
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [mobileOpen, lenisRef])

  const useSolidBg = scrolled || !isHome

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          useSolidBg
            ? 'bg-[#171612]/95 backdrop-blur-md border-b border-[#F4EFE6]/10 py-3.5'
            : 'bg-gradient-to-b from-[#191510]/65 via-[#191510]/25 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Brand Wordmark */}
          <Link
            to="/"
            tabIndex={mobileOpen ? -1 : undefined}
            className="group flex items-center gap-2.5 text-[#FAF7F2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B28A62]"
          >
            <CoffeeCupIcon className="h-6 w-6 text-[#B28A62] transition-transform duration-300 group-hover:-translate-y-0.5" />
            <span className="font-serif text-xl tracking-tight sm:text-[22px]">
              {siteConfig.name}
            </span>
          </Link>

          {/* Desktop Links */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-8 lg:flex"
          >
            {siteConfig.navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `group relative py-1 text-sm tracking-wide transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ink-dark-accent)] ${
                    isActive
                      ? 'text-[var(--color-ink-dark-heading)] font-medium'
                      : 'text-[var(--color-ink-dark-body)] hover:text-[var(--color-ink-dark-heading)]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{link.label}</span>
                    <span
                      className={`absolute bottom-0 left-0 h-px bg-[#B28A62] transition-all duration-300 ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Visit Us CTA */}
          <div className="hidden lg:block">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 border border-[var(--color-ink-dark-accent)]/70 bg-[#795437] px-4 py-2 text-[length:var(--text-eyebrow)] font-medium tracking-wider text-[#FAF7F2] uppercase transition-all duration-300 hover:border-[#FAF7F2] hover:bg-[#8E6544] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ink-dark-accent)]"
            >
              <MapPin className="h-3.5 w-3.5 transition-transform duration-300 group-hover:scale-110" />
              <span>Visit Us</span>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-overlay"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-11 w-11 items-center justify-center text-[#FAF7F2] transition-colors hover:text-[#B28A62] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B28A62] lg:hidden"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Overlay Menu */}
      <div
        id="mobile-nav-overlay"
        ref={overlayRef}
        role="dialog"
        aria-modal={mobileOpen ? 'true' : undefined}
        aria-label="Mobile navigation menu"
        className={`fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-[#171612] px-6 pt-28 pb-10 transition-all duration-300 lg:hidden ${
          mobileOpen
            ? 'pointer-events-auto visible opacity-100 translate-y-0'
            : 'pointer-events-none invisible opacity-0 -translate-y-4'
        }`}
        aria-hidden={!mobileOpen}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
          {siteConfig.navLinks.map((link, idx) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setMobileOpen(false)}
              style={{
                transitionDelay: mobileOpen ? `${idx * 60 + 80}ms` : '0ms',
              }}
              className={({ isActive }) =>
                `flex min-h-[44px] items-center font-serif text-3xl tracking-tight transition-all duration-300 ${
                  mobileOpen
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-4 opacity-0'
                } ${isActive ? 'text-[#B28A62]' : 'text-[#FAF7F2] hover:text-[#B28A62]'}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-[#F4EFE6]/15 pt-6 text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--color-ink-dark-body)]">
          <p className="mb-3 font-serif text-lg text-[var(--color-ink-dark-heading)]">
            {siteConfig.tagline}
          </p>
          <p>{siteConfig.contact.hours[0]}</p>
          <p className="mt-1">{siteConfig.contact.phone}</p>
        </div>
      </div>
    </>
  )
}
