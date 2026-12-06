import { Suspense, lazy, useEffect, useRef } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { useLenisGsap, gsap, ScrollTrigger } from './hooks/useLenisGsap'

import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import ScrollProgress from './components/ScrollProgress'
import RouteFocus from './components/RouteFocus'
import MobileContactBar from './components/home/MobileContactBar'
import './styles/editorial.css'

const MenuPage = lazy(() => import('./pages/MenuPage'))
const AboutPage = lazy(() => import('./pages/AboutPage'))
const GalleryPage = lazy(() => import('./pages/GalleryPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

function AppShell() {
  const lenisRef = useLenisGsap()
  const location = useLocation()

  const routeCurtainRef = useRef(null)
  const isFirstRender = useRef(true)

  useEffect(() => {
    // Scroll to top & refresh ScrollTrigger on route change
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true })
    } else {
      window.scrollTo(0, 0)
    }

    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (!prefersReduced && routeCurtainRef.current) {
      const transition = gsap.fromTo(
        routeCurtainRef.current,
        { opacity: 1 },
        {
          opacity: 0,
          duration: 0.45,
          ease: 'power2.out',
          onComplete: () => ScrollTrigger.refresh(),
        }
      )
      return () => transition.kill()
    } else {
      ScrollTrigger.refresh()
    }
  }, [location.pathname, lenisRef])

  return (
    <div className="min-h-screen flex flex-col bg-[#171612] text-[#F4EFE6]">
      <a className="skip-link" href="#page-content">Skip to content</a>

      {/* Subtle Route Transition Mask */}
      <div
        ref={routeCurtainRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[70] bg-[#171612] opacity-0"
      />

      <Navbar key={location.pathname} lenisRef={lenisRef} />
      <ScrollProgress />

      <div id="page-content" tabIndex={-1} className="flex-1">
        <Suspense fallback={<p role="status" className="px-6 py-32 text-center">Preparing your little escape…</p>}>
          <RouteFocus />
          <Routes>
            <Route
              path="/"
              element={<HomePage lenisRef={lenisRef} />}
            />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route
              path="/gallery"
              element={<GalleryPage lenisRef={lenisRef} />}
            />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </div>

      <Footer />
      <MobileContactBar />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  )
}
