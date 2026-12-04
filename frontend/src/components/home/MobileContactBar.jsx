import { MessageCircle, Phone } from 'lucide-react'
import { siteConfig } from '../../data/siteConfig'

export default function MobileContactBar() {
  const { phone } = siteConfig.contact
  const telHref = `tel:${phone.replace(/\s+/g, '')}`
  const waDigits = phone.replace(/\D/g, '')
  const waMessage = encodeURIComponent(
    `Hi ${siteConfig.name}, I'd like to place an order!`
  )
  const waHref = `https://wa.me/${waDigits}?text=${waMessage}`

  return (
    <div
      role="region"
      aria-label="Quick order and contact actions"
      className="fixed inset-x-4 bottom-3 z-40 flex items-center gap-2.5 md:hidden"
    >
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Order on WhatsApp"
        className="flex flex-1 items-center justify-center gap-2 bg-[#795437] px-4 py-3 text-[length:var(--text-eyebrow)] font-medium uppercase tracking-[0.14em] text-[#FAF7F2] shadow-[0_10px_28px_rgba(0,0,0,0.45)] transition-colors hover:bg-[#8E6544] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ink-dark-accent)]"
      >
        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Order on WhatsApp</span>
      </a>

      <a
        href={telHref}
        aria-label={`Call Us at ${phone}`}
        className="flex items-center justify-center gap-2 border border-[#E6C18E]/40 bg-[#171612]/95 px-4 py-3 text-[length:var(--text-eyebrow)] font-medium uppercase tracking-[0.14em] text-[#FAF7F2] shadow-[0_10px_28px_rgba(0,0,0,0.45)] backdrop-blur-md transition-colors hover:border-[#E6C18E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ink-dark-accent)]"
      >
        <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Call Us</span>
      </a>
    </div>
  )
}
