import { Link } from 'react-router-dom'
import { ArrowDown, ArrowUpRight, Coffee } from 'lucide-react'
import { useEntrance } from '../../hooks/useEntrance'
import './HeroEditorial.css'

export default function HeroSection() {
  const ref = useEntrance({ immediate: true })
  return (
    <section ref={ref} className="editorial-hero" aria-labelledby="hero-heading">
      <div className="hero-layout">
        <div className="hero-intro">
          <p data-enter className="hero-kicker"><span /> YOUR NEIGHBOURHOOD CAFÉ & BAKERY</p>
          <h1 id="hero-heading"><span data-enter>A little pause.</span><span data-enter>A good coffee.</span><em data-enter>A better day.</em></h1>
          <p data-enter className="hero-description">For slow mornings, long conversations, and that first perfect sip. Find your little moment of comfort at Slowhour.</p>
          <div data-enter className="hero-actions">
            <Link className="hero-primary" to="/menu">Explore the menu <ArrowUpRight size={19} aria-hidden="true" /></Link>
            <Link className="hero-secondary" to="/contact">Come say hello <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
          <div className="hero-footnote"><Coffee size={23} strokeWidth={1.3} aria-hidden="true" /><span>Good coffee. Comforting bites.<br /><strong>Always a reason to stay awhile.</strong></span></div>
        </div>
        <div data-enter className="hero-photography">
          <img className="hero-coffee-photo" src="/images/cappuccino.webp" alt="A freshly poured cappuccino with leaf-shaped latte art on a wooden café table" width="900" height="672" fetchPriority="high" />
          <div className="hero-image-note"><span>THE SLOWHOUR WAY</span><p>Made with care.<br /><em>Enjoyed without a rush.</em></p></div>
          <div className="hero-stamp" aria-hidden="true">SLOW<br /><span>is a good thing.</span></div>
        </div>
      </div>
      <div className="hero-bottom"><span>COFFEE · CHAI · BITES · BAKES</span><a href="#our-menu">Find your favourite <ArrowDown size={15} aria-hidden="true" /></a><span className="hero-bottom-note">A little corner. A lot of comfort.</span></div>
    </section>
  )
}
