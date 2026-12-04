import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import HeroThreeScene from './HeroThreeScene'
import './HeroLamp.css'

export default function HeroSection() {
  const storyRef = useRef(null)
  const stageRef = useRef(null)
  const copyRef = useRef(null)
  const capRef = useRef(null)
  const [noGl, setNoGl] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  return (
    <section
      ref={storyRef}
      id="story"
      aria-label="Slowhour Café Hero"
      className={`lamp-hero ${noGl ? 'lamp-nogl' : ''}`}
    >
      <div ref={stageRef} className="lamp-stage">
        {!noGl && (
          <HeroThreeScene
            storyRef={storyRef}
            stageRef={stageRef}
            copyRef={copyRef}
            capRef={capRef}
            onFallback={setNoGl}
          />
        )}
        <div className="lamp-vig" aria-hidden="true" />

        <div ref={copyRef} className="lamp-copy">
          <p className="lamp-eyebrow">Café &amp; Bakery</p>
          <h1 className="lamp-h1">
            Slow down.
            <br />
            <em>Stay awhile.</em>
          </h1>
          <p className="lamp-sub">
            Good coffee, comforting bites, and moments worth slowing down for.
          </p>
          <div className="lamp-cta">
            <Link to="/menu" className="lamp-btn">
              Explore the menu
            </Link>
            <Link to="/contact" className="lamp-lnk">
              Find us
            </Link>
          </div>
        </div>

        <div ref={capRef} className="lamp-cap">
          <h2>Everything on the table, made slowly.</h2>
          <p>Coffee · Chai · Bites · Bakes</p>
        </div>

        <div className="lamp-scroll" aria-hidden="true">
          <i />
          <span>Scroll</span>
        </div>
      </div>
    </section>
  )
}
