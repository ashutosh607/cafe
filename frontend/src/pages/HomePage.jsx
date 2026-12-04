import HeroSection from '../components/home/HeroSection'
import SteamTransition from '../components/home/SteamTransition'
import StorySection from '../components/home/StorySection'
import CinematicMenuShowcase from '../components/home/CinematicMenuShowcase'
import InteractiveMenuSection from '../components/home/InteractiveMenuSection'
import SignatureFavourites from '../components/home/SignatureFavourites'
import AtmosphereSection from '../components/home/AtmosphereSection'
import GalleryPreview from '../components/home/GalleryPreview'
import VisitUsSection from '../components/home/VisitUsSection'

export default function HomePage({ introReady, lenisRef }) {
  return (
    <main>
      <HeroSection introReady={introReady} />
      <SteamTransition />
      <StorySection />
      <CinematicMenuShowcase />
      <InteractiveMenuSection />
      <SignatureFavourites />
      <AtmosphereSection />
      <GalleryPreview lenisRef={lenisRef} />
      <VisitUsSection />
    </main>
  )
}
