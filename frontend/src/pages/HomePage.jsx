import SeoHead from '../components/SeoHead'
import HeroSection from '../components/home/HeroSection'
import SteamTransition from '../components/home/SteamTransition'
import StorySection from '../components/home/StorySection'
import SectionDivider from '../components/home/SectionDivider'
import CinematicMenuShowcase from '../components/home/CinematicMenuShowcase'
import SignatureFavourites from '../components/home/SignatureFavourites'
import AtmosphereSection from '../components/home/AtmosphereSection'
import GalleryPreview from '../components/home/GalleryPreview'
import TestimonialsSection from '../components/home/TestimonialsSection'
import VisitUsSection from '../components/home/VisitUsSection'
import MobileContactBar from '../components/home/MobileContactBar'

export default function HomePage({ introReady, lenisRef }) {
  return (
    <main>
      <SeoHead
        title="Slowhour Café — Slow Down. Stay Awhile."
        description="Good coffee, comforting bites, and moments worth slowing down for. Visit Slowhour Café for espresso, spiced masala chai, grilled sandwiches, and fresh bakes."
        path="/"
      />
      <HeroSection introReady={introReady} />
      <SteamTransition />
      <StorySection />
      <SectionDivider from="#F4EFE6" to="#171612" />
      <CinematicMenuShowcase />
      <SectionDivider from="#171612" to="#F4EFE6" flip />
      <SignatureFavourites />
      <SectionDivider from="#F4EFE6" to="#171612" />
      <AtmosphereSection />
      <SectionDivider from="#171612" to="#FAF7F2" flip />
      <GalleryPreview lenisRef={lenisRef} />
      <SectionDivider from="#FAF7F2" to="#171612" />
      <TestimonialsSection />
      <SectionDivider from="#171612" to="#F4EFE6" flip />
      <VisitUsSection />
      <SectionDivider from="#F4EFE6" to="#171612" />
      <MobileContactBar />
    </main>
  )
}
