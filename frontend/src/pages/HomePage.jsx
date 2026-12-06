import SeoHead from '../components/SeoHead'
import HeroSection from '../components/home/HeroSection'

import StorySection from '../components/home/StorySection'
import CinematicMenuShowcase from '../components/home/CinematicMenuShowcase'
import SignatureFavourites from '../components/home/SignatureFavourites'
import AtmosphereSection from '../components/home/AtmosphereSection'
import GalleryPreview from '../components/home/GalleryPreview'
import CoffeeRitual from '../components/home/CoffeeRitual'
import CafeQuestions from '../components/home/CafeQuestions'
import VisitUsSection from '../components/home/VisitUsSection'

export default function HomePage({ lenisRef }) {
  return (
    <main>
      <SeoHead
        title="Slowhour Café — Slow Down. Stay Awhile."
        description="Good coffee, comforting bites, and moments worth slowing down for. Visit Slowhour Café for espresso, spiced masala chai, grilled sandwiches, and fresh bakes."
        path="/"
      />
      <HeroSection />

      <SignatureFavourites />
      <CinematicMenuShowcase />
      <StorySection />
      <AtmosphereSection />
      <GalleryPreview lenisRef={lenisRef} />
      <CoffeeRitual />
      <CafeQuestions />
      <VisitUsSection />
    </main>
  )
}
