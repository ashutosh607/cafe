import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { MapPin, Menu, X } from 'lucide-react'
import CoffeeCupIcon from './CoffeeCupIcon'
import { siteConfig } from '../data/siteConfig'

export default function Navbar({ lenisRef }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock background scroll & support Escape key when mobile menu is open
  useEffect(() => {
    const lenis = lenisRef?.current
    if (mobileOpen) {
      lenis?.stop()
      document.body.style.overflow = 'hidden'
    } else {
      lenis?.start()
      document.body.style.overflow = ''
    }

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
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
            : 'bg-gradient-to-b from-[#171612]/75 via-[#171612]/30 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Brand Wordmark */}
          <Link
            to="/"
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
            className="hidden items-center gap-8 md:flex"
          >
            {siteConfig.navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `relative py-1 text-[13px] tracking-wide transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B28A62] ${
                    isActive
                      ? 'text-[#FAF7F2] font-medium'
                      : 'text-[#F4EFE6]/75 hover:text-[#FAF7F2]'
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
          <div className="hidden md:block">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 border border-[#B28A62]/60 bg-[#795437]/85 px-4 py-2 text-xs font-medium tracking-wider text-[#FAF7F2] uppercase transition-all duration-300 hover:border-[#FAF7F2] hover:bg-[#795437] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B28A62]"
            >
              <MapPin className="h-3.5 w-3.5 transition-transform duration-300 group-hover:scale-110" />
              <span>Visit Us</span>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-10 w-10 items-center justify-center text-[#FAF7F2] transition-colors hover:text-[#B28A62] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B28A62] md:hidden"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Overlay Menu */}
      <div
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-[#171612] px-6 pt-28 pb-10 transition-all duration-400 md:hidden ${
          mobileOpen
            ? 'pointer-events-auto opacity-100 translate-y-0'
            : 'pointer-events-none opacity-0 -translate-y-4'
        }`}
        aria-hidden={!mobileOpen}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col gap-5">
          {siteConfig.navLinks.map((link, idx) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setMobileOpen(false)}
              style={{
                transitionDelay: mobileOpen ? `${idx * 60 + 80}ms` : '0ms',
              }}
              className={({ isActive }) =>
                `font-serif text-3xl tracking-tight transition-all duration-300 ${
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

        <div className="border-t border-[#F4EFE6]/15 pt-6 text-sm text-[#F4EFE6]/70">
          <p className="mb-3 font-serif text-base text-[#FAF7F2]">
            {siteConfig.tagline}
          </p>
          <p>{siteConfig.contact.hours[0]}</p>
          <p className="mt-1">{siteConfig.contact.phone}</p>
        </div>
      </div>
    </>
  )
}
