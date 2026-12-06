import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { signatureFavourites } from '../../data/menuData'
import { gsap } from '../../hooks/useLenisGsap'
import TiltedCard from '../animations/TiltedCard'
import BlurText from '../animations/BlurText'

export default function SignatureFavourites() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const headingRow = el.querySelector('.section-heading-row')
      const cards = el.querySelectorAll('.favourite-card')
      const imgs = el.querySelectorAll('.favourite-image-link img')

      if (headingRow) {
        gsap.from(headingRow, {
          y: 26,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: el, start: 'top 84%', once: true },
        })
      }

      if (cards.length) {
        gsap.from(cards, {
          y: 36,
          opacity: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: el, start: 'top 80%', once: true },
        })
      }

      if (imgs.length) {
        gsap.fromTo(
          imgs,
          { scale: 1.1 },
          {
            scale: 1,
            duration: 1.15,
            stagger: 0.12,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: { trigger: el, start: 'top 80%', once: true },
          }
        )
      }
    }, ref)
    return () => media.revert()
  }, [])

  return (
    <section
      ref={ref}
      className="favourites-section section-space"
      aria-labelledby="favourites-heading"
    >
      <div className="site-container">
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">THE USUALS, FOR A REASON</p>
            <h2 id="favourites-heading" className="display-heading">
              Meet your next <em>favourite.</em>
            </h2>
          </div>
          <BlurText>
            A good cup. A comforting bite.
            <br />
            Little things worth coming back for.
          </BlurText>
        </div>

        <div className="favourites-grid">
          {signatureFavourites.map((item, index) => (
            <TiltedCard key={item.id} maxTilt={5} scaleOnHover={1.015}>
              <article className="favourite-card">
                <Link
                  to={`/menu?category=${item.category}`}
                  className="favourite-image-link"
                  aria-label={`Explore ${item.name} on the menu`}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    width="900"
                    height="672"
                  />
                  <span className="favourite-tag">
                    {
                      ['THE DAILY RITUAL', 'COMFORT, TOASTED', 'A SWEET LITTLE PAUSE'][
                        index
                      ]
                    }
                  </span>
                  <span className="favourite-arrow">
                    <ArrowUpRight size={22} aria-hidden="true" />
                  </span>
                </Link>
                <div className="favourite-title">
                  <h3>
                    <Link to={`/menu?category=${item.category}`}>
                      {item.name}
                    </Link>
                  </h3>
                  <span>{item.price}</span>
                </div>
                <p>{item.caption}</p>
              </article>
            </TiltedCard>
          ))}
        </div>
      </div>
    </section>
  )
}
