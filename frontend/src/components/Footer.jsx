import { Link } from 'react-router-dom'
import { ArrowUpRight, ArrowUp, Coffee } from 'lucide-react'
import { siteConfig } from '../data/siteConfig'
const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="cafe-footer">
      <div className="site-container">
        <div className="footer-invitation"><div><p className="eyebrow">THERE’S A PLACE FOR YOU HERE</p><h2>Same time tomorrow?</h2></div><Link to="/contact" className="footer-visit">Come say hello <ArrowUpRight size={24} aria-hidden="true" /></Link></div>
        <div className="footer-columns">
          <div className="footer-about"><Coffee size={30} strokeWidth={1.2} aria-hidden="true" /><p>Good coffee. Comforting bites.<br />A little room to slow down.</p></div>
          <div><h3>Take a look around</h3><nav aria-label="Footer navigation">{siteConfig.navLinks.map(link => <Link key={link.to} to={link.to}>{link.label}</Link>)}</nav></div>
          <div><h3>Make a little time</h3>{siteConfig.contact.hours.map(hours => <p key={hours}>{hours}</p>)}<span className="footer-small">India Standard Time</span></div>
          <div><h3>Let’s talk</h3><a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a><a href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`}>{siteConfig.contact.phone}</a><Link to="/contact" className="footer-address-link">Visit & contact details <ArrowUpRight size={14} aria-hidden="true" /></Link></div>
        </div>
        <div className="footer-wordmark" aria-hidden="true">Slowhour</div>
        <div className="footer-bottom"><span>© {CURRENT_YEAR} {siteConfig.name}</span><span>Made for the moments in between.</span><a href="#page-content">Back to top <ArrowUp size={14} aria-hidden="true" /></a></div>
      </div>
    </footer>
  )
}
