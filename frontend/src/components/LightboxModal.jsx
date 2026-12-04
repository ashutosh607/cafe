import { useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

/**
 * Accessible full-screen gallery lightbox with keyboard navigation,
 * Escape-to-close, focus management, and scroll locking.
 */
export default function LightboxModal({
  items,
  activeIndex,
  onClose,
  onPrev,
  onNext,
  lenisRef,
}) {
  const closeBtnRef = useRef(null)
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length

  useEffect(() => {
    if (!isOpen) return

    const lenis = lenisRef?.current
    lenis?.stop()
    document.body.style.overflow = 'hidden'
    closeBtnRef.current?.focus()

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      lenis?.start()
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen, onClose, onPrev, onNext, lenisRef])

  if (!isOpen) return null
  const current = items[activeIndex]

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-[#171612]/95 p-4 backdrop-blur-md sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-5xl flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="mb-4 flex w-full items-center justify-between text-[var(--color-ink-dark-body)]">
          <div className="text-[length:var(--text-eyebrow)] uppercase tracking-[0.18em] text-[var(--color-ink-dark-accent)]">
            {activeIndex + 1} / {items.length} · {current.category}
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close image viewer"
            className="flex h-10 w-10 items-center justify-center border border-[#F4EFE6]/25 text-[var(--color-ink-dark-heading)] transition-colors hover:border-[var(--color-ink-dark-accent)] hover:text-[var(--color-ink-dark-accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ink-dark-accent)]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Main Image */}
        <div className="relative flex w-full items-center justify-center">
          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous image"
            className="absolute left-2 z-10 flex h-11 w-11 items-center justify-center bg-[#171612]/80 border border-[#F4EFE6]/20 text-[#FAF7F2] transition-colors hover:border-[#B28A62] hover:text-[#B28A62] sm:left-4"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <img
            src={current.image}
            alt={current.title}
            className="max-h-[70vh] w-auto max-w-full object-contain shadow-2xl"
          />

          <button
            type="button"
            onClick={onNext}
            aria-label="Next image"
            className="absolute right-2 z-10 flex h-11 w-11 items-center justify-center bg-[#171612]/80 border border-[#F4EFE6]/20 text-[#FAF7F2] transition-colors hover:border-[#B28A62] hover:text-[#B28A62] sm:right-4"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Caption */}
        <div className="mt-4 text-center">
          <h3 className="font-serif text-xl text-[var(--color-ink-dark-heading)]">{current.title}</h3>
          <p className="mt-1 text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--color-ink-dark-body)]">{current.caption}</p>
        </div>
      </div>
    </div>
  )
}
