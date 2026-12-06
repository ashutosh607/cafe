import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Coffee, MapPin, ArrowUp } from 'lucide-react'

export default function MobileContactBar() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const update = () => setVisible(window.scrollY > window.innerHeight * 0.8)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  return (
    <nav aria-label="Quick café navigation" className={`mobile-cafe-dock ${visible ? 'is-visible' : ''}`} inert={!visible}>
      <Link to="/menu"><Coffee size={17} aria-hidden="true" />Our menu</Link>
      <Link to="/contact"><MapPin size={17} aria-hidden="true" />Visit us</Link>
      <a href="#page-content" aria-label="Back to top"><ArrowUp size={18} aria-hidden="true" /></a>
    </nav>
  )
}
