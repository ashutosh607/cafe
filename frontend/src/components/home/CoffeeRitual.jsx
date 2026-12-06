import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Sun, Sunset, Moon } from 'lucide-react'
import { menuCategories } from '../../data/menuData'
import { gsap } from '../../hooks/useLenisGsap'
import { useEntrance } from '../../hooks/useEntrance'
import TiltedCard from '../animations/TiltedCard'
import BlurText from '../animations/BlurText'

const moments = [
  { id: 'morning', label: 'A slow morning', Icon: Sun, title: 'Start soft. Sip slowly.', text: 'A creamy cappuccino, a buttery croissant, and a few minutes that belong just to you.', image: '/images/croissant.webp', drink: 'Cappuccino', bite: 'Croissant', note: 'A classic coffee-and-pastry pairing.' },
  { id: 'afternoon', label: 'An afternoon pause', Icon: Sunset, title: 'Make room for a little break.', text: 'A cooling iced coffee and a golden grilled cheese sandwich. Your afternoon, made a little brighter.', image: '/images/grilled-sandwich.webp', drink: 'Iced Coffee', bite: 'Grilled Cheese Sandwich', note: 'Something cool. Something comforting.' },
  { id: 'evening', label: 'Something sweet', Icon: Moon, title: 'End on a sweeter note.', text: 'A warm masala chai, a fudgy chocolate brownie, and a conversation you don’t want to end.', image: '/images/chocolate-brownie.webp', drink: 'Masala Chai', bite: 'Chocolate Brownie', note: 'A little indulgence, just because.' },
]
const items = menuCategories.flatMap((category) => category.items)

export default function CoffeeRitual() {
  const [selected, setSelected] = useState('morning')
  const ref = useEntrance()
  const cardRef = useRef(null)
  const moment = moments.find((item) => item.id === selected)
  const pairing = [moment.drink, moment.bite].map((name) =>
    items.find((item) => item.name === name)
  )

  useEffect(() => {
    const card = cardRef.current
    if (!card) return
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const img = card.querySelector('.ritual-photo img')
      const rows = card.querySelectorAll('ul li')
      if (img) {
        gsap.fromTo(
          img,
          { scale: 1.07, opacity: 0.4 },
          { scale: 1, opacity: 1, duration: 0.65, ease: 'power3.out', clearProps: 'transform,opacity' }
        )
      }
      if (rows.length) {
        gsap.fromTo(
          rows,
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, stagger: 0.06, ease: 'power3.out', clearProps: 'transform,opacity' }
        )
      }
    }, cardRef)
    return () => media.revert()
  }, [selected])

  return (
    <section
      className="ritual-section section-space"
      ref={ref}
      aria-labelledby="ritual-heading"
    >
      <div className="site-container">
        <div className="section-heading-row" data-enter>
          <div>
            <p className="eyebrow">A MOMENT, JUST FOR YOU</p>
            <h2 id="ritual-heading" className="display-heading">
              Find your <em>slow hour.</em>
            </h2>
          </div>
          <BlurText>
            There’s no right way to take a break.
            <br />
            Here are a few of our favourites.
          </BlurText>
        </div>
        <div
          className="ritual-options"
          role="group"
          aria-label="Choose your coffee moment"
          data-enter
        >
          {moments.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              aria-pressed={selected === id}
              onClick={() => setSelected(id)}
            >
              <Icon size={18} aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>
        <div ref={cardRef} className="ritual-card" data-enter>
          <TiltedCard maxTilt={4} scaleOnHover={1.01}>
            <div className="ritual-photo">
              <img
                key={moment.image}
                src={moment.image}
                alt={`${moment.bite}, suggested for ${moment.label.toLowerCase()}`}
                loading="lazy"
                width="900"
                height="672"
              />
            </div>
          </TiltedCard>
          <div className="ritual-copy" aria-live="polite" aria-atomic="true">
            <div key={moment.id} className="content-arrival">
              <p className="eyebrow">YOUR LITTLE RITUAL</p>
              <h3>{moment.title}</h3>
              <p>{moment.text}</p>
              <ul>
                {pairing.map((item) => (
                  <li key={item.name}>
                    <span>{item.name}</span>
                    <strong>{item.price}</strong>
                  </li>
                ))}
              </ul>
              <span className="ritual-note">
                {moment.note} Items priced individually.
              </span>
              <Link className="text-link" to="/menu">
                Find it on the menu <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
