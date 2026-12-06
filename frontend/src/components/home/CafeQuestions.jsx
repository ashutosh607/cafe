import { useEffect, useRef } from 'react'
import { Plus, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { gsap } from '../../hooks/useLenisGsap'
import { siteConfig } from '../../data/siteConfig'
import Magnet from '../animations/Magnet'

const questions = [
  { question: 'What can I find on the menu?', answer: 'Espresso classics, iced coffees, spiced masala chai, refreshing drinks, sandwiches, burgers, and sweet bakery treats. Explore the full menu for individual prices.' },
  { question: 'When can I visit?', answer: `${siteConfig.contact.hours.join('. ')}. All times are local to the café (India Standard Time).` },
  { question: 'Planning a catch-up with a group?', answer: 'Get in touch before your visit to ask about seating and availability. A message or enquiry does not confirm a reservation.' },
  { question: 'Have a dietary preference or allergy?', answer: 'Please speak with the café team before ordering so they can confirm ingredients and preparation for your chosen dish.' },
]

export default function CafeQuestions() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const items = el.querySelectorAll('.questions-list details')
      const intro = el.querySelector('.questions-layout > div:first-child')

      if (intro) {
        gsap.from(intro, {
          y: 24,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: el, start: 'top 84%', once: true },
        })
      }

      if (items.length) {
        gsap.from(items, {
          y: 18,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: el, start: 'top 80%', once: true },
        })
      }
    }, ref)
    return () => media.revert()
  }, [])

  return (
    <section
      className="questions-section section-space"
      ref={ref}
      aria-labelledby="questions-heading"
    >
      <div className="site-container questions-layout">
        <div>
          <p className="eyebrow">BEFORE YOU DROP BY</p>
          <h2 id="questions-heading" className="display-heading">
            A few little
            <br />
            <em>things to know.</em>
          </h2>
          <Magnet>
            <Link to="/contact" className="text-link">
              Ask us something else <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </Magnet>
        </div>
        <div className="questions-list">
          {questions.map(({ question, answer }) => (
            <details key={question}>
              <summary>
                {question}
                <Plus size={19} aria-hidden="true" />
              </summary>
              <div className="question-answer">
                <p>{answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
