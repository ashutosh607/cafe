import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Coffee, CupSoda, Sandwich, Croissant } from 'lucide-react'
import { menuCategories } from '../../data/menuData'
import { gsap } from '../../hooks/useLenisGsap'
import { useEntrance } from '../../hooks/useEntrance'
import SpotlightCard from '../animations/SpotlightCard'
import Magnet from '../animations/Magnet'

const icons = [Coffee, CupSoda, Sandwich, Croissant]
const labels = ['Coffee', 'Tea & coolers', 'Something savoury', 'Something sweet']

export default function CinematicMenuShowcase() {
  const [selected, setSelected] = useState('coffee')
  const ref = useEntrance()
  const panelRef = useRef(null)
  const category = menuCategories.find((item) => item.id === selected)

  useEffect(() => {
    const panel = panelRef.current
    if (!panel) return
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const img = panel.querySelector('.discovery-photo img')
      const items = panel.querySelectorAll('.discovery-items li')

      if (img) {
        gsap.fromTo(
          img,
          { clipPath: 'inset(0% 0% 0% 10%)', scale: 1.07, opacity: 0.45 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            scale: 1,
            opacity: 1,
            duration: 0.7,
            ease: 'power3.out',
            clearProps: 'clipPath,transform,opacity',
          }
        )
      }

      if (items.length) {
        gsap.fromTo(
          items,
          { y: 12, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.06,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        )
      }
    }, panelRef)
    return () => media.revert()
  }, [selected])

  return (
    <section
      id="our-menu"
      ref={ref}
      className="menu-discovery section-space"
      aria-labelledby="discovery-heading"
    >
      <div className="site-container">
        <div className="section-heading-row" data-enter>
          <div>
            <p className="eyebrow">GOOD THINGS, MADE WITH CARE</p>
            <h2 id="discovery-heading" className="display-heading">
              What are you <em>in the mood for?</em>
            </h2>
          </div>
          <Magnet>
            <Link to="/menu" className="text-link">
              The complete menu <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </Magnet>
        </div>

        <div
          className="discovery-options"
          role="group"
          aria-label="Explore menu categories"
          data-enter
        >
          {menuCategories.map((item, index) => {
            const Icon = icons[index]
            return (
              <button
                type="button"
                key={item.id}
                aria-pressed={selected === item.id}
                onClick={() => setSelected(item.id)}
              >
                <Icon size={19} aria-hidden="true" />
                <span>{labels[index]}</span>
                <span className="option-number">0{index + 1}</span>
              </button>
            )
          })}
        </div>

        <div ref={panelRef} data-enter>
          <SpotlightCard
            className="rounded-md border border-[#f4efe6]/10 bg-[#1b1f1a]/60 p-5 sm:p-7 lg:p-8"
            contentClassName="discovery-panel"
          >
            {/* Left Side: Editorial Copy & Menu Preview */}
            <div
              key={selected}
              className="discovery-copy content-arrival"
              aria-live="polite"
              aria-atomic="true"
            >
              <p className="eyebrow">{category.eyebrow}</p>
              <h3>{category.showcaseTitle}</h3>
              <p>{category.showcaseDescription}</p>
              <ul className="discovery-items">
                {category.items.slice(0, 3).map((item) => (
                  <li key={item.name}>
                    <span>{item.name}</span>
                    <strong>{item.price}</strong>
                  </li>
                ))}
              </ul>
              <Link
                to={`/menu?category=${category.id}`}
                className="text-link"
              >
                Explore {category.label.toLowerCase()}{' '}
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </div>

            {/* Right Side: Featured Category Photography */}
            <div className="discovery-photo">
              <img
                key={category.image}
                src={category.image}
                alt={category.label}
                width="900"
                height="672"
                loading="lazy"
              />
              <span className="photo-caption">A LITTLE TASTE OF SLOWHOUR</span>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  )
}
